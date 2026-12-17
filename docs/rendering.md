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
- Writes go through Server Actions in `src/actions/`. A Client Component calls the action, the action runs on the server and calls a service, so the token stays on the server for writes too. After a successful write the action calls `refresh()`, and the server renders the page again with fresh data.
- `getCurrentUser()` in `src/lib/session.ts` reads the user id and role from the token payload. It is only used to decide what to show, such as hiding agent controls from requesters. The backend guards still decide what is allowed.

## Pages

| Route | Renders | Data | Why |
|---|---|---|---|
| `/` | Server, static | None | Welcome text and a link. Nothing changes per request, so it is prerendered at build time. |
| `/tickets` | Server. Static shell, ticket list streamed in. Only the filter bar runs in the browser. | `TicketsList` awaits `searchParams`, then calls `getTickets(filters)`, `getCategories()` and, for agents and admins, `getAgents()` in parallel, inside `<Suspense>` | The list is read-only, so it needs no browser code. Fetching on the server keeps the token off the browser and sends the page with the data already in it. |
| `/tickets/[id]` | Server. Static shell with the back link, ticket streamed in, comments streamed in after it. The comment form, the agent controls and the close button run in the browser. | `TicketDetail` awaits `params` and calls `getTicket(id)` inside `<Suspense>`. `TicketComments` calls `getComments(id)` inside its own `<Suspense>`. | Reading the ticket and comments needs no browser code. Only the parts the user types into or clicks are Client Components. |
| `/tickets/new` | Server. Static shell with the heading, form streamed in. The form runs in the browser. | `NewTicketForm` calls `getCategories()` inside `<Suspense>` | The category list comes from the server. The form is a Client Component because it shows pending state and field errors. |
| `/tickets/[id]/edit` | Server. Static shell with the heading, form streamed in. The form runs in the browser. | `EditTicketForm` awaits `params`, then calls `getTicket(id)` and `getCategories()` in parallel, inside `<Suspense>` | The saved values and categories come from the server and fill the same form used for creating. |

The header in `src/app/layout.tsx` is a Server Component. It only holds links.

## Ticket list filters

- The URL is the single source of truth for the list: `status`, `priority`, `categoryId`, `assigneeId`, `search`, `sortBy`, `order`, and `page` all live in the query string. A refresh, a shared link, or the back button shows the same list.
- The page passes the `searchParams` promise down without awaiting it, so the heading stays in the static shell. `TicketsList` awaits it inside `<Suspense>`.
- `parseTicketFilters()` in `src/utils/ticket-filters.ts` turns the raw query into safe filters. Unknown values are dropped instead of being sent to the backend, so a hand-edited URL cannot break the page with a 400.
- `TicketFilters` is a Client Component because it handles typing and select changes. It never fetches data. It builds a new URL with `buildTicketsUrl()` and calls `router.push()`, and the server renders the new list. `useTransition` shows "Updating..." while that happens.
- Changing any filter or the sort resets `page`, so a filter never lands on an empty page.
- Pagination is a Server Component made of plain `Link`s built with the same `buildTicketsUrl()`, so it needs no browser code.
- Empty results show one of three messages: no tickets at all, no tickets matching the filters (with a clear link), or a page number past the last page (with a link to page one).
- The assignee filter is shown only to agents and admins. Its options come from `GET /users/agents`, which returns only the id and name of agents and admins, because both can be assigned tickets.

## Ticket detail

- `getTicket()` calls `notFound()` when the id is not a UUID or the backend answers 404. The backend also answers 404 when a requester opens someone else's ticket, so the page does not reveal that the ticket exists. `src/app/tickets/[id]/not-found.tsx` shows the message.
- Comments are listed oldest first. `CommentForm` is a Client Component that calls the `addComment` Server Action through `useActionState`. The action checks for an empty or too long comment before calling the backend, and shows the backend's message if it refuses. The typed text is kept on error and cleared on success.
- `TicketControls` is shown only to agents and admins. Status and priority save as soon as they change. The assignee button follows the backend rule that agents can only assign tickets to themselves: "Assign to me" when nobody has it, "Take over" when someone else has it, and "Unassign" when it is assigned to the current user. On an error the controls show the message and go back to the saved values.
- The controls use `key={ticket.updatedAt}`, so after a save they start again from the values the server sent back.
- Requesters see a "Close ticket" button on their own tickets that are not closed yet. It asks for confirmation, then calls the same `changeTicket` Server Action with `status: "CLOSED"`, which is the only status change the backend allows a requester.
- Everyone who can open a ticket sees an "Edit" link, because requesters can only open their own tickets.

## Create and edit forms

- `TicketForm` is one Client Component used by both pages. The page passes the Server Action, the starting values, the button label and the cancel link.
- `submitNewTicket` and `submitTicketEdit` read the form, trim the title and description, and call the backend. They do not repeat the backend's validation rules. The browser checks `required` and `maxLength` before submitting, and the backend has the final say.
- When the backend answers 400, `splitFieldErrors()` in `src/utils/field-errors.ts` matches each message to a field by its first word, for example `title should not be empty` goes under Title and `Category not found` goes under Category. "Should not be empty" wins over other messages for the same field. Messages that match no field are shown at the top of the form.
- The action returns the submitted values with the errors, and the form uses `key` on those values, so nothing the user typed is lost.
- Requesters cannot change priority, and the backend refuses any request from a requester that includes it. The edit form hides the priority field for requesters, and `submitTicketEdit` checks the role on the server and leaves priority out.
- After a successful save the action redirects to the ticket's detail page.

## Loading, empty and error states

- Loading: every component that fetches sits inside `<Suspense>` with the `Loader`, and `src/app/loading.tsx` covers whole pages.
- Empty: the ticket list shows one of three messages, and the comment thread shows "No comments yet."
- Error: `SectionErrorBoundary` wraps each part of a page that fetches (the ticket list, the ticket detail, the comments, and both forms). If one part fails, only that part shows an error with a "Try again" button, and the rest of the page stays. `src/app/error.tsx` catches anything else and keeps the header.
- Not found: `notFound()` is not treated as an error, so a missing ticket still shows the not-found page.

## Planned pages

These follow the same rules. The details are decided on the day each page is built.

| Day | Route | Plan |
|---|---|---|
| 10 | `/login`, `/register` | The forms are Client Components. The temporary `API_TOKEN` is replaced by the logged-in user's token, kept where the server can read it so pages can still fetch on the server. |

## Temporary token

Until login is built on Day 10, `API_TOKEN` in `.env` holds a token for a seeded agent account. It expires after one day (`JWT_EXPIRES_IN=1d` in the backend), so it has to be refreshed by logging in through Swagger or Postman.
