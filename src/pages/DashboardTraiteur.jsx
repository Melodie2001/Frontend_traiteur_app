import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; 
import api from "../services/api";
import {
  getTraiteurMenus,
  createMenu,
  deleteMenu,
} from "../services/api";

export default function DashboardTraiteur() {
  const navigate = useNavigate(); 

  const [showForm, setShowForm] = useState(false);
  const [menus, setMenus] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [lastCount, setLastCount] = useState(0);
  const [showNotif, setShowNotif] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    pricePerPerson: "",
    minPersons: "",
    maxPersons: "",
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const fetchMenus = async () => {
    try {
      const data = await getTraiteurMenus();
      setMenus(data);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchQuotes = async () => {
    try {
      const res = await api.get("/traiteur/quote-requests");

      if (res.data.length > lastCount && lastCount !== 0) {
        setShowNotif(true);
        setTimeout(() => setShowNotif(false), 4000);
      }

      setLastCount(res.data.length);
      setQuotes(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchMenus();
    fetchQuotes();

    const interval = setInterval(fetchQuotes, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleCreate = async () => {
    try {
      await createMenu({
        title: form.title,
        description: form.description,
        pricePerPerson: Number(form.pricePerPerson),
        minPersons: Number(form.minPersons),
        maxPersons: form.maxPersons ? Number(form.maxPersons) : null,
      });

      setShowForm(false);

      setForm({
        title: "",
        description: "",
        pricePerPerson: "",
        minPersons: "",
        maxPersons: "",
      });

      fetchMenus();
    } catch (err) {
      alert("Erreur création menu");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Supprimer ce menu ?")) return;

    try {
      await deleteMenu(id);
      fetchMenus();
    } catch (err) {
      alert("Erreur suppression");
    }
  };

  const handleResponse = async (id, status) => {
    try {
      await api.post(`/traiteur/quote-requests/${id}/respond`, {
        status: status,
      });

      fetchQuotes();
    } catch (err) {
      alert("Erreur réponse devis");
    }
  };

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
          🔔 Nouveau devis reçu !
        </div>
      )}

      <div className="page-hero">
        <h1>Mon espace traiteur</h1>
        <p>Gérez vos menus et vos demandes</p>
      </div>

      {/* STATS */}
      <div className="dashboard-grid">
        <div className="app-card">
          <h3>Menus</h3>
          <p className="dashboard-stat">{menus.length}</p>
        </div>

        <div className="app-card notif-card">
          <h3>Demandes reçues</h3>
          <div className="notif-wrapper">
            <p className="dashboard-stat">{quotes.length}</p>
            {quotes.length > 0 && <span className="notif-badge"></span>}
          </div>
        </div>
      </div>

      {/* MENUS */}
      <h2 style={{ marginTop: "40px" }}>Mes menus</h2>

      <div className="app-grid cards-3">
        {menus.map((m) => (
          <div className="app-card" key={m.id}>
            <h3>{m.title}</h3>
            <p className="menu-price">
              {m.pricePerPerson}€ / personne
            </p>

            <p>
              👥 {m.minPersons} - {m.maxPersons || "-"} pers
            </p>

            <div className="app-actions">
              <button
                className="app-btn app-btn-light"
                onClick={() => handleDelete(m.id)}
              >
                ❌ Supprimer
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* DEVIS */}
      <h2 style={{ marginTop: "50px" }}>Devis reçus</h2>

      <div className="quote-list-grid">
        {quotes.map((q) => (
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
            <p>👤 {q.client?.email || "Client inconnu"}</p>
            <p>👥 {q.number_of_persons} personnes</p>
            <p>💰 {q.total_price}€</p>

            {/* ACTIONS */}
            {q.status === "pending" && (
              <div className="app-actions">

                <button
                  className="app-btn app-btn-primary"
                  onClick={() => handleResponse(q.id, "accepted")}
                >
                  ✔ Accepter
                </button>

                <button
                  className="app-btn app-btn-light"
                  onClick={() => handleResponse(q.id, "refused")}
                >
                  ❌ Refuser
                </button>

              </div>
            )}

          </div>
        ))}
      </div>

      {/* ACTION */}
      <div className="app-actions">
        <button
          className="app-btn app-btn-primary"
          onClick={() => setShowForm(true)}
        >
          ➕ Créer un menu
        </button>
      </div>

      {/* FORM */}
      {showForm && (
        <div className="form-card app-card">
          <h3>Créer un menu</h3>

          <div className="form-grid two-cols">

            <div className="app-field">
              <label>Titre</label>
              <input
                className="app-input"
                value={form.title}
                onChange={(e) =>
                  setForm({ ...form, title: e.target.value })
                }
              />
            </div>

            <div className="app-field">
              <label>Prix</label>
              <input
                className="app-input"
                type="number"
                value={form.pricePerPerson}
                onChange={(e) =>
                  setForm({
                    ...form,
                    pricePerPerson: e.target.value,
                  })
                }
              />
            </div>

          </div>

          <div className="app-actions">
            <button
              className="app-btn app-btn-primary"
              onClick={handleCreate}
            >
              Enregistrer
            </button>
          </div>
        </div>
      )}

    </div>
  );
}