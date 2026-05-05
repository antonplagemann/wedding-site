import { getInvitationByInviteCode } from "../utils/model";
import { generateBotHtml, isSocialBot } from "../utils/bot-detector";

/**
 * Middleware to handle social media bot requests for invitation pages
 * Returns pre-rendered HTML with Open Graph meta tags
 */
export default defineEventHandler((event) => {
  const url = getRequestURL(event);
  const userAgent = getRequestHeader(event, "user-agent");

  // Only handle invitation routes
  const invitationMatch = /^\/invitation\/(sk-[a-z0-9]+)$/.exec(url.pathname);
  if (!invitationMatch) {
    return; // Let other routes continue normally
  }

  // Check if this is a social media bot
  if (!isSocialBot(userAgent)) {
    return; // Let normal users get the SPA
  }

  const inviteCode = invitationMatch[1]!;

  try {
    // Fetch invitation from database
    const invitation = getInvitationByInviteCode(inviteCode ?? "invalid");

    if (!invitation) {
      // Return 404 HTML for bots
      setResponseStatus(event, 404);
      return `<!DOCTYPE html>
              <html lang="de">
                <head>
                  <meta charset="UTF-8">
                  <title>Einladung nicht gefunden</title>
                </head>
                <body>
                  <h1>Einladung nicht gefunden</h1>
                </body>
              </html>`;
    }

    // Generate title
    const guestNames = JSON.parse(invitation.guest_names) as string[];
    const title =
      guestNames.length === 1
        ? `Hochzeitseinladung für ${guestNames[0]}`
        : `Hochzeitseinladung für ${guestNames.slice(0, -1).join(", ")} & ${guestNames.slice(-1)[0]}`;

    const description = "Klicke hier, um die Einladung anzuzeigen.";
    // Get image URL - use host from request
    const imageUrl = `https://${url.host}/link-preview.jpg`;
    const siteUrl = `https://${url.host}/invitation/${inviteCode}`;

    // Generate and return bot-friendly HTML
    const html = generateBotHtml({
      title,
      description,
      imageUrl,
      url: siteUrl,
    });

    setResponseHeader(event, "Content-Type", "text/html; charset=utf-8");
    return html;
  } catch {
    // On error, let the request continue to SPA
    return;
  }
});
