# Implement JWT-based authentication (register, login, getMe) with CommonJS require/module.exports in the Express + Mongoose backend under server/: create User model, auth middleware, auth controller, auth routes, and mount routes in app.js.

Plan: `6b264bbd1b66acaa64ce6bbf`
Repositories: samyuktha-pasumarthi/santas-kitchen

## Tasks

- [x] Create server/src/models/User.js
- [x] Create server/src/middleware/authMiddleware.js
- [x] Create server/src/controllers/authController.js
- [x] Create server/src/routes/authRoutes.js
- [x] Update server/src/app.js

## Code0 Usage Log

### Activity 1: Planning Client-Side Routing with `react-router-dom`
- **Task:** Plan `react-router-dom` setup across Landing, Pantry, Kitchen, Saved Recipes, Login, and Register pages.
- **Prompt Used:** "Inspect my React + Vite project in `client/src`. I already have `Landing.jsx` and `Navbar.jsx`. Explain what files and dependencies I need to add to set up client-side routing with `react-router-dom` for Landing (`/`), Pantry (`/pantry`), Kitchen (`/kitchen`), Saved Recipes (`/saved`), Login (`/login`), and Register (`/register`), using `<Link>` in `Navbar.jsx` and `Landing.jsx`."
- **What Code0 Helped With:** Provided the `npm install react-router-dom` step, `BrowserRouter`/`Routes`/`Route` boilerplate for `App.jsx`, the list of page files to create, and how to swap `<a href>` to `<Link to>`.
- **What I Independently Verified:** Code0 searched a different indexed Next.js repo (`mixtape-frontend/`) instead of my local `santa-kitchen/client`, so I ignored its Clerk/Next.js notes and kept my existing `./styles/index.css` import in `main.jsx` (instead of `./index.css`). I also skipped `server.historyApiFallback` since Vite handles SPA fallback natively in dev mode.
- **Final Outcome:** Installed `react-router-dom` and wired up working client-side routes for all 6 pages.

## Additional Completed Work

### Backend APIs & Fixes
- [x] Create `server/src/models/Recipe.js` (Mongoose schema linked to `User`)
- [x] Create `server/src/controllers/recipeController.js` (`getRecipes`, `saveRecipe`, `deleteRecipe`)
- [x] Create `server/src/routes/recipeRoutes.js` and mount `/api/recipes` in `server/src/app.js`
- [x] Implement AI recipe generator (`server/src/services/aiService.js` and `/api/ai/suggest` using `@google/genai` with `gemini-3.5-flash`)
- [x] Fix `authMiddleware` import in `server/src/routes/recipeRoutes.js` (default export instead of destructured `{ protect }`)
- [x] Update `server/src/controllers/authController.js` to return `{ token, user: { id, name, email } }` on `registerUser` and `loginUser` (and remove stray top-level `res.json`)

### Frontend Pages & UI
- [x] Build `SavedRecipes.jsx` and `SavedRecipes.css` with polka-dot responsive backgrounds (`polka_desktop.png`, `polka_mobile.png`), side-by-side black recipe cards, and full candy-cane striped borders
- [x] Wire saved recipe card clicks to open directly into the maroon envelope view on `/kitchen` via React Router `location.state.recipe`
- [x] Clean up duplicate state declarations in `client/src/pages/Kitchen.jsx`
- [x] Build `Login.jsx`, `Register.jsx`, and shared `Auth.css` styled with candy-cane beige cards and evergreen `#044529` buttons, storing `token` and `user` in `localStorage`
- [x] Update `Navbar.jsx` and `Navbar.css`:
  - [x] Swap Saved Recipes icon to the rounded-top notched bookmark outline SVG
  - [x] Increase Login Santa-hat badge icon size (`30px` desktop / `24px` mobile)
  - [x] Style Saved Recipes and Login as rounded black rectangular buttons with equal fixed height and wider spacing
  - [x] Dynamically display logged-in user's name in place of "Login" using `localStorage` and `useLocation`
  - [x] Add missing `useState`, `useEffect`, and `useLocation` imports in `Navbar.jsx`

---

Written by code0 when the plan was approved. The plan itself lives outside this
repository — see `~/.code0/plans/` — because a plan can span repositories and is
not a source file. This note is the thread back to it.
