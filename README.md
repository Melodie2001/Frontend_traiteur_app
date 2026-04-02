# 🍽️ TraiteurConnect – Frontend

Application React permettant aux utilisateurs de consulter des menus de traiteurs et de faire des demandes de devis.

---

## 🚀 Fonctionnalités

### 👤 Visiteur / Client

* Consulter tous les menus disponibles
* Filtrer par budget, catégorie, nombre de personnes
* Demander un devis
* Suivre ses devis (accepté / refusé / en attente)

### 👨‍🍳 Traiteur

* Accéder à son espace personnel
* Créer / supprimer ses menus
* Consulter les demandes de devis
* Accepter ou refuser un devis

---

## 🛠️ Technologies utilisées

* ⚛️ React
* 📡 Axios (communication API)
* 🔐 JWT (authentification)
* 🎨 CSS personnalisé

---

## ⚙️ Installation

```bash
git clone <lien-du-repo>
cd frontend
npm install
```

---

## ▶️ Lancer le projet

```bash
npm start
```

👉 L’application sera disponible sur :

```
http://localhost:3000
```

---

## 🔗 Connexion avec le backend

Le frontend est connecté à une API Symfony :

```
http://127.0.0.1:8000/api
```

⚠️ Assurez-vous que le backend est lancé avant d’utiliser l’application.

---

## 🔐 Authentification

* Inscription / Connexion utilisateur
* Gestion des rôles :

  * CLIENT
  * TRAITEUR
* Stockage du token JWT dans le localStorage

---

## 📂 Structure du projet

```
src/
 ├── components/
 ├── pages/
 ├── services/
 ├── App.js
 └── index.js
```

---

## 📌 Notes

* Les menus affichés sont récupérés dynamiquement depuis le backend
* Les devis sont mis à jour en temps réel (rafraîchissement automatique)
* Interface adaptée pour une utilisation simple et rapide

---

## 👨‍💻 Auteur

Projet réalisé dans le cadre d’un projet académique en développement web & API.

