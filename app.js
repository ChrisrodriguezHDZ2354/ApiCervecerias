const BASE_URL = "https://api.openbrewerydb.org/v1/breweries";
let currentPage = 1;
const breweriesContainer = document.getElementById("breweries");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const listSection = document.getElementById("list-section");
const detailSection = document.getElementById("detail-section");
const detailContainer = document.getElementById("brewery-detail");
const backBtn = document.getElementById("backBtn");
document.addEventListener("DOMContentLoaded", loadBreweries);
searchBtn.addEventListener("click", () => {
  const term = searchInput.value.trim();
  if (term) {
    currentPage = 1;
    searchBreweries(term);
  }
});
searchInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    const term = searchInput.value.trim();
    if (term) {
      currentPage = 1;
      searchBreweries(term);
    }
  }
});
prevBtn.addEventListener("click", () => {
  if (currentPage > 1) {
    currentPage--;
    loadBreweries();
  }
});

nextBtn.addEventListener("click", () => {
  currentPage++;
  loadBreweries();
});

backBtn.addEventListener("click", () => {
  detailSection.classList.add("hidden");
  listSection.classList.remove("hidden");
});

async function loadBreweries() {
  breweriesContainer.innerHTML = loadingMessage();

  try {
    const res = await fetch(`${BASE_URL}?page=${currentPage}&per_page=9`);
    const data = await res.json();

    breweriesContainer.innerHTML = data.map(createCard).join("");
    prevBtn.disabled = currentPage === 1;

  } catch {
    breweriesContainer.innerHTML = errorMessage("Error al cargar cervecerías.");
  }
}

async function searchBreweries(term) {
  breweriesContainer.innerHTML = loadingMessage();

  try {
    const res = await fetch(`${BASE_URL}/search?query=${term}`);
    const data = await res.json();

    breweriesContainer.innerHTML = data.length
      ? data.map(createCard).join("")
      : errorMessage("No se encontraron resultados.");

  } catch {
    breweriesContainer.innerHTML = errorMessage("Error en la búsqueda.");
  }
}
function createCard(b) {
  return `
    <div class="card">
      <h3>${b.name}</h3>
      <p><strong>Tipo:</strong> ${b.brewery_type}</p>
      <p><strong>Ubicación:</strong> ${b.city}, ${b.state}</p>
      <button onclick="showDetail('${b.id}')">
        Ver Detalle
      </button>
    </div>
  `;
}

async function showDetail(id) {
  try {
    const res = await fetch(`${BASE_URL}/${id}`);
    const b = await res.json();

    detailContainer.innerHTML = `
      <h2>${b.name}</h2>
      <p><strong>Tipo:</strong> ${b.brewery_type}</p>
      <p><strong>Dirección:</strong> ${b.street || "No disponible"}</p>
      <p><strong>Ciudad:</strong> ${b.city}, ${b.state}</p>
      <p><strong>País:</strong> ${b.country}</p>
      <p><strong>Teléfono:</strong> ${b.phone || "No disponible"}</p>
      ${
        b.website_url
          ? `<p><a href="${b.website_url}" target="_blank">Visitar sitio web</a></p>`
          : ""
      }
    `;

    listSection.classList.add("hidden");
    detailSection.classList.remove("hidden");

  } catch {
    alert("Error al cargar detalle.");
  }
}

function loadingMessage() {
  return `<div class="loading">Cargando cervecerías...</div>`;
}

function errorMessage(message) {
  return `<div class="loading">${message}</div>`;
}
