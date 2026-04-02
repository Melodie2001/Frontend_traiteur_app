import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  let isLogged = false;
  let isTraiteur = false;

  if (token) {
    try {
      const decoded = jwtDecode(token);
      const roles = decoded.roles || [];

      isLogged = true;
      isTraiteur = roles.includes("ROLE_TRAITEUR");
    } catch (e) {
      console.error("Token invalide");
    }
  }

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  return (
    <div className="app-navbar">
      <div className="app-brand" onClick={() => navigate("/")}>
        <span className="app-brand-crown">👑</span>
        TraiteurConnect
      </div>

      <div className="app-navbar-actions">
        <button
          className="app-btn app-btn-light"
          onClick={() => navigate("/")}
        >
          Accueil
        </button>

        {!isLogged && (
          <>
            <button
              className="app-btn app-btn-light"
              onClick={() => navigate("/login")}
            >
              Se connecter
            </button>

            <button
              className="app-btn app-btn-primary"
              onClick={() => navigate("/register")}
            >
              S'inscrire
            </button>
          </>
        )}

        {isLogged && !isTraiteur && (
          <>
            <button
              className="app-btn app-btn-light"
              onClick={() => navigate("/menus")}
            >
              Menus
            </button>

            <button
              className="app-btn app-btn-light"
              onClick={() => navigate("/my-quotes")}
            >
              Mes devis
            </button>

            <button
              className="app-btn app-btn-primary"
              onClick={handleLogout}
            >
              Déconnexion
            </button>
          </>
        )}

        {isLogged && isTraiteur && (
          <>
            <button
              className="app-btn app-btn-light"
              onClick={() => navigate("/dashboard-traiteur")}
            >
              Mon espace
            </button>

            <button
              className="app-btn app-btn-primary"
              onClick={handleLogout}
            >
              Déconnexion
            </button>
          </>
        )}

        <button
          className="app-btn app-btn-light"
          onClick={() => document.body.classList.toggle("dark")}
        >
          🌙
        </button>
      </div>
    </div>
  );
}