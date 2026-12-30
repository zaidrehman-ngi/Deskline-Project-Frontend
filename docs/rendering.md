# Rendering and data fetching

Where each page gets its data, and whether it renders on the server or in the browser.

## Rules for the whole app

- Pages and components are Server Components by default. A component becomes a Client Component only when it needs the browser: clicks, typing, `useState`, or `useEffect`.
- All backend calls go through a service in `src/services/`, which uses the axios client in `src/lib/api-client.ts`. Pages and components never call the backend URL themselves.
- `api-client.ts` is marked `server-only`. `API_URL` has no `NEXT_PUBLIC_` prefix, so it never reaches the browser. The user's token is read from an httpOnly cookie on the server, so browser JavaScript never sees it either.
- Because the backend is called from the Next.js server and not from the browser, the backend does not need CORS for now.
- `cacheComponents` is on. Any component that awaits backend data sits inside a `<Suspense>` boundary, so the rest of the page shows straight away and the data streams in.
- Ticket data changes often, so it is not cached. Every request gets fresh data.
- `src/app/loading.tsx` is the app-wide fallback. `Suspense` boundaries inside a page use the same `Loader` component.
- Writes go through Server Actions in `src/actions/`. A Client Component calls the action, the action runs on the server and calls a service, so the token stays on the server for writes too. After a successful write the action calls `refresh()`, and the server renders the page again with fresh data.
- `getCurrentUser()` in `src/lib/session.ts` reads the user id and role from the token in the cookie. It is only used to decide what to show, such as hiding agent controls from requesters. The backend guards still decide what is allowed.

## Pages

| Route | Renders | Data | Why |
|---|---|---|---|
| `/` | Server, static | None | Welcome text and a link. Nothing changes per request, so it is prerendered at build time. |
| `/login` | Server, static shell. The form runs in the browser. | None until submit. `submitLogin` calls `login()` on the server. | The page has no data. The form is a Client Component because it shows pending state and errors. |
| `/register` | Server, static shell. The form runs in the browser. | None until submit. `submitRegister` calls `register()` and then `login()` on the server. | Same as login. Field errors from the backend show under the right input. |
| `/tickets` | Server. Static shell, ticket list streamed in. Only the filter bar runs in the browser. | `TicketsList` awaits `searchParams`, then calls `getTickets(filters)`, `getCategories()` and, for agents and admins, `getAgents()` in parallel, inside `<Suspense>` | The list is read-only, so it needs no browser code. Fetching on the server keeps the token off the browser and sends the page with the data already in it. |
| `/tickets/[id]` | Server. Static shell with the back link, ticket streamed in, comments streamed in after it. The comment form, the agent controls and the close button run in the browser. | `TicketDetail` awaits `params` and calls `getTicket(id)` inside `<Suspense>`. `TicketComments` calls `getComments(id)` inside its own `<Suspense>`. | Reading the ticket and comments needs no browser code. Only the parts the user types into or clicks are Client Components. |
| `/tickets/new` | Server. Static shell with the heading, form streamed in. The form runs in the browser. | `NewTicketForm` calls `getCategories()` inside `<Suspense>` | The category list comes from the server. The form is a Client Component because it shows pending state and field errors. |
| `/tickets/[id]/edit` | Server. Static shell with the heading, form streamed in. The form runs in the browser. | `EditTicketForm` awaits `params`, then calls `getTicket(id)` and `getCategories()` in parallel, inside `<Suspense>` | The saved values and categories come from the server and fill the same form used for creating. |
| `/assistant` | Server, static shell with the heading. The chat runs in the browser. | None on load. Each question goes through the `ask` Server Action, which calls `askAssistant()` on the server. | The chat keeps the messages in `useState` and reacts to typing, so it is a Client Component. The answer comes from the backend, which calls Gemini, so the API key never reaches the Next.js app or the browser. |
| `/admin/categories` | Server. Static shell with the heading, list streamed in. The add form and each row's rename and delete buttons run in the browser. | `CategoriesList` checks the role, then calls `getCategories()` inside `<Suspense>` | The list is read on the server. Only the parts the admin types into or clicks are Client Components. |
| `/admin/users` | Server. Static shell with the heading, table streamed in. Each role dropdown runs in the browser. | `UsersList` checks the role, then calls `getUsers()` inside `<Suspense>` | The table is read on the server. The dropdown is a Client Component because it saves on change and shows errors. |

The header in `src/app/layout.tsx` is a Server Component. The logo is in the static shell. `HeaderNav` reads the user from the cookie inside `<Suspense>`, because the links depend on who is logged in. Each link is a small `NavLink` Client Component, because it needs `usePathname()` to highlight the current page.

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
- Agents and admins also see a "Draft reply" button in the comment form. `TicketComments` reads the role on the server and passes `canDraft` to the form. The button calls the `draftReply` Server Action inside `useTransition`, and the backend reads the ticket and its comments and returns a suggested reply. The draft is placed in the textarea and is never posted by itself: the agent edits it and clicks "Add comment". If the textarea already has text, the form asks before replacing it. While the draft is loading, the textarea and both buttons are disabled.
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

## Admin pages

