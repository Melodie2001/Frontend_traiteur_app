import { BrowserRouter, Routes, Route } from "react-router-dom";

// ✅ CSS
import "./styles/global.css";
import "./styles/home.css";
import "./styles/dashboard.css";

// PAGES
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register"; // ✅ AJOUT
import Menus from "./pages/Menus";
import CreateQuote from "./pages/CreateQuote";
import MyQuotes from "./pages/MyQuotes";
import DashboardTraiteur from "./pages/DashboardTraiteur";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* HOME */}
        <Route path="/" element={<Home />} />

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* ✅ AJOUT */}

        {/* CLIENT */}
        <Route path="/menus" element={<Menus />} />
        <Route path="/create-quote" element={<CreateQuote />} />
        <Route path="/my-quotes" element={<MyQuotes />} />

        {/* TRAITEUR */}
        <Route path="/dashboard-traiteur" element={<DashboardTraiteur />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;