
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


/* =====================================
   04 / UPDATE YEAR
===================================== */

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


/* =====================================
   05 / MOVING BACKGROUND TILES
===================================== */

function getGridInfo() {

  if (!identityPanel || !tileAnimation) return null;

  const panel = identityPanel.getBoundingClientRect();
  const style = getComputedStyle(identityPanel);

  const backgroundSize = style.backgroundSize.trim();

  const imageWidth = 600;
  const imageHeight = 480;

  let backgroundWidth;
  let backgroundHeight;

  if (backgroundSize === "cover" || backgroundSize === "contain") {

    const scale = backgroundSize === "cover"
      ? Math.max(panel.width / imageWidth, panel.height / imageHeight)
      : Math.min(panel.width / imageWidth, panel.height / imageHeight);

    backgroundWidth = imageWidth * scale;
    backgroundHeight = imageHeight * scale;

  } else {

    const values = backgroundSize.split(/\s+/);

    const widthValue = parseFloat(values[0]);

    if (!Number.isFinite(widthValue)) return null;

    if (values[0].endsWith("%")) {
      backgroundWidth = panel.width * widthValue / 100;
    } else {
      backgroundWidth = widthValue;
    }

    if (values[1] && values[1] !== "auto") {

      const heightValue = parseFloat(values[1]);

      if (Number.isFinite(heightValue)) {
        backgroundHeight = values[1].endsWith("%")
          ? panel.height * heightValue / 100
          : heightValue;
      }

    }

    if (!backgroundHeight) {
      backgroundHeight = backgroundWidth * imageHeight / imageWidth;
    }

  }

  const size = backgroundWidth * 60 / imageWidth;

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

  const isMobile = window.matchMedia("(max-width: 760px)").matches;

  const maxTiles = isMobile ? 3 : 8;

  if (tileAnimation.children.length >= maxTiles) return;

  const grid = getGridInfo();

  if (!grid || !Number.isFinite(grid.size) || grid.size <= 0) return;

  const size = grid.size;

  const tile = document.createElement("div");

  tile.className = "moving-tile";
  tile.style.width = `${size}px`;
  tile.style.height = `${size}px`;
  tile.style.position = "absolute";
  tile.style.willChange = "transform";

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
      duration: randomNumber(4500, 7500),
      easing: "linear",
      fill: "forwards"
    }
  );

  animation.onfinish = () => {
    tile.remove();
  };

}


let tileAnimationInterval = null;


function startTileAnimation() {

  if (!identityPanel || !tileAnimation) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  if (tileAnimationInterval) {
    clearInterval(tileAnimationInterval);
  }

  const isMobile = window.matchMedia("(max-width: 760px)").matches;

  const interval = isMobile ? 1300 : 800;

  tileAnimationInterval = setInterval(() => {

    if (document.hidden) return;

    createMovingTile();

  }, interval);

}


startTileAnimation();


window.addEventListener("resize", () => {

  if (!identityPanel || !tileAnimation) return;

  const isMobile = window.matchMedia("(max-width: 760px)").matches;
  const maxTiles = isMobile ? 3 : 8;

  while (tileAnimation.children.length > maxTiles) {
    tileAnimation.lastElementChild.remove();
  }

  startTileAnimation();

});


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
    <path d="M12 2a15.3 15.3 0 0 0 0-20"/>
  </svg>
`;


const arrowIcon = `
  <svg viewBox="0 0 24 24"
       width="17"
       height="17"
       fill="none"
       stroke="currentColor"
       stroke-width="1.7"
       stroke-linecap="round"
       stroke-linejoin="round"
       aria-hidden="true">
    <path d="M7 17L17 7M7 7h10v10"/>
  </svg>