- Only admins see the "Categories" and "Users" links. `CategoriesList` and `UsersList` read the role on the server and call `notFound()` for anyone else, so an agent or requester who types the URL sees `src/app/admin/not-found.tsx`. The backend refuses these routes for non-admins with 403 anyway.
- Categories: `AddCategoryForm` calls the `addCategory` Server Action. Each `CategoryRow` can switch to an input to rename, or delete after a confirmation. The actions in `src/actions/categories.ts` check for an empty or too long name (50 characters, the same as the backend) before calling it, then show the backend's message if it refuses, such as a name that already exists or a category that tickets still use.
- Users: `UserRoleSelect` calls the `changeUserRole` Server Action as soon as the role changes, and goes back to the saved role on an error. The admin's own row shows their role without a dropdown, so they cannot remove their own admin access by mistake.
- The backend reads the user's role from the database on every request, so a new role applies to the API straight away. The header reads the role from the token, so the user sees their new menu after they log in again. The page says this above the table.

## Loading, empty and error states

- Loading: every component that fetches sits inside `<Suspense>` with the `Loader`, and `src/app/loading.tsx` covers whole pages.
- Empty: the ticket list shows one of three messages, the comment thread shows "No comments yet.", and the admin pages show "No categories yet." or "No users yet."
- Error: `SectionErrorBoundary` wraps each part of a page that fetches (the ticket list, the ticket detail, the comments, both forms, and both admin lists). If one part fails, only that part shows an error with a "Try again" button, and the rest of the page stays. `src/app/error.tsx` catches anything else and keeps the header.
- Not found: `notFound()` is not treated as an error, so a missing ticket still shows the not-found page.

## Assistant chat

- `AssistantChat` keeps the conversation in `useState`. The messages live only in the browser tab and are gone after a refresh.
- Sending a question calls the `ask` Server Action inside `useTransition`. While it waits, a "Thinking..." bubble shows and the Send button is disabled, so the same question cannot be sent twice.
- `ask` trims the question and checks it is not empty and not over 500 characters, the same limit as the backend. It returns either `{ answer }` or `{ error }`, so the chat never has to catch an exception.
- When the backend refuses or fails, the chat shows its message in a red bubble and puts the question back in the input. When the backend cannot be reached at all, it shows "The assistant could not be reached. Please try again."
- The chat scrolls to the newest message after each one is added.
- The chat sends only the question. The backend loads the signed-in user's own tickets from the token and passes them to the model, so the browser cannot choose whose tickets are used.

## Login and tokens

- The backend's login answers with a token in the JSON body. `submitLogin` saves it in the `deskline_token` cookie on the Next.js server and redirects to `/tickets`.
- The cookie is `httpOnly`, so browser JavaScript cannot read it, and `sameSite: "lax"`, so another site cannot send a form to Deskline with it. It is `secure` in production and lasts one day, the same as the backend's `JWT_EXPIRES_IN`.
- The browser sends the cookie to the Next.js server with every request. `getToken()` reads it there, and the axios interceptor adds it as `Authorization: Bearer <token>` on every backend call. Login and register have no token yet, so the interceptor adds no header, and the backend allows those two routes without one.
- Register creates the account, then logs in with the same email and password, so the user lands on `/tickets` without typing them again. The backend never returns the password, so the action uses what the user typed.
- Logout is a Server Action that deletes the cookie and redirects to `/login`.

## Protected routes and roles

- `src/proxy.ts` runs before every `/tickets` page, `/assistant`, every `/admin` page, `/login` and `/register`. With no token, or an expired one, it deletes the cookie and redirects `/tickets` pages, `/assistant` and `/admin` pages to `/login`. With a valid token it redirects `/login` and `/register` to `/tickets`.
- The proxy only reads the token's expiry time. It does not check the signature, so it is a convenience, not security. The backend's JWT guard checks every request.
- The header shows "Log in" and "Register" when nobody is logged in. Requesters see "My tickets", agents and admins see "All tickets", and everyone logged in sees "New ticket", "Assistant", their role and "Log out". Admins also see "Categories" and "Users".
- Hiding something in the interface is never the only guard. These were checked against the API with each role's token, and the backend refuses all of them:

| Hidden in the interface | Tried directly against the API | Answer |
|---|---|---|
| Any page without logging in | `GET /tickets` with no token, or a fake one | 401 |
| Assignee filter, for requesters | `GET /users/agents` as a requester | 403 |
| Agent controls, for requesters | `PATCH` status, priority or assignee on their own ticket as a requester | 403 |
| Other people's tickets, for requesters | `GET`, `PATCH`, or `POST` a comment on another user's ticket as a requester | 404 |
| Ticket delete, and the admin pages for requesters and agents | `DELETE /tickets/:id`, `POST /categories`, `GET /users`, `PATCH /users/:id/role` as a requester or agent | 403 |
| Assigning to someone else | `PATCH` assignee to another agent as an agent | 403 |
| Assistant page without logging in | `POST /assistant/ask` with no token | 401 |
| "Draft reply" button, for requesters | `POST /assistant/tickets/:id/draft-reply` as a requester | 403 |
