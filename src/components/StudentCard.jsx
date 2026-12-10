export default function StudentCard({ student }) {
  const initials = student.initiales || `${student.prenom?.[0] ?? ""}${student.nom?.[0] ?? ""}`;

  return (
    <article className="student-card">
      <div className="student-avatar" aria-hidden="true">{initials}</div>
      <div className="student-info">
        <h3>{student.prenom} {student.nom}</h3>
        <p>{student.filiere || "Filière non renseignée"}</p>
      </div>
      <span className="student-arrow" aria-hidden="true">↗</span>
    </article>
  );
}
