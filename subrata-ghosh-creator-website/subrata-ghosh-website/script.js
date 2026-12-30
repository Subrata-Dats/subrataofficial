const STORAGE_KEY = "subrata_ghosh_contents_v1";
const USER_KEY = "subrata_ghosh_user_v1";
const THEME_KEY = "subrata_ghosh_theme_v1";

const DEFAULT_CONTENTS = [
  {
    id: "sample-1",
    title: "How to Grow on YouTube & Facebook Consistently",
    platform: "YouTube",
    format: "Video",
    target: "popular",
    description: "A complete walkthrough of content planning, audience retention, and smart video publishing.",
    image: "",
    link: "https://youtube.com",
    date: "2026-12-20"
  },
  {
    id: "sample-2",
    title: "60-Second Productivity Reel",
    platform: "Facebook",
    format: "Reel",
    target: "my",
    description: "Quick vertical reel showing three daily habits to save time and stay focused.",
    image: "",
    link: "https://facebook.com",
    date: "2026-12-22"
  },
  {
    id: "sample-3",
    title: "Creator Checklist for Every Upload",
    platform: "Facebook",
    format: "Text",
    target: "my",
    description: "Title clarity, clean thumbnail, strong first 5 seconds, engaging caption, and pinned comment.",
    image: "",
    link: "",
    date: "2026-12-24"
  },
  {
    id: "sample-4",
    title: "Morning Landscape — High-Res Photo",
    platform: "YouTube",
    format: "Photo",
    target: "popular",
    description: "High-resolution community post photo shared with subscribers.",
    image: "",
    link: "",
    date: "2026-12-26"
  }
];

const FB_LEADERS = [
  { name: "Top Follower #1", badge: "Top Fan • 98% engagement" },
  { name: "Top Follower #2", badge: "Active Commenter • 92% engagement" },
  { name: "Top Follower #3", badge: "Super Sharer • 87% engagement" }
];

const YT_LEADERS = [
  { name: "Top Subscriber #1", badge: "Regular Viewer • 97% engagement" },
  { name: "Top Subscriber #2", badge: "First Comment • 91% engagement" },
  { name: "Top Subscriber #3", badge: "Community Member • 86% engagement" }
];

let contents = loadContents();
let activePlatform = "all";
let activeFormat = "all";

function loadContents() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [...DEFAULT_CONTENTS];
  } catch {
    return [...DEFAULT_CONTENTS];
  }
}

