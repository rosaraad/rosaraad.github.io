
/* =====================================
   01 / CONFIGURATION
===================================== */

const CONFIG = {
  githubUser: "rosaraad",
  email: "rosa.a.raad@gmail.com",
  linkedinUrl: "https://www.linkedin.com/in/rosa-raad/",
  scholarUrl: "https://scholar.google.com/citations?user=djSoOZ0AAAAJ&hl=en",
  personalUrl: "https://rosaraad.github.io/"
};


/* =====================================
   02 / PROJECT CATEGORIES
===================================== */

const PROJECT_CATEGORIES = [
  {
    name: "AI Development",
    key: "ai",
    grid: "aiProjectGrid"
  },
  {
    name: "Web Development",
    key: "web",
    grid: "webProjectGrid"
  }
];


/* =====================================
   03 / ELEMENTS
===================================== */

const identityPanel = document.querySelector(".identity-panel");
const tileAnimation = document.querySelector(".tile-animation");
const yearElement = document.getElementById("year");
const apiNote = document.getElementById("apiNote");


/* =====================================
   04 / UPDATE YEAR
===================================== */

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   05 / MOVING BACKGROUND TILES
===================================== */

// SVG dimensions: 600 x 480
// Each background tile: 60 x 60

function getGridInfo() {

  if (!identityPanel) return null;

  const panel = identityPanel.getBoundingClientRect();
  const style = getComputedStyle(identityPanel);

  const backgroundWidth = parseFloat(style.backgroundSize);
  const backgroundHeight = backgroundWidth * 480 / 600;

  const size = backgroundWidth * 60 / 600;

  const originX = (panel.width - backgroundWidth) / 2;
  const originY = (panel.height - backgroundHeight) / 2;

  return {
    width: panel.width,
    height: panel.height,
    size,
    originX,
    originY
  };

}


function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}


function createMovingTile() {

  if (!identityPanel || !tileAnimation) return;

  if (tileAnimation.children.length >= 8) return;

  const grid = getGridInfo();

  if (!grid) return;

  const size = grid.size;

  const tile = document.createElement("div");

  tile.className = "moving-tile";
  tile.style.width = `${size}px`;
  tile.style.height = `${size}px`;

  tileAnimation.appendChild(tile);

  const directions = ["top", "bottom", "left", "right"];
  const direction = directions[randomNumber(0, 3)];

  let startX;
  let startY;
  let endX;
  let endY;

  if (direction === "top" || direction === "bottom") {

    const minColumn = Math.floor(-grid.originX / size);
    const maxColumn = Math.ceil((grid.width - grid.originX) / size);

    startX = grid.originX + randomNumber(minColumn, maxColumn) * size;
    endX = startX;

    if (direction === "top") {
      startY = -size;
      endY = grid.height + size;
    } else {
      startY = grid.height + size;
      endY = -size;
    }

  } else {

    const minRow = Math.floor(-grid.originY / size);
    const maxRow = Math.ceil((grid.height - grid.originY) / size);

    startY = grid.originY + randomNumber(minRow, maxRow) * size;
    endY = startY;

    if (direction === "left") {
      startX = -size;
      endX = grid.width + size;
    } else {
      startX = grid.width + size;
      endX = -size;
    }

  }

  const animation = tile.animate(
    [
      {
        transform: `translate(${startX}px, ${startY}px)`
      },
      {
        transform: `translate(${endX}px, ${endY}px)`
      }
    ],
    {
      duration: randomNumber(4000, 7000),
      easing: "linear"
    }
  );

  animation.onfinish = () => {
    tile.remove();
  };

}


function startTileAnimation() {

  if (!identityPanel || !tileAnimation) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  setInterval(createMovingTile, 800);

}


startTileAnimation();


/* =====================================
   06 / PROJECT ICONS
===================================== */

const githubIcon = `
  <svg viewBox="0 0 24 24"
       width="21"
       height="21"
       fill="currentColor"
       aria-hidden="true">
    <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.7.08-.69.08-.69 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.13-1.45 3.07-1.15 3.07-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.62 5.25-5.11 5.53.4.35.75 1.02.75 2.06v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8Z"/>
  </svg>
`;


const websiteIcon = `
  <svg viewBox="0 0 24 24"
       width="21"
       height="21"
       fill="none"
       stroke="currentColor"
       stroke-width="1.8"
       stroke-linecap="round"
       stroke-linejoin="round"
       aria-hidden="true">
    <circle cx="12" cy="12" r="10"/>
    <path d="M2 12h20"/>
    <path d="M12 2a15.3 15.3 0 0 1 0 20"/>
    <path d="M12 2a15.3 15.3 0 0 0 0 20"/>
  </svg>
`;


/* =====================================
   07 / PROJECT CARD
===================================== */

