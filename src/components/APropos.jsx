import "./APropos.css";

export default function APropos() {
  return (
    <section className="about-section" id="apropos">
      <div className="about-inner">
        <div className="about-copy">
          <span className="section-kicker">QUI SOMMES-NOUS ?</span>
          <h2>À propos de <span>l'ISTILE</span></h2>
          <p>
            L'Institut Supérieur de Technologie, d'Innovation, de Leadership et
            d'Entrepreneuriat place les compétences, la créativité et l'esprit
            d'initiative au cœur de la formation.
          </p>
          <p>
            Notre ambition est d'accompagner les étudiants dans la construction
            de leur parcours et dans la réalisation de leurs projets.
          </p>
          <a className="about-link" href="#etudiants">Découvrir notre communauté <span aria-hidden="true">→</span></a>
        </div>
        <div className="about-highlight">
          <span className="about-mark">ISTILE</span>
          <strong>Apprendre.</strong>
          <strong>Innover.</strong>
          <strong>Entreprendre.</strong>
          <p>Les compétences d'aujourd'hui pour les défis de demain.</p>
        </div>
      </div>
    </section>
  );
}