function saveContents() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(contents));
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderCard(item) {
  const platClass = item.platform === "YouTube" ? "tag-yt" : "tag-fb";
  const thumb = item.image
    ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="content-thumb" />`
    : `<div class="content-thumb-placeholder">${escapeHtml(item.format)}</div>`;

  return `
    <article class="content-card">
      ${thumb}
      <div class="content-body">
        <div class="content-meta">
          <span class="tag ${platClass}">${escapeHtml(item.platform)}</span>
          <span class="tag tag-format">${escapeHtml(item.format)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <p>${escapeHtml(item.description.slice(0, 95))}${item.description.length > 95 ? "..." : ""}</p>
        <div class="content-actions">
          <button class="btn btn-outline" onclick="viewContent('${escapeHtml(item.id)}')">View</button>
          <span class="muted" style="font-size:0.8rem;">${escapeHtml(item.date)}</span>
        </div>
      </div>
    </article>
  `;
}

function renderAll() {
  document.getElementById("statTotal").textContent = contents.length;

  const latest = [...contents].reverse().slice(0, 6);
  document.getElementById("latestGrid").innerHTML = latest.map(renderCard).join("");

  const filteredMy = contents.filter((item) => {
    const matchPlat = activePlatform === "all" || item.platform === activePlatform;
    const matchFmt = activeFormat === "all" || item.format === activeFormat;
    return matchPlat && matchFmt;
  });
  document.getElementById("myContentsGrid").innerHTML = filteredMy.length
    ? filteredMy.map(renderCard).join("")
    : `<p class="muted">No matching content yet. Try another filter or upload new content.</p>`;

  const popular = contents.filter((item) => item.target === "popular");
  document.getElementById("popularGrid").innerHTML = popular.length
    ? popular.map(renderCard).join("")
    : `<p class="muted">No popular content added yet.</p>`;
}

function renderLeaderboards() {
  document.getElementById("fbLeaderboard").innerHTML = FB_LEADERS.map(
    (p, i) => `
      <li class="leaderboard-item">
        <span class="rank-badge">#${i + 1}</span>
        <span class="leader-name">${escapeHtml(p.name)}</span>
        <span class="leader-score">${escapeHtml(p.badge)}</span>
      </li>`
  ).join("");

  document.getElementById("ytLeaderboard").innerHTML = YT_LEADERS.map(
    (p, i) => `
      <li class="leaderboard-item">
        <span class="rank-badge">#${i + 1}</span>
        <span class="leader-name">${escapeHtml(p.name)}</span>
        <span class="leader-score">${escapeHtml(p.badge)}</span>
      </li>`
  ).join("");
}

function openUploadModal(target = "my") {
  document.getElementById("uploadTarget").value = target;
  document.getElementById("uploadModal").classList.add("open");
}

function openAuthModal() {
  document.getElementById("authModal").classList.add("open");
}

function closeModal(id) {
  document.getElementById(id).classList.remove("open");
}

function viewContent(id) {
  const item = contents.find((c) => c.id === id);
  if (!item) return;
  const imgHtml = item.image
    ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" class="view-img" />`
    : "";
  const linkHtml = item.link
    ? `<p style="margin-top:1rem;"><a class="btn btn-primary" href="${escapeHtml(item.link)}" target="_blank" rel="noopener">Open on ${escapeHtml(item.platform)}</a></p>`
    : "";
  document.getElementById("viewBody").innerHTML = `
    <div class="content-meta">
      <span class="tag ${item.platform === "YouTube" ? "tag-yt" : "tag-fb"}">${escapeHtml(item.platform)}</span>
      <span class="tag tag-format">${escapeHtml(item.format)}</span>
    </div>
    <h2>${escapeHtml(item.title)}</h2>
    <p class="muted" style="font-size:0.85rem;">Published: ${escapeHtml(item.date)}</p>
    ${imgHtml}
    <p style="margin-top:0.75rem; white-space:pre-line;">${escapeHtml(item.description)}</p>
    ${linkHtml}
  `;
  document.getElementById("viewModal").classList.add("open");
}

// Filters
document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const type = btn.dataset.filterType;
    const val = btn.dataset.value;
    document
      .querySelectorAll(`.filter-btn[data-filter-type="${type}"]`)
      .forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    if (type === "platform") activePlatform = val;
    if (type === "format") activeFormat = val;
    renderAll();
  });
});

// Upload Form
document.getElementById("uploadForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fileInput = document.getElementById("uploadFile");
  const urlInput = document.getElementById("uploadUrl").value.trim();

  const finalize = (imgSrc) => {
    const newItem = {
      id: "item-" + Date.now(),
      target: document.getElementById("uploadTarget").value,
      title: document.getElementById("uploadTitle").value.trim(),
      platform: document.getElementById("uploadPlatform").value,
      format: document.getElementById("uploadFormat").value,
      description: document.getElementById("uploadDesc").value.trim(),
      image: imgSrc,
      link: document.getElementById("uploadLink").value.trim(),
      date: new Date().toISOString().slice(0, 10)
    };
    contents.push(newItem);
    saveContents();
    renderAll();
    e.target.reset();
    closeModal("uploadModal");
  };

  if (fileInput.files && fileInput.files[0]) {
    const reader = new FileReader();
    reader.onload = () => finalize(reader.result);
    reader.readAsDataURL(fileInput.files[0]);
  } else {
    finalize(urlInput);
  }
});

// Sign In Form
function updateAuthButton() {
  const user = JSON.parse(localStorage.getItem(USER_KEY) || "null");
  const btn = document.getElementById("authBtn");
  if (user && user.name) {
    btn.textContent = user.name.split(" ")[0];
    btn.title = "Signed in as " + user.name;
  } else {
    btn.textContent = "Sign In";
  }
}

document.getElementById("authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const user = {
    name: document.getElementById("authName").value.trim(),
    email: document.getElementById("authEmail").value.trim()
  };
  localStorage.setItem(USER_KEY, JSON.stringify(user));
  updateAuthButton();
  closeModal("authModal");
});

// Theme Toggle
const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
document.documentElement.setAttribute("data-theme", savedTheme);

document.getElementById("themeToggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
});

// Mobile Menu
document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("open");
});

// Init
document.getElementById("year").textContent = new Date().getFullYear();
updateAuthButton();
renderLeaderboards();
renderAll();
