import "./Header.css";

export default function Header() {
  return (
    <header className="site-header">
      <a className="brand" href="#accueil" aria-label="ISTILE Campus, accueil">
        <img src="/assets/logo.png" alt="ISTILE" />
      </a>
      <nav className="main-nav" aria-label="Navigation principale">
        <a href="#accueil">Accueil</a>
        <a href="#etudiants">Étudiants</a>
        <a href="#apropos">À propos</a>
        <a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}