function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Forward contact submission via Resend email API when RESEND_API_KEY is configured.
 */
async function sendEmailNotification({ name, email, project, budget, createdAt }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { channel: "email", skipped: true };

  const toEmail = process.env.CONTACT_EMAIL_TO || "dhruvshah0420@gmail.com";
  const fromEmail = process.env.CONTACT_EMAIL_FROM || "Portfolio Bridge <onboarding@resend.dev>";

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeProject = escapeHtml(project);
  const safeBudget = escapeHtml(budget);

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      reply_to: email,
      subject: `New Portfolio Inquiry from ${name} (${budget})`,
      text: [
        `New portfolio contact message:`,
        `Name: ${name}`,
        `Email: ${email}`,
        `Project: ${project}`,
        `Budget: ${budget}`,
        `Time: ${createdAt}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #0c0c14; color: #f4f4f8; border-radius: 12px; border: 1px solid #2a1b4e;">
          <h2 style="margin: 0 0 16px; color: #a855f7;">New Portfolio Inquiry</h2>
          <p style="margin: 8px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #c084fc;">${safeEmail}</a></p>
          <p style="margin: 8px 0;"><strong>Project:</strong> ${safeProject}</p>
          <p style="margin: 8px 0;"><strong>Budget:</strong> ${safeBudget}</p>
          <p style="margin: 16px 0 0; font-size: 12px; color: #9ca3af;">Submitted at ${escapeHtml(createdAt)}</p>
        </div>
      `,
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Resend error (${response.status}): ${errText}`);
  }

  return { channel: "email", sent: true };
}

/**
 * Forward contact submission to Telegram via Bot API when configured.
 */
async function sendTelegramNotification({ name, email, project, budget, createdAt }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return { channel: "telegram", skipped: true };

  const text = [
    `<b>New Portfolio Inquiry</b>`,
    ``,
    `<b>Name:</b> ${escapeHtml(name)}`,
    `<b>Email:</b> ${escapeHtml(email)}`,
    `<b>Project:</b> ${escapeHtml(project)}`,
    `<b>Budget:</b> ${escapeHtml(budget)}`,
    `<b>Time:</b> ${escapeHtml(createdAt)}`,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text,
      parse_mode: "HTML",
    }),
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Telegram error (${response.status}): ${errText}`);
  }

  return { channel: "telegram", sent: true };
}

/**
 * Store contact submission in Supabase `messages` table when configured.
 */
async function saveToSupabase({ name, email, project, budget, createdAt }) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return { channel: "supabase", skipped: true, reason: "SUPABASE_URL or SUPABASE_ANON_KEY not set" };
  }

  const response = await fetch(`${supabaseUrl}/rest/v1/messages`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      apikey: supabaseKey,
      Authorization: `Bearer ${supabaseKey}`,
      Prefer: "return=minimal",
    },
    body: JSON.stringify({
      name,
      email,
      project,
      budget,
      created_at: createdAt,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(`Supabase (${response.status}): ${errorData.message || JSON.stringify(errorData)}`);
  }

  return { channel: "supabase", sent: true };
}

export async function POST(req) {
  try {
    const body = await req.json();
    const { name, email, project, budget } = body;

    // Validate input
    if (!name || !email || !project || !budget) {
      return new Response(JSON.stringify({ error: "Missing required fields" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const createdAt = new Date().toISOString();
    const payload = { name, email, project, budget, createdAt };

    const results = await Promise.allSettled([
      saveToSupabase(payload),
      sendEmailNotification(payload),
      sendTelegramNotification(payload),
    ]);

    const errors = [];
    let anySent = false;

    for (const result of results) {
      if (result.status === "fulfilled") {
        if (result.value?.sent) anySent = true;
      } else {
        console.error("Contact channel error:", result.reason);
        errors.push(result.reason?.message || String(result.reason));
      }
    }

    if (!anySent) {
      const errorMessage = errors.length
        ? errors.join(" | ")
        : "No contact channels configured (check Vercel environment variables).";
      return new Response(JSON.stringify({ error: errorMessage }), {
        status: 500,
        headers: { "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  } catch (error) {
    console.error("Contact API error:", error);
    return new Response(JSON.stringify({ error: error.message || "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
