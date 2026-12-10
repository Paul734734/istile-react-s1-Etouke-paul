import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-main">
        <div className="footer-brand">
          <img src="/assets/logo.png" alt="ISTILE Campus" />
          <p>Former aujourd'hui les talents qui feront le monde de demain.</p>
        </div>
        <div className="footer-links">
          <span>EXPLORER</span>
          <a href="#accueil">Accueil</a>
          <a href="#etudiants">Nos étudiants</a>
          <a href="#apropos">À propos</a>
        </div>
        <div className="footer-links">
          <span>ISTILE CAMPUS</span>
          <p>Institut Supérieur de Technologie, d'Innovation, de Leadership et d'Entrepreneuriat</p>
          <a href="mailto:contact@istile.cm">Nous contacter ↗</a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 ISTILE Campus. Tous droits réservés.</span>
        <span>Année académique 2026—2027</span>
      </div>
    </footer>
  );
}