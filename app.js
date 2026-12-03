const searchInput = document.querySelector("#student-search-input");
const studentsGrid = document.querySelector("#students-grid");
const noStudentsMessage = document.querySelector("#no-students");
const searchStatus = document.querySelector("#search-status");
const clearSearchButton = document.querySelector("#clear-search");

let students = [];

function normalizeText(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("fr")
    .trim();
}

function createStudentCard(student) {
  const card = document.createElement("article");
  card.className = "card";

  const avatar = document.createElement("div");
  avatar.className = "avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = student.initiales || `${student.prenom?.[0] ?? ""}${student.nom?.[0] ?? ""}`;

  const name = document.createElement("h3");
  name.textContent = `${student.prenom ?? ""} ${student.nom ?? ""}`.trim();

  const field = document.createElement("p");
  field.textContent = student.filiere ?? "Filière non renseignée";

  card.append(avatar, name, field);
  return card;
}

function renderStudents(list) {
  studentsGrid.replaceChildren(...list.map(createStudentCard));
  noStudentsMessage.hidden = list.length !== 0;
  searchStatus.textContent = `${list.length} étudiant${list.length > 1 ? "s" : ""} trouvé${list.length > 1 ? "s" : ""}.`;
}

function filterStudents() {
  const query = normalizeText(searchInput.value);
  clearSearchButton.hidden = query.length === 0;

  if (!query) {
    renderStudents(students);
    return;
  }

  const results = students.filter((student) => {
    const searchableText = normalizeText(
      `${student.prenom ?? ""} ${student.nom ?? ""} ${student.filiere ?? ""}`
    );
    return searchableText.includes(query);
  });

  renderStudents(results);
}

async function loadStudents() {
  try {
    const response = await fetch("./students.json", { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`Impossible de charger students.json (${response.status}).`);
    }

    const data = await response.json();
    if (!Array.isArray(data)) {
      throw new Error("Le fichier students.json doit contenir un tableau d'étudiants.");
    }

    students = data;
    filterStudents();
  } catch (error) {
    console.error(error);
    searchStatus.textContent = "Impossible de charger la liste des étudiants.";
    noStudentsMessage.textContent = "Les données des étudiants sont indisponibles. Vérifiez students.json.";
    noStudentsMessage.hidden = false;
  }
}

searchInput.addEventListener("input", filterStudents);

clearSearchButton.addEventListener("click", () => {
  searchInput.value = "";
  filterStudents();
  searchInput.focus();
});

loadStudents();
