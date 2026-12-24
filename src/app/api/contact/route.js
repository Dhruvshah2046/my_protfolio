const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const ipRequests = new Map();

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cleanSingleLine(value, maxLength) {
  return typeof value === "string"
    ? value.replace(/[\r\n]+/g, " ").trim().slice(0, maxLength)
    : "";
}

function isRateLimited(req) {
  const forwarded = req.headers.get("x-forwarded-for") || "";
  const ip = forwarded.split(",")[0].trim() || "unknown";
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);

  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }

  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

/**
 * Forward contact submission via Resend email API when RESEND_API_KEY is configured.
 */
async function sendEmailNotification({ name, email, phone, project, budget, createdAt }) {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { channel: "email", skipped: true };

  const toEmail = process.env.CONTACT_EMAIL_TO || "dhruvshah0420@gmail.com";
  const fromEmail = process.env.CONTACT_EMAIL_FROM || "Portfolio Bridge <onboarding@resend.dev>";

  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safePhone = escapeHtml(phone);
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
        `Contact Number: ${phone}`,
        `Project / Issue: ${project}`,
        `Budget: ${budget}`,
        `Time: ${createdAt}`,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; padding: 24px; background: #0c0c14; color: #f4f4f8; border-radius: 12px; border: 1px solid #2a1b4e;">
          <h2 style="margin: 0 0 16px; color: #a855f7;">New Portfolio Inquiry</h2>
          <p style="margin: 8px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 8px 0;"><strong>Email:</strong> <a href="mailto:${safeEmail}" style="color: #c084fc;">${safeEmail}</a></p>
          <p style="margin: 8px 0;"><strong>Contact Number:</strong> <a href="tel:${safePhone}" style="color: #c084fc;">${safePhone}</a></p>
          <p style="margin: 8px 0;"><strong>What they're dealing with:</strong> ${safeProject}</p>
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
async function sendTelegramNotification({ name, email, phone, project, budget, createdAt }) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!botToken || !chatId) return { channel: "telegram", skipped: true };

  const text = [
    `<b>New Portfolio Inquiry</b>`,
    ``,
    `<b>Name:</b> ${escapeHtml(name)}`,
    `<b>Email:</b> ${escapeHtml(email)}`,
    `<b>Contact Number:</b> ${escapeHtml(phone)}`,
    `<b>What they're dealing with:</b> ${escapeHtml(project)}`,
    `<b>Budget:</b> ${escapeHtml(budget)}`,
    `<b>Time:</b> ${escapeHtml(createdAt)}`,
  ].join("\n");

  const response = await fetch(`https://api.telegram.org/bot${botToken.trim()}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId.trim(),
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
async function saveToSupabase({ name, email, phone, project, budget, createdAt }) {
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
      phone,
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
    if (isRateLimited(req)) {
      return new Response(JSON.stringify({ error: "Too many requests. Please wait a few minutes and try again." }), {
        status: 429,
        headers: { "Content-Type": "application/json" },
      });
    }

    const body = await req.json();

    // Honeypot check: silently accept bot submissions without forwarding
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return new Response(JSON.stringify({ success: true }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }

    const name = cleanSingleLine(body.name, 100);
    const email = cleanSingleLine(body.email, 120);
    const phone = cleanSingleLine(body.phone, 30);
    const project = cleanSingleLine(body.project, 200);
    const budget = cleanSingleLine(body.budget, 60);

    if (!name || !email || !phone || !project || !budget) {
      return new Response(JSON.stringify({ error: "Please fill in all required fields." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    if (!EMAIL_REGEX.test(email)) {
      return new Response(JSON.stringify({ error: "Please enter a valid email address." }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }

    const createdAt = new Date().toISOString();
    const payload = { name, email, phone, project, budget, createdAt };

    const results = await Promise.allSettled([
      saveToSupabase(payload),
      sendEmailNotification(payload),
      sendTelegramNotification(payload),
    ]);

    let anySent = false;

    for (const result of results) {
      if (result.status === "fulfilled") {
        if (result.value?.sent) anySent = true;
      } else {
        console.error("Contact channel error:", result.reason);
      }
    }

    if (!anySent) {
      console.error("All contact channels failed or were unconfigured.");
      return new Response(JSON.stringify({ error: "Unable to send your message right now. Please try again later." }), {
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
    return new Response(JSON.stringify({ error: "Unable to send your message right now. Please try again later." }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
}
