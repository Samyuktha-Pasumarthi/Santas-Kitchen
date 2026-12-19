import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom"; // <-- add useLocation
import "./Kitchen.css";
import { API_URL } from "../config";

const DIETARY_OPTIONS = [
  "Vegetarian",
  "Vegan",
  "No Egg",
  "Jain",
  "Gluten Free",
  "High Protein",
];

const CUISINE_OPTIONS = [
  "Any cuisine",
  "North Indian",
  "South Indian",
  "Italian",
  "Chinese",
  "Mexican",
];

const TIME_OPTIONS = [
  "Any time",
  "Under 15 min",
  "Under 20 min",
  "Under 30 min",
  "Under 60 min",
];

const CUTE_PHRASES = [
  "Tying Santa's apron and peeking into your pantry...",
  "Consulting Mrs. Claus's secret recipe notebook...",
  "Simmering something warm and delicious...",
  "Sprinkling a pinch of festive spice magic...",
  "Sealing your recipe inside a North Pole envelope...",
];

export default function Kitchen() {
  const navigate = useNavigate();

  const location = useLocation();
  const openedSavedRecipe = location.state?.recipe || null;

  // Flow state: open straight to "result" if coming from Saved Recipes
  const [view, setView] = useState(openedSavedRecipe ? "result" : "setup");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [recipe, setRecipe] = useState(openedSavedRecipe);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(Boolean(openedSavedRecipe));

  // Preferences state
  const [dietary, setDietary] = useState([]);
  const [cuisine, setCuisine] = useState("Any cuisine");
  const [cookingTime, setCookingTime] = useState("Under 30 min");
  const [extraText, setExtraText] = useState("");



  const pantry = (() => {
    try {
      return JSON.parse(localStorage.getItem("santasKitchenPantry") || "[]");
    } catch {
      return [];
    }
  })();

  useEffect(() => {
    if (view !== "loading") return;

    const phraseTimer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % CUTE_PHRASES.length);
    }, 2400);

    const progressTimer = setInterval(() => {
      setProgress((prev) => (prev >= 94 ? prev : prev + 2));
    }, 150);

    return () => {
      clearInterval(phraseTimer);
      clearInterval(progressTimer);
    };
  }, [view]);

  const toggleDietary = (opt) => {
    setDietary((prev) =>
      prev.includes(opt) ? prev.filter((item) => item !== opt) : [...prev, opt]
    );
  };

  const handleStartCooking = async () => {
    setError("");
    const extraIngredients = extraText
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    if (pantry.length === 0 && extraIngredients.length === 0) {
      setError("Add at least one extra ingredient below or pick staples in your Pantry first.");
      return;
    }

    setView("loading");
    setProgress(8);
    setSaved(false);

    try {
      const res = await fetch("http://localhost:5000/api/ai/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ingredients: pantry,
          extraIngredients,
          dietary,
          cuisine,
          cookingTime,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.message || "Could not whip up a recipe right now.");
      }

      const data = await res.json();
      setProgress(100);
      setRecipe(data);
      setTimeout(() => setView("result"), 450);
    } catch (err) {
      setError(err.message);
      setView("setup");
    }
  };

  const handleSaveRecipe = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to save recipes to your collection!");
      navigate("/login");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/api/recipes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(recipe),
      });

      if (res.ok) {
        setSaved(true);
      } else {
        const data = await res.json();
        alert(data.message || "Could not save recipe.");
      }
    } catch {
      alert("Error connecting to server.");
    }
  };

  return (
    <main className="kitchen-page">
      {/* 1. SETUP CARD */}
      {view === "setup" && (
        <section className="kitchen-beige-card">
          <div className="kitchen-candy-top" aria-hidden="true" />
          <div className="kitchen-card-body">
            <h1 className="kitchen-heading">What kind of food are you craving?</h1>
            <p className="kitchen-subheading">
              Using <strong>{pantry.length}</strong> pantry staples from your shelf.
            </p>

            {error && <p className="kitchen-error">{error}</p>}

            {/* Dietary preferences */}
            <div className="kitchen-group">
              <p className="kitchen-group-label">Dietary preferences — select all that apply</p>
              <div className="kitchen-pill-row">
                {DIETARY_OPTIONS.map((opt) => {
                  const active = dietary.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleDietary(opt)}
                      className={`diet-pill ${active ? "diet-pill--active" : ""}`}
                    >
                      {active ? `✓ ${opt}` : opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="kitchen-divider" />

            {/* Cuisine */}
            <div className="kitchen-group">
              <h2 className="kitchen-group-title">Cuisine</h2>
              <div className="kitchen-radio-list">
                {CUISINE_OPTIONS.map((opt) => (
                  <label key={opt} className="kitchen-radio-item">
                    <input
                      type="radio"
                      name="cuisine"
                      value={opt}
                      checked={cuisine === opt}
                      onChange={() => setCuisine(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="kitchen-divider" />

            {/* Cooking time */}
            <div className="kitchen-group">
              <h2 className="kitchen-group-title">Cooking time</h2>
              <div className="kitchen-radio-list">
                {TIME_OPTIONS.map((opt) => (
                  <label key={opt} className="kitchen-radio-item">
                    <input
                      type="radio"
                      name="cookingTime"
                      value={opt}
                      checked={cookingTime === opt}
                      onChange={() => setCookingTime(opt)}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>

            <div className="kitchen-divider" />

            {/* Extra Ingredients */}
            <div className="kitchen-group">
              <h2 className="kitchen-group-title">Extra ingredients on hand</h2>
              <p className="kitchen-group-label">
                Add anything else you have today (separate with commas)
              </p>
              <textarea
                className="kitchen-textarea"
                rows={3}
                placeholder="e.g. mushrooms, bell pepper, leftover rice, paneer..."
                value={extraText}
                onChange={(e) => setExtraText(e.target.value)}
              />
            </div>

            <div className="kitchen-cta-wrap">
              <button
                type="button"
                className="start-cooking-btn"
                onClick={handleStartCooking}
              >
                Start Cooking
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 2. CANDY-CANE LOADING CARD */}
      {view === "loading" && (
        <section className="kitchen-beige-card loading-card">
          <div className="kitchen-candy-top" aria-hidden="true" />
          <div className="loading-body">
            <h1 className="loading-title">Santa’s Kitchen is Cooking...</h1>
            <p className="loading-phrase">{CUTE_PHRASES[phraseIndex]}</p>

            <div className="candy-progress-track">
              <div
                className="candy-progress-fill"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="loading-pct">{progress}%</span>
          </div>
        </section>
      )}

      {/* 3. RECIPE CARD COMING OUT OF MAROON ENVELOPE */}
      {view === "result" && recipe && (
        <section className="envelope-stage">
          <div className="maroon-envelope">
            {/* Back flap behind card */}
            <div className="envelope-back-flap" aria-hidden="true" />

            {/* Scrollable white postage-stamp recipe card */}
            <article className="recipe-stamp-card">
              <div className="recipe-stamp-inner">
                <p className="recipe-time-line">
                  {recipe.prepTime} • {recipe.servings}
                </p>
                <h1 className="recipe-stamp-title">{recipe.title}</h1>
                <div className="recipe-pill-banner">{cuisine}</div>
                <p className="recipe-stamp-desc">{recipe.description}</p>

                <div className="recipe-section">
                  <h3>Ingredients</h3>
                  <ul>
                    {recipe.ingredients?.map((item, i) => (
                      <li key={i}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div className="recipe-section">
                  <h3>Instructions</h3>
                  <ol>
                    {recipe.instructions?.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </article>

            {/* Front maroon envelope pocket */}
            <div className="envelope-front-pocket">
              <button
                type="button"
                className="save-envelope-btn"
                onClick={handleSaveRecipe}
                disabled={saved}
              >
                <svg
                  className="save-bookmark-icon"
                  viewBox="0 0 24 24"
                  fill={saved ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
                </svg>
                {saved ? "Saved!" : "Save Recipe"}
              </button>
            </div>
          </div>

          <button
            type="button"
            className="cook-again-btn"
            onClick={() => setView("setup")}
          >
            ← Cook Something Else
          </button>
        </section>
      )}
    </main>
  );
}