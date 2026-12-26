
const GITHUB_USER = "rosaraad";

const CATEGORIES = [
  {
    name: "ai",
    topics: ["ai-development", "ai-developement"]
  },
  {
    name: "web",
    topics: ["web-development", "web-developement"]
  },
  {
    name: "game",
    topics: ["game-development", "game-developement"]
  }
];

const PROJECTS_PER_CATEGORY = 4;
const API_URL = "https://api.github.com";

async function githubRequest(url) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "X-GitHub-Api-Version": "2022-11-28"
    }
  });

  if (!response.ok) {
    throw new Error(
      `GitHub API error: ${response.status} - ${url}`
    );
  }

  return response.json();
}

async function getRepositories() {
  const repositories = [];

  let page = 1;
  let result = [];

  do {
    result = await githubRequest(
      `${API_URL}/users/${GITHUB_USER}/repos?per_page=100&page=${page}&sort=updated`
    );

    repositories.push(...result);
    page++;

  } while (result.length === 100);

  return repositories;
}

async function getDemoImage(repo) {
  const url =
    `${API_URL}/repos/${repo.full_name}/git/trees/` +
    `${encodeURIComponent(repo.default_branch)}?recursive=1`;

  try {
    const data = await githubRequest(url);

    const image = data.tree.find(file =>
      file.type === "blob" &&
      file.path.split("/").pop().toLowerCase() === "demo.gif"
    );

    if (!image) return null;

    const branch = encodeURIComponent(repo.default_branch);

    const path = image.path
      .split("/")
      .map(part => encodeURIComponent(part))
      .join("/");

    return `https://raw.githubusercontent.com/${repo.full_name}/${branch}/${path}`;

  } catch (error) {
    console.log(`Could not find demo.gif: ${repo.name}`);
    return null;
  }
}

function getTopProjects(repositories, category) {
  return repositories
    .filter(repo => {
      if (repo.fork || repo.archived) return false;

      if (repo.name === "personal-website") return false;
      if (repo.name === `${GITHUB_USER}.github.io`) return false;

      const repoTopics = repo.topics || [];

      return category.topics.some(topic =>
        repoTopics.includes(topic)
      );
    })
    .sort((a, b) => {
      if (b.stargazers_count !== a.stargazers_count) {
        return b.stargazers_count - a.stargazers_count;
      }

      return new Date(b.pushed_at) - new Date(a.pushed_at);
    })
    .slice(0, PROJECTS_PER_CATEGORY);
}

async function createProjectData(repo) {
  const image = await getDemoImage(repo);

  let website = (repo.homepage || "").trim();

  if (
    website &&
    !website.startsWith("http://") &&
    !website.startsWith("https://")
  ) {
    website = `https://${website}`;
  }

  return {
    name: repo.name.replace(/[-_]/g, " "),
    description: repo.description || "",
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
    github: repo.html_url,
    website,
    image
  };
}

async function main() {
  if (!process.env.GITHUB_TOKEN) {
    throw new Error("GITHUB_TOKEN is missing.");
  }

  console.log("Getting GitHub repositories...");

  const repositories = await getRepositories();

  console.log(`Found ${repositories.length} repositories.`);

  const projects = {};

  for (const category of CATEGORIES) {
    console.log(`\nUpdating ${category.name} projects...`);

    const selected = getTopProjects(repositories, category);

    if (selected.length < PROJECTS_PER_CATEGORY) {
      console.warn(
        `Warning: Only ${selected.length} projects found for ${category.name}. Expected ${PROJECTS_PER_CATEGORY}.`
      );
    }

    projects[category.name] = await Promise.all(
      selected.map(repo => createProjectData(repo))
    );

    console.log(
      `${projects[category.name].length} ${category.name} projects selected.`
    );
  }

  projects.updatedAt = new Date().toISOString();

  const { writeFile } = await import("node:fs/promises");

  await writeFile(
    new URL("../projects.json", import.meta.url),
    JSON.stringify(projects, null, 2)
  );

  console.log("\nprojects.json updated successfully!");
}

main().catch(error => {
  console.error("Failed to update projects:", error);
  process.exit(1);
});
