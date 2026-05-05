# Wedding Invitation Website - AI Agent Instructions

## Project Architecture

**Nuxt 4 wedding invitation site** with personalized German invitations, RSVP forms, and admin dashboard. Built with TypeScript, Vue 3 composition API, and SQLite database.

### Tech Stack

- **Framework**: Nuxt 4 (SPA mode) + Nitro server
- **UI**: Nuxt UI v4 with Tailwind CSS v4 (blue theme)
- **Database**: SQLite via better-sqlite3 (synchronous queries)
- **Auth**: JWT tokens (admin) + invite codes (guests)
- **Dev**: Docker container with volume persistence

## Essential Commands

```bash
pnpm dev          # Dev server (use --no-fork for container stability)
pnpm build        # Production build
pnpm lint         # Dual linting: oxlint (fast) + eslint (comprehensive)
pnpm format       # Prettier with Tailwind plugin
pnpm ngrok        # External testing via ngrok tunnel
```

## Code Organization & Patterns

### Directory Structure

```
app/              # Client-side application
  components/
    invitation/   # Guest-facing form components
  pages/
    invitation/[code].vue  # Dynamic guest invitation pages
    admin/        # Protected admin UI pages
  stores/         # Pinia stores (admin.ts for auth state)
server/
  api/
    invitation/   # Public guest endpoints
    admin/        # Protected admin CRUD + export endpoints
  middleware/     # Auth middleware (JWT validation)
  utils/
    db.ts         # SQLite connection & migrations
    model.ts      # Database query functions (all synchronous)
    types.ts      # TypeScript interfaces
    auth.ts       # JWT sign/verify with jose
    index.ts      # Utility functions (generateSecret, validation)
```

### Vue Component Conventions

- **Template → Script → Style → i18n** block order (enforced by ESLint)
- Always use `<script setup lang="ts">` composition API
- Props with `defineProps<{ ... }>()`
- Emits with `defineEmits<{ ... }>()`
- V-Model bindings use `defineModel<{ ... }>({ required: true })`

### Database Patterns

**Critical**: All database operations are **synchronous** using better-sqlite3's `.get()`, `.all()`, `.run()`.

```typescript
// server/utils/model.ts - typical query pattern
export function getInvitationByInviteCode(
  invite_code: string,
): Invitation | undefined {
  return db
    .prepare("SELECT * FROM invitations WHERE invite_code = ?")
    .get(invite_code) as Invitation | undefined;
}
```

**Schema Overview** (see `server/utils/db.ts`):

- `invitations`: Stores invite codes, guest names (JSON array), personalized text
- `form_responses`: RSVP data with `guest_details` (JSON array of GuestDetail objects)
- `content_contributions`: Program contributions from guests

**Boolean Handling**: SQLite stores booleans as 0/1. Functions in `model.ts` normalize to JS booleans:

```typescript
function normalizeFormResponse(row: any): FormResponse | undefined {
  if (!row) return undefined;
  return { ...row, datenschutz: Boolean(row.datenschutz) } as FormResponse;
}
```

### API Route Patterns

**Public Routes** (no auth):

- `/api/invitation/[code]` - GET invitation + existing RSVP
- `/api/invitation/[code]/rsvp` - POST/PUT RSVP with guest details array
- `/api/invitation/[code]/content` - POST contribution

**Admin Routes** (JWT required via cookie):

- `/api/admin/login` - POST credentials, returns JWT in cookie
- `/api/admin/stats` - GET dashboard statistics
- `/api/admin/invitations` - GET all, POST create
- `/api/admin/invitations/[id]` - PUT/DELETE
- `/api/admin/responses` - GET all RSVPs with joined invitation data
- `/api/admin/contributions` - GET all contributions
- `/api/admin/export/{responses,contributions,invitations}` - CSV exports

**Auth Flow**:

1. `server/middleware/auth.ts` intercepts all `/api/admin/*` except `/login`
2. Validates JWT from `admin_token` cookie using `jose` library
3. Throws 401 if missing/invalid

### Invite Code System

Format: `sk-{20 lowercase alphanumeric chars}` (e.g., `sk-a1b2c3d4e5f6g7h8i9j0`)

Generated via `server/utils/index.ts`.

Codes are unique per invitation and used for guest access without passwords.

### Guest Experience Flow

1. Access `/invitation/sk-abc...` with personal code
2. See personalized greeting from `invitations.invitation_greeting` + text
3. Fill multi-guest RSVP form - each guest in `guest_names` gets separate zusage/essenswuensche
4. Submit creates/updates single `form_responses` record with JSON `guest_details` array
5. Optionally submit program contribution (separate record)

**Key behavior**: Form detects existing RSVP and switches to update mode (PUT instead of POST).

### Configuration Quirks

**Icons** (nuxt.config.ts): Hybrid strategy to minimize client bundle

- Server: All Lucide icons available
- Client: Icons are scanned from all files automatically

**Nuxt UI defaults** (app.config.ts): All form components default to `size: "lg"` and full width via:

```typescript
input: { defaultVariants: { size: "lg" }, slots: { root: "w-full" } }
```

**TypeScript**: Strict mode ON, but `noUncheckedIndexedAccess: false` to avoid excessive `?` checks.

**Security** (nuxt.config.ts):

- CSP disabled for dev convenience
- Rate limiting: 100 tokens/30s
- CORS: `*` origin (adjust for production)

## Development Workflows

### Adding New Admin Features

1. Create API route in `server/api/admin/`
2. Add model function in `server/utils/model.ts` (synchronous!)
3. Create/update admin page in `app/pages/admin/`
4. Update `app/stores/admin.ts` if auth state changes

### Database Changes

Modify `server/utils/db.ts` migration and restart server. No migration tracking - dev workflow only.

### Adding Icons

Must add to both:

1. `app.config.ts` icons map: `myIcon: "i-lucide-my-icon"`
2. Use in templates: `<UIcon name="i-lucide-my-icon" />`

### Testing External Access

Use `pnpm ngrok` to expose dev server for mobile/external testing. Vite configured to allow `.ngrok-free.app` hosts.

## Environment Variables

Required in `.env`:

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=password
ADMIN_JWT_SECRET=your-secret-key
```

## Key Files Reference

- `server/utils/types.ts` - All TypeScript interfaces for DB models
- `app/app.config.ts` - Nuxt UI theme + icon mappings
- `nuxt.config.ts` - Icon strategy, security, runtime config
- `server/utils/model.ts` - All database operations (authoritative source)

## Common Pitfalls

- Don't use async/await for database operations - better-sqlite3 is synchronous
- Don't forget to add icons to `app.config.ts` client bundle
- Admin routes need JWT middleware - public guest routes don't
- SQLite booleans (0/1) must be normalized to JS booleans in model layer
- Guest names and details stored as JSON strings - parse/stringify when reading/writing
