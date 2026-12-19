# Code0 Usage Log

## Activity 1: Planning Client-Side Routing with `react-router-dom`
- **Task:** Plan `react-router-dom` setup across Landing, Pantry, Kitchen, Saved Recipes, Login, and Register pages.
- **Prompt Used:** "Inspect my React + Vite project in `client/src`. I already have `Landing.jsx` and `Navbar.jsx`. Explain what files and dependencies I need to add to set up client-side routing with `react-router-dom` for Landing (`/`), Pantry (`/pantry`), Kitchen (`/kitchen`), Saved Recipes (`/saved`), Login (`/login`), and Register (`/register`), using `<Link>` in `Navbar.jsx` and `Landing.jsx`."
- **What Code0 Helped With:** Provided the `npm install react-router-dom` step, `BrowserRouter`/`Routes`/`Route` boilerplate for `App.jsx`, the list of page files to create, and how to swap `<a href>` to `<Link to>`.
- **What I Independently Verified:** Code0 searched a different indexed Next.js repo (`mixtape-frontend/`) instead of my local `santa-kitchen/client`, so I ignored its Clerk/Next.js notes and kept my existing `./styles/index.css` import in `main.jsx` (instead of `./index.css`). I also skipped `server.historyApiFallback` since Vite handles SPA fallback natively in dev mode.
- **Final Outcome:** Installed `react-router-dom` and wired up working client-side routes for all 6 pages.