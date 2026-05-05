/**
 * Detects if the request is from a social media bot/crawler
 */
export function isSocialBot(userAgent: string | undefined): boolean {
  if (!userAgent) return false;

  const botPatterns = [
    /whatsapp/i,
    /slackbot/i,
    /telegrambot/i,
    /signal/i,
    /ms-teams/i,
    /discordbot/i,
    /skypeuripreview/i,
    /linkedinbot/i,
  ];

  return botPatterns.some((pattern) => pattern.test(userAgent));
}

/**
 * Generates HTML with Open Graph meta tags for social media previews
 */
export function generateBotHtml(params: {
  title: string;
  description: string;
  imageUrl: string;
  url: string;
}): string {
  const { title, description, imageUrl, url } = params;

  // Escape once per variable
  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapedTitle}</title>
  <meta name="description" content="${escapedDescription}">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${escapedTitle}">
  <meta property="og:description" content="${escapedDescription}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:alt" content="Hochzeitseinladung">
  <meta property="og:locale" content="de_DE">
  
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <meta http-equiv="refresh" content="0;url=${url}">
</head>
<body>
  <h1>${escapedTitle}</h1>
  <p>${escapedDescription}</p>
  <p><a href="${url}">Zur Einladung</a></p>
</body>
</html>`;
}

function escapeHtml(text: string): string {
  const map: Record<string, string> = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m] ?? m);
}