function projectCard(project) {

  const name = project.name.replace(/\b\w/g, char => char.toUpperCase());

  return `
    <article class="project-card">

      ${
        project.image
          ? `
            <a
              class="project-image project-image--contain"
              href="${project.github}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="${project.image}"
                alt="${name} project preview"
                loading="lazy"
              >
            </a>
          `
          : `
            <div class="project-placeholder">
              ${name}
            </div>
          `
      }

      <div class="project-info">

        <h3>${name}</h3>

        <p>
          ${project.description || "Explore the source code and project details."}
        </p>

        <div class="project-meta">

          <a
            href="${project.github}"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View GitHub repository"
            title="GitHub"
          >
            ${githubIcon}
          </a>

          ${
            project.website
              ? `
                <a
                  href="${project.website}"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit project website"
                  title="Website"
                >
                  ${websiteIcon}
                </a>
              `
              : `
                <span
                  aria-label="No project website added"
                  title="No website available"
                  style="opacity: .3; cursor: default;"
                >
                  ${websiteIcon}
                </span>
              `
          }

        </div>

      </div>

    </article>
  `;

}


/* =====================================
   08 / DISPLAY PROJECTS
===================================== */

function displayProjects(data, category) {

  const grid = document.getElementById(category.grid);
  const projects = data[category.key];

  if (!grid) return;

  if (!Array.isArray(projects) || projects.length === 0) {

    grid.innerHTML = `
      <p class="loading">
        No projects found in this category.
      </p>
    `;

    return;
  }

  grid.innerHTML = projects
    .filter(project => project && project.name && project.github)
    .map(project => projectCard(project))
    .join("");

}


/* =====================================
   09 / VALIDATE PROJECT DATA
===================================== */

function validateProjectData(data) {

  const errors = [];

  PROJECT_CATEGORIES.forEach(category => {

    const projects = data[category.key];

    if (!Array.isArray(projects)) {
      errors.push(`${category.key} must be an array.`);
      return;
    }

    projects.forEach((project, index) => {

      if (!project || !project.name) {
        errors.push(`${category.key}[${index}]: Missing project name.`);
      }

      if (!project || !project.github) {
        errors.push(`${category.key}[${index}]: Missing GitHub URL.`);
      }

    });

  });

  return errors;

}


/* =====================================
   10 / LOAD PROJECTS
===================================== */

async function loadProjects() {

  if (apiNote) {
    apiNote.textContent = "Loading projects...";
  }

  try {

    const projectsUrl = new URL("data/projects.json", window.location.href);
    const response = await fetch(projectsUrl, { cache: "no-cache" });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    if (!data || typeof data !== "object") {
      throw new Error("Invalid projects.json format.");
    }

    const errors = validateProjectData(data);

    if (errors.length > 0) {
      console.warn("Project data validation:", errors);
    }

    PROJECT_CATEGORIES.forEach(category => {
      displayProjects(data, category);
    });

    if (apiNote) {
      apiNote.textContent = "";
    }

    console.log("Projects loaded successfully:", data);

  } catch (error) {

    console.error("Could not load projects:", error);

    if (apiNote) {
      apiNote.textContent =
        "Projects could not be loaded. Check that data/projects.json exists and contains valid JSON.";
    }

    PROJECT_CATEGORIES.forEach(category => {

      const grid = document.getElementById(category.grid);

      if (grid) {
        grid.innerHTML = `
          <p class="loading">
            Could not load projects.
          </p>
        `;
      }

    });

  }

}


/* =====================================
   11 / LOAD NOTES
===================================== */

async function loadNotes() {

  const grid = document.getElementById("notesGrid");

  if (!grid) return;

  try {

    const response = await fetch("./data/notes.json");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const notes = await response.json();

    if (!Array.isArray(notes)) {
      throw new Error("notes.json must contain an array.");
    }

    grid.innerHTML = notes.map(note => `
      <article class="note-card">

        <div class="research-meta">
          <span>${note.category || "NOTE"}</span>
          <span>${note.status || ""}</span>
        </div>

        <h3>${note.title || ""}</h3>

        <p>${note.description || ""}</p>

      </article>
    `).join("");

  } catch (error) {

    console.error("Could not load notes:", error);

    grid.innerHTML = `
      <p class="loading">
        Notes are currently unavailable.
      </p>
    `;

  }

}


/* =====================================
   12 / LOAD RESEARCH
===================================== */

async function loadResearch() {

  const grid = document.getElementById("researchGrid");

  if (!grid) return;

  try {

    const response = await fetch("./data/research.json");

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const research = await response.json();

    if (!Array.isArray(research)) {
      throw new Error("research.json must contain an array.");
    }

    grid.innerHTML = research.map(item => `
      <article class="research-card">

        <div class="research-meta">
          <span>${item.category || "RESEARCH"}</span>
          <span>${item.status || ""}</span>
        </div>

        <h3>${item.title || ""}</h3>

        <p>${item.description || ""}</p>

        ${
          item.link
            ? `
              <a
                href="${item.link}"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Research
              </a>
            `
            : ""
        }

      </article>
    `).join("");

  } catch (error) {

    console.error("Could not load research:", error);

    grid.innerHTML = `
      <p class="loading">
        Research content is currently unavailable.
      </p>
    `;

  }

}


/* =====================================
   13 / START
===================================== */

loadProjects();
loadNotes();
loadResearch();
