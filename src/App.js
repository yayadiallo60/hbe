import React, { useState } from "react";
import axios from "axios";
import "./App.css";

// fonction snackbar

function Snackbar({ message, onClose, type }) {
  return (
    <div className={type === "error" ? "snackbar-error" : "snackbar-success"}>
      {message}
      <button
        style={{
          background: "transparent",
          border: "none",
          color: "#fff",
          fontSize: "1.2em",
          cursor: "pointer",
        }}
        onClick={onClose}
        aria-label="Fermer"
      >
        ×
      </button>
    </div>
  );
}

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMsg, setSnackbarMsg] = useState("");
  const [snackbarType, setSnackbarType] = useState("success");

  const handelsubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post("http://localhost:3001/sendmail", {
        name: name,
        email: email,
        phone: phone,
        message: message,
      });

      if (response.data.success) {
        setSnackbarMsg(response.data.message);
        setSnackbarType("success");
        setSnackbarOpen(true);
        setEmail("");
        setMessage("");
        setName("");
        setPhone("");
        setTimeout(() => setSnackbarOpen(false), 4000);
      } else {
        setSnackbarMsg(
          response.data.message || "Votre message n'a pas été envoyé"
        );
        setSnackbarType("error");
        setSnackbarOpen(true);
        setTimeout(() => setSnackbarOpen(false), 4000);
      }
    } catch (error) {
      setSnackbarMsg("Votre message n'a pas été envoyé");
      setSnackbarType("error");
      setSnackbarOpen(true);
      setTimeout(() => setSnackbarOpen(false), 4000);
    }
  };

  return (
    <div>
      <header>
        <div className="container">
          <h1>Bienvenue chez Votre Conciergerie Luxe</h1>
          <nav>
            <ul>
              <li>
                <a href="#services">Nos Services</a>
              </li>
              <li>
                <a href="#about">À Propos</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <section id="hero">
        <div className="container">
          <h2>Expérience VIP Inoubliable à l'Aéroport</h2>
          <p>
            Nous transformons votre arrivée ou départ en un moment de pure
            sérénité et d'exclusivité.
          </p>
          <a href="#contact" className="btn">
            Réserver Votre Accueil VIP
          </a>
        </div>
      </section>

      <section id="services" className="section-padded">
        <div className="container">
          <h3>Nos Services d'Accueil Aéroport</h3>
          <div className="service-grid">
            <div className="service-item">
              <img
                src="/img/vip_meet_greet.png"
                alt="Accueil et Assistance Personnalisée"
              />
              <h4>Accueil Personnalisé et Assistance</h4>
              <p>
                Un concierge dédié vous accueille dès la sortie de l'avion ou à
                votre arrivée au terminal.
              </p>
            </div>
            <div className="service-item">
              <img src="fast_track.png" alt="Accès Prioritaire" />
              <h4>Accès Prioritaire (Fast Track)</h4>
              <p>
                Profitez de passages rapides aux contrôles de sécurité et
                d'immigration.
              </p>
            </div>
            <div className="service-item">
              <img src="lounge_access.png" alt="Accès Salons VIP" />
              <h4>Accès aux Salons VIP</h4>
              <p>
                Détendez-vous dans le confort et l'intimité de nos salons
                partenaires exclusifs.
              </p>
            </div>
            <div className="service-item">
              <img src="luggage_handling.png" alt="Gestion des Bagages" />
              <h4>Gestion des Bagages</h4>
              <p>
                Nous nous occupons de vos bagages du débarquement à votre
                véhicule ou vice-versa.
              </p>
            </div>
            <div className="service-item">
              <img src="private_transfer.png" alt="Transfert Privé" />
              <h4>Transferts Privés de Luxe</h4>
              <p>
                Véhicules haut de gamme avec chauffeur pour vos déplacements
                depuis et vers l'aéroport.
              </p>
            </div>
            <div className="service-item">
              <img src="custom_requests.png" alt="Services sur Mesure" />
              <h4>Services sur Mesure</h4>
              <p>
                Toutes vos demandes spécifiques sont gérées avec la plus grande
                discrétion et efficacité.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section-padded bg-light">
        <div className="container">
          <h3>À Propos de Notre Conciergerie</h3>
          <p>
            Nous sommes une conciergerie de luxe dédiée à offrir une expérience
            client inégalée. Notre équipe de professionnels expérimentés est
            passionnée par l'excellence du service et s'engage à dépasser vos
            attentes. Depuis notre création, nous avons bâti une réputation
            d'élégance, de discrétion et de fiabilité, faisant de nous le
            partenaire privilégié de vos voyages VIP.
          </p>
          <p>
            Notre mission est de simplifier votre vie et de rendre chaque
            instant de votre voyage exceptionnel, en vous offrant un service
            personnalisé et attentif aux moindres détails.
          </p>
        </div>
      </section>

      <section id="contact" className="section-padded">
        <div className="container">
          <h3>Contactez-Nous</h3>
          <p>
            Prêt à vivre une expérience VIP sans précédent ? Remplissez le
            formulaire ci-dessous ou contactez-nous directement.
          </p>
          <form onSubmit={handelsubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Nom Complet:</label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email:</label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="phone">Téléphone (Optionnel):</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                }}
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">
                Votre Message / Détails du Service:
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                }}
              ></textarea>
            </div>
            <button type="submit" className="btn">
              Envoyer la Demande
            </button>
          </form>
          <div className="contact-info">
            <p>Ou contactez-nous directement :</p>
            <p>Email: hitach290@outlook.fr</p>
            <p>Téléphone: +33 1 23 45 67 89</p>
          </div>
        </div>
      </section>

      <footer>
        <div className="container">
          <p>&copy; 2024 ConcIergerie Luxe. Tous droits réservés.</p>
        </div>
      </footer>
      {snackbarOpen && (
        <Snackbar
          message={snackbarMsg}
          onClose={() => setSnackbarOpen(false)}
          type={snackbarType}
        />
      )}
    </div>
  );
}

export default App;
