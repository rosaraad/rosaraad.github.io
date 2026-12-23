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
  },
  {
    name: "Game Development",
    key: "game",
    grid: "gameProjectGrid"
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
                  title="Add a Website in GitHub About"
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

  if (!projects || projects.length === 0) {

    grid.innerHTML = `
      <p class="loading">
        No projects found in this category.
      </p>
    `;

    return;
  }

  grid.innerHTML = projects
    .map(project => projectCard(project))
    .join("");

}


/* =====================================
   09 / LOAD PROJECTS
===================================== */

async function loadProjects() {

  if (apiNote) {
    apiNote.textContent = "Loading projects...";
  }

  try {

    const response = await fetch("./projects.json");

    const data = await response.json();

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
      apiNote.textContent = "Could not load projects. Please try again later.";
    }

  }

}


/* =====================================
   10 / START
===================================== */

loadProjects();