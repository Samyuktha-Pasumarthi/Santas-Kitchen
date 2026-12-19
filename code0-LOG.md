# Code0 Usage Log

## Activity 1: Planning Client-Side Routing with `react-router-dom`
- **Task:** Plan `react-router-dom` setup across Landing, Pantry, Kitchen, Saved Recipes, Login, and Register pages.
- **Prompt Used:** "Inspect my React + Vite project in `client/src`. I already have `Landing.jsx` and `Navbar.jsx`. Explain what files and dependencies I need to add to set up client-side routing with `react-router-dom` for Landing (`/`), Pantry (`/pantry`), Kitchen (`/kitchen`), Saved Recipes (`/saved`), Login (`/login`), and Register (`/register`), using `<Link>` in `Navbar.jsx` and `Landing.jsx`."
- **What Code0 Helped With:** Provided the `npm install react-router-dom` step, `BrowserRouter`/`Routes`/`Route` boilerplate for `App.jsx`, the list of page files to create, and how to swap `<a href>` to `<Link to>`.
- **What I Independently Verified:** Code0 searched a different indexed Next.js repo (`mixtape-frontend/`) instead of my local `santa-kitchen/client`, so I ignored its Clerk/Next.js notes and kept my existing `./styles/index.css` import in `main.jsx` (instead of `./index.css`). I also skipped `server.historyApiFallback` since Vite handles SPA fallback natively in dev mode.
- **Final Outcome:** Installed `react-router-dom` and wired up working client-side routes for all 6 pages.

### Task 2: User Model & JWT Authentication Middleware
- **What I asked Code0 to do:** Review and scaffold the Mongoose `User` schema with `bcryptjs` password hashing, JWT token generation (`register`/`login`), and the `protect` auth middleware.
- **How Code0 helped:** Generated the modular controller/middleware structure and flagged keeping `password` excluded from default Mongoose queries (`select: false`).
- **What I independently verified:** Verified that `pre("save")` only hashes the password when modified, confirmed `comparePassword` works on login using `.select("+password")`, and tested token verification for protected routes returning `401` on missing/invalid Bearer tokens.
- **Final outcome:** Working JWT-based authentication wired to `/api/auth/register`, `/api/auth/login`, and `/api/auth/me` with no third-party auth dependencies.