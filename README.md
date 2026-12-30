# Deskline web app

The frontend for Deskline, an internal IT support desk. People raise tickets, agents work on them, and an AI assistant answers questions about a user's own tickets.

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS. It talks to the Deskline API, which is a separate repository: [Deskline-Project-Backend](https://github.com/zaidrehman-ngi/Deskline-Project-Backend).

## Live

| What | URL |
|---|---|
| Web app | https://deskline-project-frontend.vercel.app |
| API | https://deskline-project-backend.vercel.app |

Log in with any seeded user from the [backend README](https://github.com/zaidrehman-ngi/Deskline-Project-Backend#sample-users), for example `usman@deskline.test` (requester), `bilal@deskline.test` (agent) or `sara@deskline.test` (admin), with the password `Password123!`.

## What you need

- Node.js 20.19 or newer (22 or 24 recommended)
- The Deskline API running, locally or deployed. Set it up first by following the [backend README](https://github.com/zaidrehman-ngi/Deskline-Project-Backend#run-it-locally), including the seed.

## Run it locally

1. Install the packages:

   ```bash
   npm install
   ```

2. Copy the example environment file:

   ```bash
   cp .env.example .env
   ```

   If the API is not on http://localhost:4000, change `API_URL` in `.env`.

3. Start the app:

   ```bash
   npm run dev
   ```

4. Open http://localhost:3000 and log in with one of the seeded users from the backend README, for example `usman@deskline.test` (requester) or `bilal@deskline.test` (agent). The password is `Password123!`.

## Environment variables

| Name | Example | What it is |
|---|---|---|
| `API_URL` | `http://localhost:4000` | Address of the Deskline API |

`API_URL` is read only on the Next.js server. It has no `NEXT_PUBLIC_` prefix, so it is never sent to the browser. The frontend holds no secrets: the Gemini key lives only in the backend.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Start the development server on port 3000 |
| `npm run build` then `npm start` | Build for production and run the built app |
| `npm run lint` | Check the code with ESLint |

## Deploy

The live app runs on Vercel. Deploy the API first by following the [backend deploy steps](https://github.com/zaidrehman-ngi/Deskline-Project-Backend#deploy), because the app needs its URL.

1. Import this repository on [Vercel](https://vercel.com). It detects Next.js, so the build settings can stay as they are.
2. In the project settings, add one environment variable:

   | Name | Value |
   |---|---|
   | `API_URL` | the deployed API address, for example `https://deskline-project-backend.vercel.app`, with no slash at the end |

3. Deploy, open the new URL and log in. Vercel deploys again on every push to `main`. After changing `API_URL`, redeploy so it takes effect.

The browser only talks to this app. The app's server calls the API, so the API needs no CORS setup.

## Pages

| Route | What it shows | Who |
|---|---|---|
| `/` | Welcome page | Everyone |
| `/login`, `/register` | Log in, create an account | Logged out |
| `/tickets` | Ticket list with filters, search, sort and pages, all kept in the URL | Requesters see their own tickets, agents and admins see all |
| `/tickets/new` | Raise a ticket | Logged in |
| `/tickets/[id]` | Ticket details and comments. Agents and admins can change status, priority and assignee, and draft a reply with the assistant | Logged in |
| `/tickets/[id]/edit` | Edit a ticket | Logged in |
| `/assistant` | Chat with the assistant about your own tickets | Logged in |
| `/admin/categories` | Add, rename and delete categories | Admins |
| `/admin/users` | List users and change their role | Admins |

## How it works

- Pages are Server Components and fetch from the API on the Next.js server. Forms and buttons are Client Components that call Server Actions in `src/actions/`, which call the API through the services in `src/services/`.
- After login, the token is stored in an httpOnly cookie, so browser JavaScript cannot read it. The Next.js server adds it to every API call.
- `src/proxy.ts` sends logged-out users to `/login` before a protected page loads. The API checks the token and the role on every request, so hiding a button is never the only guard.

[docs/rendering.md](docs/rendering.md) explains, page by page, where data is fetched and what renders on the server or in the browser.

## Project structure

```
src/
  app/          pages and layouts (App Router)
  components/   UI, grouped by feature: tickets, comments, assistant, auth, admin, ui
  actions/      Server Actions for forms and buttons
  services/     API calls, one file per resource
  lib/          API client, session and cookie helpers, shared types
  utils/        small helpers for filters, field errors, dates and labels
  proxy.ts      redirects for protected routes
docs/
  rendering.md  rendering and data fetching decisions
```
