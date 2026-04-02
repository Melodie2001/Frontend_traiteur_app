import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
    role: "CLIENT",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ======================
  // HANDLE CHANGE
  // ======================
  const handleChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // ======================
  // REGISTER
  // ======================
  const handleRegister = async () => {
    setLoading(true);
    setError("");

    try {
      await api.post("/auth/register", {
        email: form.email,
        password: form.password,
        role: form.role,
      });

      alert("Compte créé avec succès ✅");
      navigate("/login");

    }catch (err) {
  console.log(err.response?.data);

  if (err.response?.data?.includes("Duplicate")) {
    setError("Email déjà utilisé ❌");
  } else {
    setError("Erreur inscription");
  }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-layout">

      <div className="auth-card">

        <h1>Inscription</h1>
        <p>Créez votre compte</p>

        {/* EMAIL */}
        <div className="app-field">
          <label>Email</label>
          <input
            className="app-input"
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
          />
        </div>

        {/* PASSWORD */}
        <div className="app-field">
          <label>Mot de passe</label>
          <input
            type="password"
            className="app-input"
            value={form.password}
            onChange={(e) => handleChange("password", e.target.value)}
          />
        </div>

        {/* ROLE */}
        <div className="app-field">
          <label>Type de compte</label>
          <select
            className="app-input"
            value={form.role}
            onChange={(e) => handleChange("role", e.target.value)}
          >
            <option value="CLIENT">Client</option>
            <option value="TRAITEUR">Traiteur</option>
          </select>
        </div>

        {/* ERROR */}
        {error && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {error}
          </p>
        )}

        {/* ACTION */}
        <div className="app-actions">
          <button
            className="app-btn app-btn-primary"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? "Chargement..." : "S’inscrire"}
          </button>
        </div>

        {/* LOGIN */}
        <p
          style={{ cursor: "pointer", marginTop: "10px" }}
          onClick={() => navigate("/login")}
        >
          Déjà un compte ? Se connecter
        </p>

      </div>

    </div>
  );
}