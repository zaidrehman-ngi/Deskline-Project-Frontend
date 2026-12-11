# Rendering and data fetching

Where each page gets its data, and whether it renders on the server or in the browser.

## Rules for the whole app

- Pages and components are Server Components by default. A component becomes a Client Component only when it needs the browser: clicks, typing, `useState`, or `useEffect`.
- All backend calls go through a service in `src/services/`, which uses the axios client in `src/lib/api-client.ts`. Pages and components never call the backend URL themselves.
- `api-client.ts` is marked `server-only`. `API_URL` and `API_TOKEN` have no `NEXT_PUBLIC_` prefix, so they never reach the browser.
- Because the backend is called from the Next.js server and not from the browser, the backend does not need CORS for now.
- `cacheComponents` is on. Any component that awaits backend data sits inside a `<Suspense>` boundary, so the rest of the page shows straight away and the data streams in.
- Ticket data changes often, so it is not cached. Every request gets fresh data.
- `src/app/loading.tsx` is the app-wide fallback. `Suspense` boundaries inside a page use the same `Loader` component.

## Pages

| Route | Renders | Data | Why |
|---|---|---|---|
| `/` | Server, static | None | Welcome text and a link. Nothing changes per request, so it is prerendered at build time. |
| `/tickets` | Server. Static shell, ticket list streamed in. | `getTickets()` in `TicketsList`, inside `<Suspense>` | The list is read-only, so it needs no browser code. Fetching on the server keeps the token off the browser and sends the page with the data already in it. |

The header in `src/app/layout.tsx` is a Server Component. It only holds links.

## Planned pages

These follow the same rules. The details are decided on the day each page is built.

| Day | Route | Plan |
|---|---|---|
| 7 | `/tickets` with filters | Filters live in the URL query. The page reads `searchParams` on the server and passes them to `getTickets()`. Only the filter inputs are a Client Component, because they react to user input and update the URL. |
| 8 | `/tickets/[id]` | Ticket and comments load on the server. The comment form and the status, priority, and assignee controls are Client Components. |
| 9 | `/tickets/new`, edit | The page loads categories on the server. The form is a Client Component, because it needs input state and shows field errors. |
| 10 | `/login`, `/register` | The forms are Client Components. The temporary `API_TOKEN` is replaced by the logged-in user's token, kept where the server can read it so pages can still fetch on the server. |

## Temporary token

Until login is built on Day 10, `API_TOKEN` in `.env.local` holds a token for a seeded agent account. It expires after one day (`JWT_EXPIRES_IN=1d` in the backend), so it has to be refreshed by logging in through Swagger or Postman.
