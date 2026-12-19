# 🎄 Santa's Kitchen

## 1. Project Description & Features

**Santa's Kitchen** is a festive, full-stack MERN recipe generator and personal cookbook powered by **Google Gemini (`gemini-3.5-flash`)**. Built with a vintage burgundy harlequin/polka aesthetic, candy-cane borders, and custom typography (**Instrument Serif**, **Poppins**, **Courier Prime**), it turns ingredients from your pantry into custom-generated recipes unwrapped inside an animated maroon envelope.

* **Live Frontend (Vercel):** `https://santas-kitchen-gamma.vercel.app/`
* **Live Backend API (Render):** `https://santas-kitchen-api.onrender.com`

### Key Features

* **User Authentication:** Register, log in, and maintain authenticated sessions with JWT and `bcryptjs` password hashing, with dynamic username display in the Navbar via `localStorage` and `useLocation`.
* **Pantry & Kitchen Preferences:** Add available pantry ingredients and customize preferences before triggering recipe generation.
* **AI Recipe Generation:** Calls `/api/ai/suggest` using the `@google/genai` SDK (`gemini-3.5-flash`) to generate tailored festive recipes from pantry inputs.
* **Animated Recipe Reveal:** Custom simmering/candy-cane loading transition leading into an interactive maroon envelope recipe view.
* **Saved Recipe Book:** Displays saved recipes as side-by-side black cards with full candy-cane striped borders. Clicking any card opens it directly inside the maroon envelope kitchen view via React Router state (`location.state.recipe`).
* **Custom Responsive UI:** Features a branded Navbar, notched bookmark Saved Recipes button, Santa-hat login icon, and equal-height rounded black rectangular buttons across desktop and mobile.

---

## 2. Technologies Used & Application Architecture

### Tech Stack

* **Frontend:** React, Vite, React Router DOM, CSS3
* **Backend:** Node.js, Express, Helmet, CORS, dotenv
* **Database:** MongoDB Atlas with Mongoose ODM
* **Authentication:** JSON Web Tokens (JWT), bcryptjs
* **AI Integration:** Google GenAI SDK (`@google/genai` with `gemini-3.5-flash`)
* **Deployment:** Vercel (frontend), Render (backend), MongoDB Atlas (cloud database)

### Architecture Overview

```text
Santas-Kitchen/
├── client/                    # React + Vite frontend (Vercel)
│   ├── src/
│   │   ├── components/        # Navbar, recipe cards, envelope, loading state
│   │   ├── pages/             # Landing, Pantry, Kitchen, Saved, Login, Register
│   │   ├── config.js          # Centralized API_URL (reads VITE_API_URL)
│   │   └── App.jsx            # Client-side routes (React Router DOM)
│   └── vercel.json            # SPA rewrite rule for React Router
├── docs/                      # Screenshots and demo for this README
└── server/                    # Node.js + Express backend (Render)
    ├── src/
    │   ├── models/            # Mongoose schemas (User, Recipe)
    │   ├── controllers/       # registerUser, loginUser, getMe, recipe handlers
    │   ├── routes/            # /api/auth, /api/recipes, /api/ai/suggest
    │   ├── services/          # aiService.js (Gemini integration)
    │   └── app.js             # Express middleware, Helmet, CORS
    └── server.js              # Server entry point & MongoDB Atlas connection
```

* The React frontend communicates with the Express REST API using `VITE_API_URL` (falling back to `http://localhost:5000` locally).
* Authentication returns a signed JWT stored in `localStorage` to scope saved recipes to the logged-in user.
* `/api/ai/suggest` forwards pantry ingredients and preferences to `aiService.js`, which queries `gemini-3.5-flash` and returns the generated recipe.

---

## 3. Installation & Execution Instructions

### Prerequisites

* Node.js (v18+ recommended) and npm
* MongoDB (local instance or a free MongoDB Atlas cluster)
* Google Gemini API Key

### Step 1: Clone the Repository

```bash
git clone https://github.com/Samyuktha-Pasumarthi/Santas-Kitchen.git
cd Santas-Kitchen
```

### Step 2: Configure & Run the Backend (`server/`)

```bash
cd server
npm install
```

Create a `server/.env` file with the following environment variables:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_or_local_connection_string
JWT_SECRET=your_jwt_secret_key
GEMINI_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
node server.js
```

The API will run at `http://localhost:5000` and log a successful MongoDB connection.

### Step 3: Configure & Run the Frontend (`client/`)

Open a second terminal window:

```bash
cd client
npm install
```

(Optional) Create a `client/.env` file to point to a custom backend URL (otherwise it automatically defaults to `http://localhost:5000` via `client/src/config.js`):

```env
VITE_API_URL=http://localhost:5000
```

Start the Vite development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

### Step 4: Production Deployment Configuration

**MongoDB Atlas**

* Whitelist `0.0.0.0/0` under **Network Access** so Render can connect.
* Append `/santas-kitchen` before `?retryWrites=true` in the `mongodb+srv://...` connection string.

**Render (Backend)**

