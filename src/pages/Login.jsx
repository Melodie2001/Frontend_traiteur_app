import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../services/api";
import { jwtDecode } from "jwt-decode";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await login(email, password);

      console.log("LOGIN RESPONSE:", res);

      // 🔥 vérifier token
      if (!res.token) {
        throw new Error("Token manquant");
      }

      // 🔥 sauvegarder token
      localStorage.setItem("token", res.token);

      // 🔥 décoder
      const decoded = jwtDecode(res.token);

      const roles = decoded.roles || [];

      // 🔥 redirection
      if (roles.includes("ROLE_TRAITEUR")) {
        navigate("/dashboard-traiteur");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error("LOGIN ERROR:", err.response?.data || err);
      alert("Email ou mot de passe incorrect ❌");
    }
  };

  return (
    <div className="auth-layout">
      <div className="auth-card">

        <h1>Connexion</h1>
        <p>Accédez à votre espace</p>

        <div className="form-grid">

          <div className="app-field">
            <label>Email</label>
            <input
              className="app-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ex: client@test.com"
            />
          </div>

          <div className="app-field">
            <label>Mot de passe</label>
            <input
              type="password"
              className="app-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
            />
          </div>

        </div>

        <div className="app-actions">
          <button
            className="app-btn app-btn-primary"
            onClick={handleLogin}
          >
            Se connecter
          </button>
        </div>

      </div>
    </div>
  );
}