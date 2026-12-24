(() => {
  const STORAGE_KEY = "saved_folders_v1";

  const TRACK_ACCENTS = {
    Hardware: "#1f8a5b",
    Software: "#168bff",
    AI: "#c26d04",
  };

  const PROJECT_MEDIA = {
    "pr-hw1": [
      { src: "assets/project-desk-node-hero.jpg", caption: "Front enclosure and OLED readout" },
      { src: "assets/project-desk-node-detail.jpg", caption: "Internal PCB and sensor module" },
    ],
    "pr-hw2": [
      { src: "assets/project-desk-node-detail.jpg", caption: "PCB and switch layout reference" },
      { src: "assets/project-desk-node-hero.jpg", caption: "Matte enclosure finish reference" },
    ],
    "pr-hw3": [
      { src: "assets/project-desk-node-detail.jpg", caption: "Driver board and dimming stage" },
      { src: "assets/project-desk-node-hero.jpg", caption: "Anodized hardware housing study" },
    ],
    "pr-sw1": [
      { src: "assets/project-software-hero.jpg", caption: "Workspace preview on desk" },
    ],
    "pr-sw2": [
      { src: "assets/project-software-hero.jpg", caption: "Terminal and notes workflow" },
    ],
    "pr-sw3": [
      { src: "assets/project-software-hero.jpg", caption: "Grid interface environment" },
    ],
    "pr-ai1": [
      { src: "assets/project-ai-hero.jpg", caption: "Layered document summary concept" },
    ],
    "pr-ai2": [
      { src: "assets/project-ai-hero.jpg", caption: "Visual review workflow concept" },
    ],
    "pr-ai3": [
      { src: "assets/project-ai-hero.jpg", caption: "Knowledge distillation concept" },
    ],
  };

  const FALLBACK_PROJECTS = [
    {
      id: "pr-hw1",
      track: "Hardware",
      status: "Prototype",
      title: "Desk Air & Focus Node",
      summary: "Compact sensor unit showing room temperature, humidity, and CO₂ on a crisp OLED strip",
      body: "Built to sit quietly beneath a monitor and surface a clear readout when room air feels stale during long desk sessions.",
      highlights: ["Low-power sensor polling loop", "High-contrast mini OLED status view", "Snap-fit enclosure layout"],
      tags: ["ESP32", "SCD41", "OLED"],
      starred: true,
      date: "Dec 20",
    },
    {
      id: "pr-hw2",
      track: "Hardware",
      status: "Build",
      title: "Macro Shortcut Pad",
      summary: "6-key mechanical keypad with a rotary dial for volume, tabs, and terminal scripts",
      body: "A pocket-sized desk controller programmable per app so repetitive actions stay one tap away without cluttering the screen.",
      highlights: ["Hot-swap mechanical switches", "Detented rotary encoder dial", "Layered keymaps for code and media"],
      tags: ["RP2040", "QMK", "3D Print"],
      starred: false,
      date: "Dec 12",
    },
    {
      id: "pr-hw3",
      track: "Hardware",
      status: "Concept",
      title: "Warm Lamp PWM Dimmer",
      summary: "Touch-capacitive desk lamp controller with smooth warm fade presets",
      body: "Designed for late-night reading and work with flicker-free dimming and a single touch bar along the base.",
      highlights: ["Capacitive touch slide control", "Smooth logarithmic fade curve", "Over-current protected driver stage"],
      tags: ["STM32", "MOSFET", "PWM"],
      starred: false,
      date: "Dec 4",
    },
    {
      id: "pr-sw1",
      track: "Software",
      status: "Active",
      title: "Saved Folder Workspace",
      summary: "Tactile graph-paper portfolio organizing About me, Blog, Monster collection, and Projects",
      body: "This workspace — built without frameworks using container queries, custom SVG artwork, and local persistence.",
      highlights: ["Responsive 2-to-3 column folder grid", "In-page zine, blog reader, and project tracks", "Offline-ready localStorage state"],
      tags: ["HTML", "CSS", "JavaScript"],
      starred: true,
      date: "Dec 23",
    },
    {
      id: "pr-sw2",
      track: "Software",
      status: "Shipped",
      title: "Quick Note CLI",
      summary: "Fast terminal scratchpad for saving timestamped markdown notes and fuzzy search",
      body: "Captures stray ideas in one line directly from the shell and keeps everything in plain markdown files.",
      highlights: ["Instant append with ISO timestamps", "Tag-based local search", "Zero external database setup"],
      tags: ["Node.js", "Markdown", "CLI"],
      starred: false,
      date: "Dec 15",
    },
    {
      id: "pr-sw3",
      track: "Software",
      status: "Prototype",
      title: "Habit Streak Board",
      summary: "Minimal weekly tracker focused on calm dots instead of noisy notifications",
      body: "A single-screen checklist built to make small daily routines visible at a glance without gamified clutter.",
      highlights: ["Keyboard-first daily check-in", "Clean 7-day dot matrix view", "Exportable JSON backup"],
      tags: ["React", "TypeScript", "Storage"],
      starred: false,
      date: "Dec 7",
    },
    {
      id: "pr-ai1",
      track: "AI",
      status: "Active",
      title: "Local Doc Summarizer",
      summary: "Private script that reads PDFs offline and pulls concise bullet takeaways",
      body: "Runs locally against lightweight models so study handouts and technical manuals never leave the machine.",
      highlights: ["Chunked page-by-page extraction", "Structured summary and action-item output", "Runs completely offline"],
      tags: ["Python", "Ollama", "PDF"],
      starred: true,
      date: "Dec 21",
    },
    {
      id: "pr-ai2",
      track: "AI",
      status: "Prototype",
      title: "Screenshot UI Critic",
      summary: "Vision workflow reviewing spacing rhythm, text contrast, and visual hierarchy",
      body: "Feeds interface captures into a structured rubric to flag uneven padding, low-contrast captions, and crowded chrome.",
      highlights: ["Pass-by-pass visual checklist", "Actionable CSS fix suggestions", "Repeatable JSON report schema"],
      tags: ["Vision", "Prompting", "JSON"],
      starred: false,
      date: "Dec 14",
    },
    {
      id: "pr-ai3",
      track: "AI",
      status: "Concept",
      title: "Study Flashcard Builder",
      summary: "Turns rough lecture notes into short Q&A review cards sorted by topic",
      body: "Filters noisy outlines into crisp spaced-repetition prompts exportable straight into markdown decks.",
      highlights: ["Automatic concept grouping", "Concise single-fact answers", "Markdown and CSV deck export"],
      tags: ["TypeScript", "LLM", "Markdown"],
      starred: false,
      date: "Dec 2",
    },
  ];

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(raw) {
    try {
      const parsed = new URL(raw);
      return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : null;
    } catch {
      return null;
    }
  }

  function loadProjectsFolder() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { folders: null, projects: structuredClone(FALLBACK_PROJECTS) };
      const folders = JSON.parse(raw);
      if (!Array.isArray(folders)) return { folders: null, projects: structuredClone(FALLBACK_PROJECTS) };
      const projFolder = folders.find((f) => f && f.id === "projects");
      if (!projFolder || !Array.isArray(projFolder.items)) {
        return { folders, projects: structuredClone(FALLBACK_PROJECTS) };
      }
      return { folders, projects: projFolder.items };
    } catch {
      return { folders: null, projects: structuredClone(FALLBACK_PROJECTS) };
    }
  }

  function fallbackMediaForTrack(track) {
    if (track === "Hardware") return [{ src: "assets/project-desk-node-hero.jpg", caption: "Hardware studio view" }];
    if (track === "AI") return [{ src: "assets/project-ai-hero.jpg", caption: "AI workflow visual" }];
    return [{ src: "assets/project-software-hero.jpg", caption: "Software workspace visual" }];
  }

  const store = loadProjectsFolder();
  const params = new URLSearchParams(location.search);
  const requestedId = params.get("id");
  const idx = Math.max(0, store.projects.findIndex((p) => p.id === requestedId));
  const project = store.projects[idx] || FALLBACK_PROJECTS[0];
  const prev = idx > 0 ? store.projects[idx - 1] : null;
  const next = idx < store.projects.length - 1 ? store.projects[idx + 1] : null;
  const track = project.track || "Software";
  const accent = TRACK_ACCENTS[track] || "#168bff";
  const mediaList = PROJECT_MEDIA[project.id] || fallbackMediaForTrack(track);
  const [heroMedia, detailMedia] = mediaList;

  document.title = `${project.title} — Projects`;
  document.documentElement.style.setProperty("--accent", accent);
  document.getElementById("top-track-label").textContent = track;

  const starBtn = document.getElementById("star-project-btn");
  function syncStar() {
    const active = Boolean(project.starred);
    starBtn.classList.toggle("is-starred", active);
    starBtn.setAttribute("aria-pressed", String(active));
    starBtn.querySelector("svg").setAttribute("fill", active ? "currentColor" : "none");
  }
  syncStar();

  starBtn.addEventListener("click", () => {
    project.starred = !project.starred;
    syncStar();
    if (store.folders) {
      const folder = store.folders.find((f) => f && f.id === "projects");
      const target = folder && folder.items.find((i) => i.id === project.id);
      if (target) {
        target.starred = project.starred;
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(store.folders));
        } catch {
          // Ignore storage quota errors
        }
      }
    }
  });

  const tags = Array.isArray(project.tags) ? project.tags : [];
  const highlights = Array.isArray(project.highlights) ? project.highlights : [];
  const validUrl = project.url ? safeUrl(project.url) : null;
  const cleanSummary = String(project.summary || project.body || "").replace(/\.$/, "");
  const root = document.getElementById("project-root");

  const highlightsHtml =
    highlights.length > 0
      ? `<div>
          <p class="section-label">Key highlights</p>
          <ul class="highlights-list">
            ${highlights
              .map(
                (h, i) => `
              <li>
                <span class="highlight-num">${String(i + 1).padStart(2, "0")}</span>
                <span>${escapeHtml(h)}</span>
              </li>`
              )
              .join("")}
          </ul>
        </div>`
      : "";

  const overviewHtml = `
    <div>
      <p class="section-label">Overview</p>
      <p class="overview-copy">${escapeHtml(project.body || project.summary || "")}</p>
    </div>`;

  root.innerHTML = `
    <section class="hero-split">
      <div class="hero-copy">
        <div class="hero-eyebrow">
          <span class="eyebrow-status">${escapeHtml(project.status || "Active")}</span>
          <span>·</span>
          <span>${escapeHtml(project.date || "Dec 2026")}</span>
        </div>
        <h1 class="project-title">${escapeHtml(project.title)}</h1>
        <p class="project-lead">${escapeHtml(cleanSummary)}</p>

        ${
          tags.length > 0
            ? `<div class="stack-tags" aria-label="Stack and parts">
                ${tags.map((t) => `<span class="stack-tag">${escapeHtml(t)}</span>`).join("")}
              </div>`
            : ""
        }

        <div class="hero-meta-row">
          ${validUrl ? `<a class="hero-link" href="${escapeHtml(validUrl)}" target="_blank" rel="noopener noreferrer">Open project</a>` : ""}
          <div class="hero-spec-inline">
            <div class="hero-spec-item">
              <span class="spec-key">Index</span>
              <span class="spec-val">${String(idx + 1).padStart(2, "0")} / ${String(store.projects.length).padStart(2, "0")}</span>
            </div>
            <div class="hero-spec-item">
              <span class="spec-key">Images</span>
              <span class="spec-val">${mediaList.length}</span>
            </div>
          </div>
        </div>
      </div>

      <figure class="hero-figure">
        <button type="button" class="media-btn" data-zoom-src="${escapeHtml(heroMedia.src)}" data-zoom-caption="${escapeHtml(heroMedia.caption)}" aria-label="Expand image">
          <img src="${escapeHtml(heroMedia.src)}" alt="${escapeHtml(project.title)} — ${escapeHtml(heroMedia.caption)}">
        </button>
        <figcaption class="media-caption">
          <span>${escapeHtml(heroMedia.caption)}</span>
          <span class="media-caption-action">Expand</span>
        </figcaption>
      </figure>
    </section>

    <section class="details-band ${detailMedia ? "has-detail-media" : "no-detail-media"}">
      ${
        detailMedia
          ? `<figure class="detail-figure">
              <button type="button" class="media-btn" data-zoom-src="${escapeHtml(detailMedia.src)}" data-zoom-caption="${escapeHtml(detailMedia.caption)}" aria-label="Expand detail image">
                <img src="${escapeHtml(detailMedia.src)}" alt="${escapeHtml(project.title)} — ${escapeHtml(detailMedia.caption)}">
              </button>
              <figcaption class="media-caption">
                <span>${escapeHtml(detailMedia.caption)}</span>
                <span class="media-caption-action">Expand</span>
              </figcaption>
            </figure>
            <div class="detail-text-col">
              ${overviewHtml}
              ${highlightsHtml}
            </div>`
          : `${overviewHtml}${highlightsHtml}`
      }
    </section>

    ${
      prev || next
        ? `<nav class="pager" aria-label="Project navigation">
            ${
              prev
                ? `<a class="pager-link" href="project.html?id=${encodeURIComponent(prev.id)}">
                    <span class="pager-dir">← Previous</span>
                    <span class="pager-title">${escapeHtml(prev.title)}</span>
                  </a>`
                : ""
            }
            ${
              next
                ? `<a class="pager-link is-next" href="project.html?id=${encodeURIComponent(next.id)}">
                    <span class="pager-dir">Next →</span>
                    <span class="pager-title">${escapeHtml(next.title)}</span>
                  </a>`
                : ""
            }
          </nav>`
        : ""
    }
  `;

  // Lightbox zoom
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  function openLightbox(src, caption) {
    lightboxImg.src = src;
    lightboxImg.alt = caption || project.title;
    lightboxCaption.textContent = caption || "";
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  root.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-zoom-src]");
    if (trigger) openLightbox(trigger.dataset.zoomSrc, trigger.dataset.zoomCaption);
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !lightbox.hidden) closeLightbox();
  });
})();
