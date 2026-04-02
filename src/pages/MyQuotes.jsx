import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function MyQuotes() {
  const navigate = useNavigate();

  const [quotes, setQuotes] = useState([]);
  const [lastStatuses, setLastStatuses] = useState([]);
  const [showNotif, setShowNotif] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const fetchQuotes = async () => {
    try {
      const res = await api.get("/client/quote-requests");

      const newStatuses = res.data.map((q) => q.status);

      if (
        lastStatuses.length > 0 &&
        JSON.stringify(newStatuses) !== JSON.stringify(lastStatuses)
      ) {
        setShowNotif(true);
        setTimeout(() => setShowNotif(false), 4000);
      }

      setLastStatuses(newStatuses);
      setQuotes(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchQuotes();

    const interval = setInterval(fetchQuotes, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-shell">

      {/* BARRE */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        marginBottom: "20px"
      }}>
        <button
          className="app-btn app-btn-light"
          onClick={() => navigate("/")}
        >
          🏠 Accueil
        </button>

        <button
          className="app-btn app-btn-primary"
          onClick={handleLogout}
        >
          Déconnexion
        </button>
      </div>

      {/* NOTIF */}
      {showNotif && (
        <div className="notif-toast">
          🔔 Mise à jour de votre devis !
        </div>
      )}

      <div className="page-hero">
        <h1>Mes devis</h1>
        <p>Suivez vos demandes</p>
      </div>

      <div className="quote-list-grid">

        {quotes.length > 0 ? (
          quotes.map((q) => (
            <div className="app-card" key={q.id}>

              {/* HEADER */}
              <div className="quote-row-top">
                <h3>{q.menu?.title || "Menu inconnu"}</h3>

                <span
                  className={`status-badge ${
                    q.status === "accepted"
                      ? "status-accepted"
                      : q.status === "refused"
                      ? "status-rejected"
                      : "status-pending"
                  }`}
                >
                  {q.status}
                </span>
              </div>

              {/* INFOS */}
              <p>👥 {q.number_of_persons} personnes</p>
              <p>💰 {q.total_price}€</p>

              {/* DATE FORMATÉE */}
              <p>
                📅 {q.created_at
                  ? new Date(q.created_at).toLocaleDateString()
                  : "Date inconnue"}
              </p>

              {/* STATUT TEXTE */}
              <p>
                📌 Statut :
                <strong> {q.status}</strong>
              </p>

            </div>
          ))
        ) : (
          <p style={{ textAlign: "center" }}>Aucun devis trouvé</p>
        )}

      </div>

    </div>
  );
}