`;


/* =====================================
   07 / PROJECT CARD
===================================== */

function projectCard(project) {

  const name = project.name.replace(/\b\w/g, char => char.toUpperCase());

  return `
    <article class="project-card">

      <div class="project-card__visual">

        ${
          project.image
            ? `
              <a
                class="project-image project-image--contain"
                href="${project.github}"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View ${name} on GitHub"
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
                <span>${name}</span>
              </div>
            `
        }

        <a
          class="project-card__arrow"
          href="${project.github}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View ${name} source code"
          title="View project"
        >
          ${arrowIcon}
        </a>

      </div>

      <div class="project-info">

        <div class="project-info__main">

          <h3>${name}</h3>

          <p>
            ${project.description || "Explore the source code and project details."}
          </p>

        </div>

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
              : ""
          }

        </div>

      </div>

    </article>
  `;

}


/* =====================================
   08 / PROJECT SWIPER
===================================== */

function initializeProjectSwiper(container, projectCount) {

  if (typeof Swiper === "undefined") {
    console.error("Swiper library is not available.");
    return;
  }

  if (!container) return;

  if (container.swiper) {
    container.swiper.destroy(true, true);
  }

  const isMobile = window.matchMedia("(max-width: 760px)").matches;

  const canLoop = projectCount >= 3;
  const canAutoplay = projectCount >= 3;

  new Swiper(container, {

    slidesPerView: 2,
    spaceBetween: 13,

    speed: isMobile ? 650 : 750,

    loop: canLoop,

    loopAdditionalSlides: canLoop ? 2 : 0,

    autoplay: canAutoplay ? {
      delay: isMobile ? 3500 : 2800,
      disableOnInteraction: false,
      pauseOnMouseEnter: !isMobile,
      reverseDirection: true,
      waitForTransition: true
    } : false,

    grabCursor: !isMobile,

    allowTouchMove: true,

    simulateTouch: true,

    touchRatio: 1,

    touchAngle: 45,

    threshold: 5,

    longSwipes: true,

    longSwipesRatio: 0.2,

    resistance: true,

    resistanceRatio: 0.65,

    preventClicks: true,

    preventClicksPropagation: true,

    watchOverflow: true,

    observer: true,

    observeParents: true,

    breakpoints: {

      0: {
        slidesPerView: 1.15,
        spaceBetween: 12
      },

      480: {
        slidesPerView: 1.5,
        spaceBetween: 13
      },

      761: {
        slidesPerView: 2,
        spaceBetween: 13
      }

    }

  });

}


/* =====================================
   09 / DISPLAY PROJECTS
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

  const validProjects = projects.filter(
    project => project && project.name && project.github
  );

  if (validProjects.length === 0) {

    grid.innerHTML = `
      <p class="loading">
        No valid projects found in this category.
      </p>
    `;

    return;
  }

  grid.innerHTML = `
    <div class="swiper-wrapper">
      ${validProjects.map(project => `
        <div class="swiper-slide">
          ${projectCard(project)}
        </div>
      `).join("")}
    </div>
  `;

  initializeProjectSwiper(grid, validProjects.length);

}


/* =====================================
   10 / VALIDATE PROJECT DATA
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
   11 / LOAD PROJECTS
===================================== */

async function loadProjects() {

  const apiNote = document.getElementById("apiNote");

  if (apiNote) {
    apiNote.textContent = "Loading projects...";
  }

  try {

    const projectsUrl = new URL("data/projects.json", window.location.href);

    const response = await fetch(projectsUrl, {
      cache: "no-cache"
    });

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
   12 / LOAD NOTES
===================================== */

async function loadNotes() {

  const grid = document.getElementById("notesGrid");

  if (!grid) return;

  try {

    const response = await fetch("./data/notes.json", {
      cache: "no-cache"
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const notes = await response.json();

    if (!Array.isArray(notes)) {
      throw new Error("notes.json must contain an array.");
    }

    if (notes.length === 0) {

      grid.innerHTML = `
        <p class="loading">
          No notes available yet.
        </p>
      `;

      return;
    }

    grid.innerHTML = notes.map(note => `
      <article class="note-card">

        <div class="research-meta">
          <span>${note.category || "NOTE"}</span>
        </div>

        <h3>${note.title || ""}</h3>

        <p>${note.description || ""}</p>

      </article>
    `).join("");

    console.log("Notes loaded successfully:", notes);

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
   13 / SCROLL-TRIGGERED COUNTERS
===================================== */

function initializeCounters() {

  const statsSection = document.querySelector(".teaching-stats");

  if (!statsSection) {
    console.warn("Teaching stats section not found.");
    return;
  }

  const counters = statsSection.querySelectorAll(".counter");

  if (counters.length === 0) {
    console.warn("No counters found in teaching stats.");
    return;
  }

  const duration = 1800;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  counters.forEach(counter => {
    counter.textContent = "0";
  });

  function animateCounter(counter) {

    const target = Number(counter.dataset.target);

    if (!Number.isFinite(target)) return;

    if (prefersReducedMotion) {
      counter.textContent = target;
      return;
    }

    const startTime = performance.now();

    function updateCounter(currentTime) {

      const elapsed = currentTime - startTime;

      const progress = Math.min(elapsed / duration, 1);

      const easedProgress = 1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(target * easedProgress);

      counter.textContent = currentValue;

      if (progress < 1) {

        requestAnimationFrame(updateCounter);

      } else {

        counter.textContent = target;

      }

    }

    requestAnimationFrame(updateCounter);

  }

  const observer = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        counters.forEach(counter => {
          animateCounter(counter);
        });

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.35
  });

  observer.observe(statsSection);

}


/* =====================================
   14 / START
===================================== */

loadProjects();
loadNotes();
initializeCounters();
