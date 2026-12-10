import StudentCard from "./StudentCard.jsx";

export default function StudentSection({
  students, total, search, onSearch, loading, error
}) {
  return (
    <section className="students-section" id="etudiants">
      <div className="section-heading">
        <div>
          <span className="section-kicker">LA COMMUNAUTÉ ISTILE</span>
          <h2>Nos <span>étudiants</span></h2>
          <p>Découvrez les talents qui construisent leur avenir avec nous.</p>
        </div>
        <div className="student-count">
          <strong>{total.toString().padStart(2, "0")}</strong>
          <span>Profils présentés</span>
        </div>
      </div>

      <div className="student-toolbar">
        <label className="search-box">
          <span className="search-icon" aria-hidden="true">⌕</span>
          <input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Rechercher par nom ou filière..."
            aria-label="Rechercher un étudiant par nom ou filière"
          />
          {search && (
            <button type="button" onClick={() => onSearch("")} aria-label="Effacer la recherche">×</button>
          )}
        </label>
        <span className="results-count">
          {loading ? "Chargement..." : `${students.length} résultat${students.length > 1 ? "s" : ""}`}
        </span>
      </div>

      {error ? (
        <p className="empty-state">{error}</p>
      ) : loading ? (
        <p className="empty-state">Chargement des profils étudiants...</p>
      ) : students.length ? (
        <div className="students-grid">
          {students.map((student) => (
            <StudentCard key={student.id ?? `${student.prenom}-${student.nom}`} student={student} />
          ))}
        </div>
      ) : (
        <p className="empty-state">Aucun étudiant ne correspond à votre recherche.</p>
      )}
    </section>
  );
}
