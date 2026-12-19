import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Pantry.css";

const PANTRY_CATEGORIES = [
  {
    id: "grains-dals",
    title: "GRAINS & DALS",
    items: [
      "Atta",
      "Basmati Rice",
      "Sona Masoori",
      "Besan",
      "Sooji / Rava",
      "Poha",
      "Toor Dal",
      "Moong Dal",
      "Chana Dal",
      "Masoor Dal",
      "Urad Dal",
      "Rajma",
    ],
  },
  {
    id: "fresh-dairy",
    title: "FRESH & DAIRY",
    items: [
      "Milk",
      "Curd (Dahi)",
      "Paneer",
      "Ghee",
      "Butter",
      "Eggs",
      "Fresh Cream",
      "Cheese",
    ],
  },
  {
    id: "spices-oils",
    title: "SPICES & OILS",
    items: [
      "Turmeric",
      "Cumin Seeds",
      "Coriander Powder",
      "Red Chilli Powder",
      "Garam Masala",
      "Mustard Seeds",
      "Hing",
      "Salt",
      "Cooking Oil",
      "Tamarind",
      "Jaggery",
      "Kasuri Methi",
    ],
  },
  {
    id: "produce-aromatics",
    title: "PRODUCE & AROMATICS",
    items: [
      "Onions",
      "Tomatoes",
      "Potatoes",
      "Ginger",
      "Garlic",
      "Green Chillies",
      "Coriander Leaves",
      "Curry Leaves",
      "Lemons",
      "Spinach",
    ],
  },
];

export default function Pantry() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(() => {
    try {
      const saved = localStorage.getItem("santasKitchenPantry");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [customInput, setCustomInput] = useState("");

  useEffect(() => {
    localStorage.setItem("santasKitchenPantry", JSON.stringify(selected));
  }, [selected]);

  const toggleItem = (item) => {
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
  };

  const handleAddCustom = (e) => {
    e.preventDefault();
    const cleaned = customInput.trim();
    if (!cleaned) return;
    if (!selected.some((i) => i.toLowerCase() === cleaned.toLowerCase())) {
      setSelected((prev) => [...prev, cleaned]);
    }
    setCustomInput("");
  };

  const handleRemove = (item) => {
    setSelected((prev) => prev.filter((i) => i !== item));
  };

  return (
    <main className="pantry-page" style={{ paddingTop: "140px" }}>
      <section className="pantry-card">
        <div className="pantry-candy-bar" aria-hidden="true" />

        <div className="pantry-inner">
          {/* Header */}
          <header className="pantry-header">
            <div>
              <h1 className="pantry-title">What’s in your pantry?</h1>
              <p className="pantry-subtitle">
                Add only the everyday kitchen staples that are always present at
                home.
              </p>
            </div>
            <div className="pantry-count-badge">
              LIVE COUNT: {selected.length}{" "}
              {selected.length === 1 ? "ITEM" : "ITEMS"}
            </div>
          </header>

          {/* 4 Category Cards */}
          <div className="pantry-grid">
            {PANTRY_CATEGORIES.map((category) => (
              <div key={category.id} className="pantry-category-card">
                <h2 className="pantry-category-title">{category.title}</h2>
                <div className="pantry-chips">
                  {category.items.map((item) => {
                    const isSelected = selected.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleItem(item)}
                        className={`pantry-chip ${
                          isSelected ? "pantry-chip--active" : ""
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Custom Ingredient Input */}
          <form className="pantry-input-row" onSubmit={handleAddCustom}>
            <input
              type="text"
              className="pantry-input"
              placeholder="Type a kitchen staple (e.g. cardamom, ajwain, coconut) and press Enter..."
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
            />
            <button type="submit" className="pantry-add-btn">
              Add to Basket
            </button>
          </form>

          {/* Selected Ingredients Board */}
          <div className="selected-board">
            <p className="selected-board-label">✦ SELECTED INGREDIENTS BOARD</p>
            {selected.length === 0 ? (
              <p className="selected-board-empty">
                Your pantry basket is currently empty. Tap everyday staples
                above or type your ingredients!
              </p>
            ) : (
              <div className="selected-board-chips">
                {selected.map((item) => (
                  <span key={item} className="selected-chip">
                    {item}
                    <button
                      type="button"
                      className="selected-chip-remove"
                      onClick={() => handleRemove(item)}
                      aria-label={`Remove ${item}`}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* CTA Button */}
          <div className="pantry-cta-wrap">
            <button
              type="button"
              className="pantry-kitchen-btn"
              onClick={() => navigate("/kitchen")}
            >
              Head to the Kitchen
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}