import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../services/api"; // ✅ IMPORTANT

export default function Menus() {
  const navigate = useNavigate();
  const [menus, setMenus] = useState([]);
  const [loading, setLoading] = useState(true);

  // =========================
  // 🔥 FETCH TOUS LES MENUS
  // =========================
  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await api.get("/public/menus"); // ✅ CHANGEMENT ICI
        setMenus(res.data);
      } catch (error) {
        console.error("Erreur menus :", error);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  return (
    <>
      <Navbar />

      <div className="page-shell">

        <div className="page-hero">
          <h1>Menus disponibles</h1> {/* ✅ MODIF TEXTE */}
          <p>Découvrez tous les menus proposés par nos traiteurs</p>
        </div>

        {loading ? (
          <p style={{ textAlign: "center" }}>Chargement...</p>
        ) : (
          <div className="app-grid cards-3">

            {menus.length > 0 ? (
              menus.map((m) => (
                <div className="app-card" key={m.id}>

                  <h3>{m.title}</h3>

                  <p className="menu-price">
                    {m.pricePerPerson}€ / personne
                  </p>

                  <p>
                    👥 {m.minPersons} - {m.maxPersons || "-"} pers
                  </p>

                  {/* 🔥 AJOUT TRAITEUR */}
                  <p style={{ fontSize: "14px", opacity: 0.7 }}>
                    👨‍🍳 {m.traiteur?.email}
                  </p>

                  <div className="app-actions">
                    <button
                      className="app-btn app-btn-primary"
                      onClick={() =>
                        navigate("/create-quote", { state: { menu: m } })
                      }
                    >
                      Demander devis
                    </button>
                  </div>

                </div>
              ))
            ) : (
              <p>Aucun menu trouvé</p>
            )}

          </div>
        )}

      </div>
    </>
  );
}