* **Root Directory:** `server`
* **Build Command:** `npm install`
* **Start Command:** `node server.js`
* **Environment Variables:** `MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY` (do not hardcode `PORT`)
* **CORS:** Add the live Vercel frontend URL to the `origin` array in `server/src/app.js`.

**Vercel (Frontend)**

* **Root Directory:** `client`
* **Framework Preset:** Vite
* **Environment Variable:** `VITE_API_URL=https://santas-kitchen-api.onrender.com` (no trailing slash)
* **SPA Routing:** `client/vercel.json` rewrites all routes to `/index.html` so refreshing sub-pages never returns a 404.

---

## 4. Screenshots & Demonstration



| Screen / Flow | Description | Preview |
| --- | --- | --- |
| Landing & Navbar | Vintage burgundy harlequin theme, custom logo, notched bookmark Saved Recipes button, Santa-hat login icon | ![Landing Page](docs/screenshots/landing.png) |
| Pantry & Preferences | Ingredient input and kitchen preference selection | ![Pantry](docs/screenshots/pantry.png) |
| Simmering Loader | Animated candy-cane loading screen while Gemini generates the recipe | ![Loading](docs/screenshots/loading.png) |
| Maroon Envelope Reveal | Interactive recipe card unwrapped inside the maroon envelope | ![Envelope Reveal](docs/screenshots/envelope.png) |
| Saved Recipes Grid | Side-by-side black recipe cards with candy-cane striped borders | ![Saved Recipes](docs/screenshots/saved.png) |

**Short Demo Video / GIF:** [Watch the Santa's Kitchen Demo](docs/demo.gif)

---

## 5. Testing & Known Limitations

### Testing Performed

* **Authentication & Session Tests:** Manually tested user registration, login, password hashing with `bcryptjs`, JWT storage in `localStorage`, and dynamic Navbar username updates across route transitions.
* **AI Recipe Generation Tests:** Tested `/api/ai/suggest` with varied pantry ingredient combinations and kitchen preferences using `gemini-3.5-flash` to verify structured recipe output and error handling.
* **Database & Saved Recipes Tests:** Verified saving generated recipes to MongoDB Atlas, retrieving them on the Saved Recipes page, and opening any card directly inside the maroon envelope view via React Router state (`location.state.recipe`).
* **Deployment & Cross-Origin Checks:** Tested the live Vercel → Render → MongoDB Atlas pipeline end-to-end, verified environment variable injection (`MONGO_URI`), resolved bad auth credential formatting, added `vercel.json` SPA rewrites, and fixed Linux case-sensitive CSS imports (`Pantry.css`).
* **Responsive UI Checks:** Checked Navbar spacing, equal-height rounded buttons, candy-cane card borders, and typography scaling across desktop and mobile viewports.

### Known Limitations

* **Render Free-Tier Cold Starts:** The backend is hosted on Render's free tier, which spins down after periods of inactivity. The first request after an idle period can take 50+ seconds to wake up.
* **No Automated Test Suite:** Verification was conducted manually end-to-end rather than through automated unit or integration tests (e.g., Jest, Vitest, or Cypress).
* **Route State Refresh:** Opening a saved recipe passes the recipe object via React Router's `location.state.recipe`; a hard browser refresh on that view clears the transient state unless fetched by ID from the backend.
* **External API Dependency:** Recipe generation depends on Google Gemini API availability, key validity, and rate limits.
* **Case-Sensitive File Paths:** Development was done on Windows while Vercel builds on Linux; any future asset or CSS import mismatches in casing will cause production build failures unless matched exactly.

---

## 6. Code0 Usage Experience

Code0 was used throughout development (previously logged in `code0-LOG.md`) to accelerate scaffolding, UI iteration, debugging, and cloud deployment across the following specific activities:

1. **Backend Scaffolding & Authentication:** Setting up the Express server structure, Helmet/CORS security middleware, Mongoose `User` and `Recipe` schemas, and JWT authentication controllers (`registerUser`, `loginUser`, `getMe`).
2. **Gemini AI Service Integration:** Building `aiService.js` and the `/api/ai/suggest` endpoint using `@google/genai` (`gemini-3.5-flash`) to turn pantry ingredients and user preferences into formatted recipes.
3. **Vintage Festive UI & Styling:** Iteratively refining the burgundy harlequin/polka aesthetic, candy-cane striped recipe cards, notched bookmark Saved Recipes button, Santa-hat login icon, equal-height black rounded buttons, and custom font pairings (Instrument Serif, Poppins, Courier Prime).
4. **Client-Side Routing & State Handling:** Connecting the Saved Recipes card grid to the maroon envelope kitchen view via React Router `location.state.recipe`, and keeping the Navbar username synced dynamically with `localStorage` and `useLocation`.
5. **Cloud Migration & Deployment Debugging:** Migrating from local MongoDB (`localhost:27017`) to MongoDB Atlas, configuring Render environment variables (`MONGO_URI`, `JWT_SECRET`, `GEMINI_API_KEY`), adding `client/vercel.json` and `client/src/config.js` (`VITE_API_URL`) for Vercel deployment, and fixing CORS and Linux case-sensitivity build errors.
