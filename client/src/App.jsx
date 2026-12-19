import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Landing from "./pages/Landing.jsx";
import Pantry from "./pages/Pantry.jsx";
import Kitchen from "./pages/Kitchen.jsx";
import SavedRecipes from "./pages/SavedRecipes.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/pantry" element={<Pantry />} />
        <Route path="/kitchen" element={<Kitchen />} />
        <Route path="/saved" element={<SavedRecipes />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;