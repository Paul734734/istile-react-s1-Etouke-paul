import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Welcome from "./components/Welcome.jsx";
import ListeEtudiants from "./components/ListeEtudiants.jsx";
import APropos from "./components/APropos.jsx";
import Footer from "./components/Footer.jsx";

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

export default function App() {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadStudents() {
      try {
        const response = await fetch("/students.json");
        if (!response.ok) throw new Error("Chargement impossible");
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error("Format de données invalide");
        setStudents(data);
      } catch {
        setError("La liste des étudiants est momentanément indisponible.");
      } finally {
        setLoading(false);
      }
    }
    loadStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const query = normalizeText(search);
    if (!query) return students;
    return students.filter((student) => {
      const fullName = normalizeText(`${student.prenom} ${student.nom}`);
      return fullName.includes(query) || normalizeText(student.filiere).includes(query);
    });
  }, [students, search]);

  return (
    <>
      <Header />
      <main>
        <Welcome />
        <ListeEtudiants
          students={filteredStudents}
          total={students.length}
          search={search}
          onSearch={setSearch}
          loading={loading}
          error={error}
        />
        <APropos />
      </main>
      <Footer />
    </>
  );
}
