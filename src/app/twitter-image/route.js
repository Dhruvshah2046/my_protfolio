import desktopPreview from "@/lib/desktopPreview";

export const dynamic = "force-static";
export function GET() {
  return desktopPreview();
}
