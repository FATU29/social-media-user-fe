# social-fe

Frontend for Google SSO login flow using Next.js App Router and MUI.

## Local setup

1. Create local env file.

```bash
cp .env.example .env.local
```

2. Ensure `.env.local` has backend auth base URL.

```dotenv
NEXT_PUBLIC_AUTH_API_URL=http://localhost:8080
```

3. Run dev server.

```bash
npm run dev
```

Open `http://localhost:3000`.

## Frontend architecture

- Zustand store: `store/auth-store.ts`
- React Query hooks: `hooks/use-auth-mutations.ts`
- API module: `lib/api/auth.ts` + `lib/api/http-client.ts`
- Validation schema: `lib/validation/auth-schemas.ts`

## Auth form routes

- `/login`
- `/register`
- `/forgot`
- `/reset-password`
- `/loign` (compat redirect -> `/login`)

## Google SSO flow

1. From home page, user clicks `Continue with Google`.
2. Browser is redirected to backend endpoint `GET /api/auth/google`.
3. Backend creates OAuth state and redirects to Google.
4. Google redirects back to frontend callback page `GET /auth/google/callback`.
5. Frontend callback page calls backend `GET /api/auth/google/callback?code=...&state=...`.
6. Backend returns access/refresh token JSON.

## Important note about callback location

Do not put callback handling in `app/api`. In App Router, `app/api` is server route-handler code.

Use frontend route page instead:

- `app/auth/google/callback/page.tsx`

This avoids server-side route behavior when you need browser-side OAuth callback handling.
