import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import StudentSection from "./components/StudentSection.jsx";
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
      const field = normalizeText(student.filiere);
      return fullName.includes(query) || field.includes(query);
    });
  }, [students, search]);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <StudentSection
          students={filteredStudents}
          total={students.length}
          search={search}
          onSearch={setSearch}
          loading={loading}
          error={error}
        />
      </main>
      <Footer />
    </>
  );
}
