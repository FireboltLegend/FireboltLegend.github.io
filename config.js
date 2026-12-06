// ============================================================
// SITE CONFIGURATION
// Edit these values to configure your admin panel.
// DO NOT commit your GitHub token to a public repository.
// Instead, enter it each session when prompted by the admin panel.
// ============================================================

const SITE_CONFIG = {
  // GitHub repo settings — update these to match your repo
  github: {
    owner: "FireboltLegend",            // Your GitHub username
    repo: "FireboltLegend.github.io",   // Your repo name
    branch: "main",                     // Branch to commit to (usually "main" or "master")
    dataFile: "data.json"               // Path to data file in repo
  },

  // Admin panel password — change this to your desired password
  // The GitHub token is entered per-session and never stored
  adminPassword: "Civ6!StarWars",

  // Site info
  site: {
    title: "Abbas Khawaja",
    url: "https://fireboltlegend.github.io"
  }
};
