
/* =====================================
   CONFIGURATION
===================================== */

const CONFIG = {
  githubUser: "rosaraad",
  email: "rosa2adibrad@gmail.com",
  linkedinUrl: "",
  scholarUrl: "",
  personalUrl: ""
};


/* =====================================
   ELEMENTS
===================================== */

const projectGrid = document.getElementById("projectGrid");
const apiNote = document.getElementById("apiNote");

const tileLayer = document.querySelector(".tile-animation");
const identityPanel = document.querySelector(".identity-panel");

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

if (CONFIG.linkedinUrl) {
  document.getElementById("linkedinLink").href = CONFIG.linkedinUrl;
}

if (CONFIG.scholarUrl) {
  document.getElementById("scholarLink").href = CONFIG.scholarUrl;
}

if (CONFIG.personalUrl) {
  document.getElementById("personalLink").href = CONFIG.personalUrl;
}


/* =====================================
   GRID MEASUREMENTS
===================================== */

// SVG viewBox: 600 × 480
// Each original grid cell: 60 × 60

function getGridInfo() {

  const panelWidth = identityPanel.clientWidth;
  const panelHeight = identityPanel.clientHeight;

  const style = getComputedStyle(identityPanel);

  const backgroundWidth = parseFloat(style.backgroundSize);
  const scale = backgroundWidth / 600;
  const tileSize = 60 * scale;

  const backgroundHeight = backgroundWidth * 480 / 600;

  const originX = (panelWidth - backgroundWidth) / 2;
  const originY = (panelHeight - backgroundHeight) / 2;

  const firstColumn = Math.ceil(-originX / tileSize);
  const lastColumn = Math.floor(
    (panelWidth - tileSize - originX) / tileSize
  );

  const firstRow = Math.ceil(-originY / tileSize);
  const lastRow = Math.floor(
    (panelHeight - tileSize - originY) / tileSize
  );

  return {
    tileSize,
    originX,
    originY,
    firstColumn,
    lastColumn,
    firstRow,
    lastRow
  };
}


function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


/* =====================================
   CREATE MOVING SQUARES
===================================== */

function createMovingTile() {

  if (!tileLayer || !identityPanel) return;

  if (tileLayer.children.length >= 8) return;

  const grid = getGridInfo();

  const {
    tileSize,
    originX,
    originY,
    firstColumn,
    lastColumn,
    firstRow,
    lastRow
  } = grid;

  if (lastColumn < firstColumn || lastRow < firstRow) return;

  const directions = ["down", "right", "up", "left"];

  const direction = directions[
    randomNumber(0, directions.length - 1)
  ];

  const tile = document.createElement("div");

  tile.className = "moving-tile";

  tile.style.width = `${tileSize}px`;
  tile.style.height = `${tileSize}px`;

  let startColumn;
  let startRow;
  let endColumn;
  let endRow;

  const randomColumn = randomNumber(firstColumn, lastColumn);
  const randomRow = randomNumber(firstRow, lastRow);


  // Top to bottom
  if (direction === "down") {
    startColumn = randomColumn;
    startRow = firstRow - 1;

    endColumn = randomColumn;
    endRow = lastRow + 1;
  }


  // Left to right
  if (direction === "right") {
    startColumn = firstColumn - 1;
    startRow = randomRow;

    endColumn = lastColumn + 1;
    endRow = randomRow;
  }


  // Bottom to top
  if (direction === "up") {
    startColumn = randomColumn;
    startRow = lastRow + 1;

    endColumn = randomColumn;
    endRow = firstRow - 1;
  }


  // Right to left
  if (direction === "left") {
    startColumn = lastColumn + 1;
    startRow = randomRow;

    endColumn = firstColumn - 1;
    endRow = randomRow;
  }


  const startX = originX + startColumn * tileSize;
  const startY = originY + startRow * tileSize;

  const endX = originX + endColumn * tileSize;
  const endY = originY + endRow * tileSize;

  const moveX = endX - startX;
  const moveY = endY - startY;

  tile.style.left = `${startX}px`;
  tile.style.top = `${startY}px`;

  tileLayer.appendChild(tile);

  const duration = randomNumber(4000, 7000);

  requestAnimationFrame(() => {

    requestAnimationFrame(() => {

      tile.style.transition = `transform ${duration}ms linear`;

      tile.style.transform =
        `translate(${moveX}px, ${moveY}px)`;

    });

  });

  setTimeout(() => {
    tile.remove();
  }, duration + 100);

}


/* =====================================
   START TILE ANIMATION
===================================== */

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

let tileInterval = null;

