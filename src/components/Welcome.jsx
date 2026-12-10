import "./Welcome.css";

export default function Welcome() {
  return (
    <section className="hero" id="accueil">
      <video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-hidden="true">
        <source src="/assets/video-istile.mp4" type="video/mp4" />
      </video>
      <div className="hero-shade" />
      <div className="hero-content">
        <span className="eyebrow"><span /> ISTILE CAMPUS · 2026—2027</span>
        <h1>Le savoir d'aujourd'hui.<br /><span>Les leaders de demain.</span></h1>
        <p>Un environnement qui transforme les idées en compétences et les ambitions en projets concrets.</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#etudiants">Découvrir nos étudiants <span aria-hidden="true">→</span></a>
          <a className="button button-ghost" href="#apropos">Découvrir ISTILE</a>
        </div>
      </div>
      <a className="scroll-cue" href="#etudiants"><span /> Faire défiler</a>
      <div className="hero-index" aria-hidden="true">01 <span /> 03</div>
    </section>
  );
}