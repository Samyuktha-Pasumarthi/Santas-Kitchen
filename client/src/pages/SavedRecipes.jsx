import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./SavedRecipes.css";
import { API_URL } from "../config";

export default function SavedRecipes() {
  const navigate = useNavigate();
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    const fetchRecipes = async () => {
      try {
        const res = await fetch("http://localhost:5000/api/recipes", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Could not load your saved recipes.");
        const data = await res.json();
        setRecipes(Array.isArray(data) ? data : data.recipes || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [token]);

  const handleOpenInEnvelope = (recipe) => {
    navigate("/kitchen", { state: { recipe } });
  };

  const handleDelete = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm("Remove this recipe from your cookbook?")) return;

    try {
      const res = await fetch(`http://localhost:5000/api/recipes/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        setRecipes((prev) => prev.filter((r) => r._id !== id));
      } else {
        alert("Could not delete recipe.");
      }
    } catch {
      alert("Error connecting to server.");
    }
  };

  return (
    <main className="saved-page">
      <div className="saved-header-card">
        <div className="saved-candy-top" aria-hidden="true" />
        <div className="saved-header-body">
          <h1 className="saved-title">Saved Recipe Book</h1>
          <p className="saved-subtitle">
            Tap any recipe card to open it in Santa’s envelope.
          </p>
        </div>
      </div>

      {!token && !loading && (
        <section className="saved-empty-card">
          <p className="saved-empty-text">
            Please log in to view your saved recipes.
          </p>
          <button
            type="button"
            className="saved-action-btn"
            onClick={() => navigate("/login")}
          >
            Go to Login
          </button>
        </section>
      )}

      {token && loading && (
        <section className="saved-empty-card">
          <p className="saved-empty-text">Opening your recipe book...</p>
        </section>
      )}

      {token && !loading && error && (
        <section className="saved-empty-card">
          <p className="saved-error-text">{error}</p>
        </section>
      )}

      {token && !loading && !error && recipes.length === 0 && (
        <section className="saved-empty-card">
          <p className="saved-empty-text">
            No saved recipes yet. Whip one up in the kitchen and hit{" "}
            <strong>Save Recipe</strong>!
          </p>
          <button
            type="button"
            className="saved-action-btn"
            onClick={() => navigate("/kitchen")}
          >
            Head to Kitchen →
          </button>
        </section>
      )}

      {token && !loading && recipes.length > 0 && (
        <section className="saved-grid">
          {recipes.map((recipe) => (
            <article
              key={recipe._id}
              className="saved-black-card"
              onClick={() => handleOpenInEnvelope(recipe)}
            >
              <div className="saved-card-inner">
                <p className="saved-meta">
                  {recipe.prepTime || "30 mins"} •{" "}
                  {recipe.servings || "2-3 servings"}
                </p>
                <h2 className="saved-card-title">{recipe.title}</h2>
                <p className="saved-card-desc">{recipe.description}</p>

                <div className="saved-card-footer">
                  <span className="saved-read-link">Open Envelope →</span>
                  <button
                    type="button"
                    className="saved-delete-btn"
                    onClick={(e) => handleDelete(recipe._id, e)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      )}
    </main>
  );
}