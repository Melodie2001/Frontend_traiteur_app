import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import api from "../services/api";

const categories = [
  { id: 1, icon: "🍲", label: "Traditionnel" },
  { id: 2, icon: "🍢", label: "Barbecue" },
  { id: 3, icon: "🍔", label: "Street food" },
  { id: 4, icon: "🥩", label: "Halal" },
  { id: 5, icon: "🥗", label: "Végétarien" },
  { id: 6, icon: "🍣", label: "Asiatique" },
  { id: 7, icon: "🍕", label: "Italien" },
  { id: 8, icon: "🥐", label: "Brunch" },
];

export default function Home() {
  const navigate = useNavigate();
  const categoriesRef = useRef(null);

  const [menus, setMenus] = useState([]);

  const [filters, setFilters] = useState({
    city: "",
    eventType: "",
    minPeople: "",
    maxPeople: "",
    menuType: "",
    budget: "",
  });

  // =========================
  // FETCH MENUS
  // =========================
  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await api.get("/public/menus");
        setMenus(res.data);
      } catch (err) {
        console.error("Erreur fetch menus", err);
      }
    };

    fetchMenus();
  }, []);

  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // =========================
  // FILTRE CORRIGÉ
  // =========================
  const filteredMenus = useMemo(() => {
    return menus.filter((m) => {
      return (
        (!filters.menuType || m.category === filters.menuType || !m.category) &&
        (!filters.budget || m.pricePerPerson <= filters.budget) &&
        (!filters.minPeople || m.minPersons >= filters.minPeople) &&
        (!filters.maxPeople || (m.maxPersons && m.maxPersons <= filters.maxPeople))
      );
    });
  }, [menus, filters]);

  return (
    <div className="home-page">

      <Navbar />

      {/* HERO */}
      <section className="hero-home">
        <div className="hero-content">

          <h1 className="hero-title">
            Trouvez votre traiteur idéal
          </h1>

          <p className="hero-subtitle">
            Comparez selon votre événement, budget et nombre d’invités.
          </p>

          {/* 🔥 SEARCH BAR CORRIGÉE */}
          <div className="search-card search-card-advanced">

            <div className="search-field">
              <label>Ville</label>
              <input
                placeholder="Paris..."
                onChange={(e) => handleChange("city", e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>Budget max</label>
              <input
                type="number"
                onChange={(e) => handleChange("budget", e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>Min personnes</label>
              <input
                type="number"
                onChange={(e) => handleChange("minPeople", e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>Max personnes</label>
              <input
                type="number"
                onChange={(e) => handleChange("maxPeople", e.target.value)}
              />
            </div>

            <div className="search-field">
              <label>Catégorie</label>
              <select onChange={(e) => handleChange("menuType", e.target.value)}>
                <option value="">Toutes</option>
                <option>Traditionnel</option>
                <option>Barbecue</option>
                <option>Street food</option>
                <option>Halal</option>
                <option>Végétarien</option>
              </select>
            </div>

            <button className="search-main-btn advanced-btn">
              🔎 Rechercher
            </button>

          </div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="categories-section" ref={categoriesRef}>
        <div className="section-head">
          <h2>Explorez par catégorie</h2>
          <p>Choisissez un style culinaire</p>
        </div>

        <div className="categories-row">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="category-card"
              onClick={() => handleChange("menuType", cat.label)}
            >
              <div className="category-illustration">{cat.icon}</div>
              <p>{cat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* MENUS */}
      <section className="traiteurs-section">
        <div className="traiteurs-grid">

          {filteredMenus.map((m) => (
            <article key={m.id} className="traiteur-card">

              <div className="traiteur-cover"></div>

              <div className="traiteur-body">

                <h3>{m.title}</h3>

                <p className="traiteur-type">
                  {m.category || "Menu traiteur"}
                </p>

                <p>
                  💰 {m.pricePerPerson}€ / personne
                </p>

                <p>
                  👥 {m.minPersons} - {m.maxPersons || "-"} pers
                </p>

                <div className="traiteur-actions">
                  <button
                    className="primary-btn"
                    onClick={() =>
                      navigate("/create-quote", { state: { menu: m } })
                    }
                  >
                    Demander un devis
                  </button>
                </div>

              </div>
            </article>
          ))}

        </div>
      </section>

    </div>
  );
}