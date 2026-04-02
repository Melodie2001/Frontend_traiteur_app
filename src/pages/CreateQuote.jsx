import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";

export default function CreateQuote() {
  const location = useLocation();
  const navigate = useNavigate();
  const menu = location.state?.menu;

  const [numberOfPersons, setNumberOfPersons] = useState("");
  const [date, setDate] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async () => {
    try {
      await api.post("/client/quote-requests", {
        menuId: menu.id,
        numberOfPersons: Number(numberOfPersons),
        date: date,
        message: message,
      });

      navigate("/my-quotes");

    } catch (err) {
      alert(err.response?.data?.error || "Erreur création devis");
    }
  };

  return (
    <div className="page-shell">

      <div className="page-hero">
        <h1>Demande de devis</h1>
        <p>{menu?.title}</p>
      </div>

      <div className="form-card app-card">

        <div className="form-grid two-cols">

          <div className="app-field">
            <label>Nombre de personnes</label>
            <input
              className="app-input"
              type="number"
              value={numberOfPersons}
              onChange={(e) => setNumberOfPersons(e.target.value)}
            />
          </div>

          <div className="app-field">
            <label>Date</label>
            <input
              className="app-input"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

        </div>

        <div className="app-field">
          <label>Message</label>
          <textarea
            className="app-textarea"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>

        <div className="app-actions">
          <button
            className="app-btn app-btn-primary"
            onClick={handleSubmit}
          >
            Envoyer
          </button>
        </div>

      </div>

    </div>
  );
}