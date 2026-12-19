import React from "react";
import { Link } from "react-router-dom";
function Landing() {
  return (
    <>
      
      <main className="plaid-bg landing-container">
        <h1 className="landing-title">Santa&apos;s Kitchen</h1>
        <p className="landing-tagline">Add a Little Magic to Every Meal</p>

        <div className="landing-actions">
          <Link to="/pantry" className="btn-green">
            My Pantry
          </Link>
          <Link to="/kitchen" className="btn-green">
            Get Cooking
          </Link>
        </div>
      </main>
    </>
  );
}

export default Landing;