# Wedding Invitation Website

A personalized wedding invitation website built with **Nuxt 4**, featuring RSVP forms, an admin dashboard, and guest-specific invite codes. German language UI with full mobile support.

## Features

- Personalized invitations via unique invite codes (`sk-...`)
- Multi-guest RSVP form with dietary preferences
- Admin dashboard with statistics, RSVP management, and CSV exports
- Calendar integration (Google, Outlook, Apple / ICS)
- Wedding photo gallery with download support (`/f/[code]`)
- Dark mode support
- Mobile-responsive design
- SQLite database (zero external dependencies)
- JWT-based admin authentication

## Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) 20+
- [pnpm](https://pnpm.io/) 10+

### Setup

```bash
# Install dependencies
pnpm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your values

# Copy and configure wedding details
cp app/wedding.config.example.ts app/wedding.config.ts
# Edit app/wedding.config.ts with your couple names, venue, dates, etc.

# Copy and configure the deploy script
cp deploy.example.sh deploy.sh && chmod +x deploy.sh
# Edit deploy.sh with your server details

# Start dev server
pnpm dev
```

### Configuration

Both configuration files follow the same pattern: a committed `*.example.*` file serves as a template, and the real file is gitignored.

| File                            | Committed?         | Purpose                            |
| ------------------------------- | ------------------ | ---------------------------------- |
| `.env.example`                  | ✅ Yes             | Template for environment variables |
| `.env`                          | ❌ No (gitignored) | Your real secrets & contact info   |
| `app/wedding.config.example.ts` | ✅ Yes             | Template for wedding details       |
| `app/wedding.config.ts`         | ❌ No (gitignored) | Your real wedding details          |
| `deploy.example.sh`             | ✅ Yes             | Template for the deploy script     |
| `deploy.sh`                     | ❌ No (gitignored) | Your real deploy script            |

**Wedding details** (`app/wedding.config.ts`) — couple names, venue, dates, parking, transit, timeline, RSVP deadline. If this file is missing, the app falls back to `wedding.config.example.ts`.

**Environment variables** (`.env`) — admin credentials, JWT secret, contact phone & email shown to guests.

### Environment Variables

See [`.env.example`](.env.example) for all required variables:

| Variable                  | Description                                              |
| ------------------------- | -------------------------------------------------------- |
| `ADMIN_USERNAME`          | Admin dashboard login username                           |
| `ADMIN_PASSWORD`          | Admin dashboard login password                           |
| `ADMIN_JWT_SECRET`        | Secret key for JWT token signing                         |
| `CONTACT_PHONE_NUMBER`    | Contact phone (shown to guests)                          |
| `CONTACT_EMAIL`           | Contact email (shown to guests)                          |
| `GALLERY_CODE`            | _(Optional)_ URL path segment for the photo gallery      |
| `GALLERY_HD_DOWNLOAD_URL` | _(Optional)_ External link for HD photo download         |
| `GALLERY_ZIP_PASSWORD`    | _(Optional)_ Password shown to guests for HD ZIP archive |

> The gallery feature (`/f/[code]`) is **optional**. If the `GALLERY_*` variables are not set, the gallery route returns an error — it has no effect on the invitation or RSVP flows.

### Photo Gallery

The gallery is served from `public/<GALLERY_CODE>/` as static files. That directory is gitignored — populate it directly on the server (e.g. via `rsync` or `scp`). Guests access it at `/f/<GALLERY_CODE>`.

> **Important:** `link-preview.jpg` (`public/link-preview.jpg`) is committed as a generic placeholder. Replace it with your own branded Open Graph image before deploying so shared links show the correct preview.

## Commands

```bash
pnpm dev          # Dev server
pnpm build        # Production build
pnpm start        # Start production server
pnpm lint         # Lint (oxlint + eslint)
pnpm format       # Format with Prettier
pnpm check        # TypeScript type-check
```

> **Production note:** `corsHandler.origin` in `nuxt.config.ts` is set to `"*"` for development convenience. Restrict it to your own domain before going live.

## Tech Stack

- [Nuxt 4](https://nuxt.com/) (SPA mode) + Nitro server
- [Nuxt UI v4](https://ui.nuxt.com/) + Tailwind CSS v4
- [SQLite](https://www.sqlite.org/) via better-sqlite3
- [Pinia](https://pinia.vuejs.org/) for state management
- [jose](https://github.com/panva/jose) for JWT auth

## Project Structure

```
app/                    # Client-side application
  wedding.config.ts     # ← All wedding-specific content (customize this!)
  components/           # Vue components
  pages/                # Route pages (invitation + admin)
  composables/          # Shared composables
  stores/               # Pinia stores
server/                 # Nitro server
  api/                  # API routes (invitation + admin)
  utils/                # Database, auth, models
```

## License

[MIT](LICENSE)