function startTileAnimation() {

  if (!tileLayer || !identityPanel) return;

  if (reducedMotion.matches) return;

  if (tileInterval) return;

  createMovingTile();

  tileInterval = setInterval(() => {
    createMovingTile();
  }, 800);

}


function stopTileAnimation() {

  clearInterval(tileInterval);

  tileInterval = null;

  if (tileLayer) {
    tileLayer.replaceChildren();
  }

}


startTileAnimation();

reducedMotion.addEventListener("change", () => {

  if (reducedMotion.matches) {
    stopTileAnimation();
  } else {
    startTileAnimation();
  }

});


/* =====================================
   HTML SECURITY
===================================== */

function escapeHTML(value = "") {

  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);

}


/* =====================================
   GITHUB PROJECT CARD
===================================== */

function projectCard(repo) {

  const name = escapeHTML(
    repo.name.replace(/[-_]/g, " ")
  );

  const description = escapeHTML(
    repo.description ||
    "Open the repository to explore its source code and details."
  );

  const url = escapeHTML(repo.html_url);

  // Every repository uses its own demo.gif
  const branch = encodeURIComponent(repo.default_branch || "main");

  const imageUrl =
    `https://raw.githubusercontent.com/${encodeURIComponent(CONFIG.githubUser)}/${encodeURIComponent(repo.name)}/${branch}/assets/demo.gif`;

  return `
    <article class="project-card">

      <a
        class="project-image project-image--contain"
        href="${url}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="${imageUrl}"
          alt="${name} project preview"
          loading="lazy"
        >
      </a>

      <div class="project-info">

        <h3>${name}</h3>

        <p>${description}</p>

        <div class="project-meta">

          <a
            href="${url}"
            target="_blank"
            rel="noopener noreferrer"
          >
            VIEW CODE ↗
          </a>

        </div>

      </div>

    </article>
  `;

}


/* =====================================
   IMAGE FALLBACK
===================================== */

// If a repository has no demo.gif,
// show its name instead.

function setupProjectImages() {

  const images = projectGrid.querySelectorAll(
    ".project-image img"
  );

  images.forEach(image => {

    image.addEventListener("error", () => {

      const card = image.closest(".project-card");

      if (!card) return;

      const repoName = card.querySelector("h3").textContent;

      const placeholder = document.createElement("div");

      placeholder.className = "project-placeholder";

      placeholder.textContent = repoName;

      image.closest(".project-image").replaceWith(placeholder);

    }, { once: true });

  });

}


/* =====================================
   LOAD FOUR LATEST GITHUB PROJECTS
===================================== */

async function loadProjects() {

  if (!projectGrid || !apiNote) return;

  projectGrid.innerHTML = `
    <p class="loading">Loading projects from GitHub…</p>
  `;

  apiNote.textContent = "";

  try {

    const url =
      `https://api.github.com/users/${CONFIG.githubUser}/repos?sort=pushed&direction=desc&per_page=100&type=owner`;

    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json"
      }
    });


    if (!response.ok) {

      if (response.status === 403) {
        throw new Error(
          "GitHub temporarily limited requests. Please try again later."
        );
      }

      if (response.status === 404) {
        throw new Error(
          "GitHub username was not found. Check the username in script.js."
        );
      }

      throw new Error(
        `GitHub could not load projects (HTTP ${response.status}).`
      );

    }


    const data = await response.json();

    if (!Array.isArray(data)) {
      throw new Error("GitHub returned an unexpected response.");
    }


    // Exclude forks, archived repositories, and personal-website
    const repos = data

      .filter(repo =>
        !repo.fork &&
        !repo.archived &&
        repo.name !== "personal-website"
      )

      .sort((a, b) => {
        return new Date(b.pushed_at) - new Date(a.pushed_at);
      })

      // Show only four projects
      .slice(0, 4);


    if (repos.length === 0) {

      projectGrid.innerHTML = `
        <p class="loading">
          No public projects found for this account.
        </p>
      `;

      apiNote.textContent =
        "Only public repositories can be displayed here.";

      return;

    }


    // Display project cards
    projectGrid.innerHTML = repos
      .map(projectCard)
      .join("");


    // Check whether each project has a demo.gif
    setupProjectImages();
  }

  catch (error) {

    projectGrid.innerHTML = `
      <div class="loading">

        <p>${escapeHTML(
          error.message || "Could not load projects."
        )}</p>

        <a
          href="https://github.com/${CONFIG.githubUser}?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
        >
          View projects on GitHub ↗
        </a>

      </div>
    `;

    apiNote.textContent =
      "Check your internet connection or GitHub API availability.";

  }

}


// Load GitHub projects
loadProjects();
