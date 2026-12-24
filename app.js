(() => {
  const STORAGE_KEY = "saved_folders_v1";
  const PROFILE_KEY = "about_me_profile_v2";
  const ABOUT_VERSION_KEY = "about_me_version";
  const ABOUT_VERSION = "v2";
  const GEAR_VERSION_KEY = "gear_version";
  const GEAR_VERSION = "v4";
  const MONSTER_VERSION_KEY = "monster_version";
  const MONSTER_VERSION = "v2";

  const DEFAULT_PROFILE = {
    name: "Jenish",
    role: "Developer · Freelancer · Technology Enthusiast",
    bio: "I'm a developer who enjoys turning ideas into functional digital experiences. I work on websites, mobile applications, and software projects, exploring new technologies and finding better ways to build things.",
    building: "Websites & Mobile Apps",
    exploring: "AI & Emerging Technologies",
    creating: "Digital Products & Experiences",
    learning: "Design, Development & Business",
  };

  const PALETTE = [
    { id: "yellow", label: "Yellow", color: "#ffd51a", back: "#e2b500" },
    { id: "blue", label: "Blue", color: "#168bff", back: "#0e6fd1" },
    { id: "orange", label: "Orange", color: "#ff9a16", back: "#d67a04" },
    { id: "lavender", label: "Lavender", color: "#d4bdee", back: "#b499d4" },
    { id: "coral", label: "Coral", color: "#ff5d64", back: "#d8434a" },
    { id: "mint", label: "Mint", color: "#12d684", back: "#0cb26b" },
    { id: "charcoal", label: "Charcoal", color: "#1e221f", back: "#111412", dark: true },
    { id: "slate", label: "Slate", color: "#b6bec9", back: "#8e97a4" },
    { id: "sage", label: "Sage", color: "#a8c6a2", back: "#83a67d" },
  ];

  const MONSTER_CLAW_PATHS = `
    <path d="M16 26 L23 19 L33 17 L37 21 L33 24 L35 37 L36 53 L35 69 L33 84 L29 73 L28 57 L26 41 L24 28 L19 28 Z"/>
    <path d="M40 19 L48 12 L58 15 L55 20 L58 34 L58 52 L55 71 L51 89 L47 75 L46 55 L46 36 L44 23 L40 22 Z"/>
    <path d="M62 23 L70 16 L84 19 L79 24 L80 37 L78 53 L74 68 L68 82 L67 68 L68 50 L68 35 L66 25 L62 25 Z"/>`;

  const MONSTER_FOLDER = {
    id: "monster-drinks",
    name: "Monster drinks",
    color: "#1e221f",
    backColor: "#111412",
    dark: true,
    tabSide: "left",
    art: "monster",
    items: [
      {
        id: "m1",
        type: "photo",
        title: "Original Green",
        body: "Classic sweet-tart citrus energy, crisp ice cold",
        image: "https://web-assests.monsterenergy.com/mnst/86be6554-4e12-435b-b8d0-bc492e68e436.png",
        color: "#162014",
        icon: "can",
        canColor: "#202420",
        accent: "#95d600",
        starred: true,
        date: "Flavor 01",
      },
      {
        id: "m2",
        type: "photo",
        title: "Zero Ultra (White)",
        body: "Zero sugar with a light, crisp citrus finish",
        image: "https://web-assests.monsterenergy.com/mnst/5587a01b-3c83-42f7-a741-b29a1d534409.png",
        color: "#eef0f2",
        icon: "can",
        canColor: "#f4f5f6",
        accent: "#9aa2ab",
        starred: true,
        date: "Flavor 02",
      },
      {
        id: "m3",
        type: "photo",
        title: "Pipeline Punch",
        body: "Passion fruit, orange, and guava juice blend",
        image: "https://web-assests.monsterenergy.com/mnst/6aa8ff45-fcd8-4c9d-b2b2-d15a69a1d465.png",
        color: "#ffd6df",
        icon: "can",
        canColor: "#ff7e98",
        accent: "#22b8cf",
        starred: true,
        date: "Flavor 03",
      },
      {
        id: "m4",
        type: "photo",
        title: "Mango Loco",
        body: "Sweet exotic mango juice with bright punch",
        image: "https://web-assests.monsterenergy.com/mnst/5341076e-772d-4b84-9e4c-78bc9ec23b85.png",
        color: "#d4eef7",
        icon: "can",
        canColor: "#1b9ac2",
        accent: "#ff8c24",
        starred: false,
        date: "Flavor 04",
      },
      {
        id: "m5",
        type: "photo",
        title: "Ultra Paradise",
        body: "Kiwi, lime, and a hint of cucumber",
        image: "https://web-assests.monsterenergy.com/mnst/bc17ca83-d4e3-4c5d-a8ad-414bc3e1b2d8.png",
        color: "#e2f5c9",
        icon: "can",
        canColor: "#8ed832",
        accent: "#1f5a20",
        starred: false,
        date: "Flavor 05",
      },
      {
        id: "m6",
        type: "photo",
        title: "Ultra Violet",
        body: "Crisp citrus-grape zero-sugar flavor",
        image: "https://web-assests.monsterenergy.com/mnst/7e5ab5c3-07a2-402b-ad77-d13458d0b73e.png",
        color: "#e9dff5",
        icon: "can",
        canColor: "#7c52b3",
        accent: "#f0e6ff",
        starred: false,
        date: "Flavor 06",
      },
      {
        id: "m7",
        type: "photo",
        title: "Pacific Punch",
        body: "Classic fruit punch with apple, cherry, and citrus",
        image: "https://web-assests.monsterenergy.com/mnst/52ec68fb-cd25-4cbb-9bf0-5f38931e5875.png",
        color: "#f5e3d8",
        icon: "can",
        canColor: "#c83b32",
        accent: "#f5e8c8",
        starred: false,
        date: "Flavor 07",
      },
      {
        id: "m8",
        type: "photo",
        title: "Ultra Peachy Keen",
        body: "Bright zero-sugar sweet peach flavor",
        image: "https://web-assests.monsterenergy.com/mnst/38a1d9c7-b926-41a6-a0cd-5020b83da8e9.png",
        color: "#ffe4d1",
        icon: "can",
        canColor: "#f78a52",
        accent: "#fff1e6",
        starred: false,
        date: "Flavor 08",
      },
    ],
  };

  const ABOUT_FOLDER = {
    id: "about-me",
    name: "About me",
    color: "#ffd51a",
    backColor: "#e2b500",
    tabSide: "right",
    art: "about",
    items: [
      {
        id: "ab1",
        type: "note",
        title: "A little about my journey",
        kicker: "Essay",
        pullquote: "I'd rather build something, learn from it, and improve than wait for the perfect idea.",
        body: "I'm a developer who enjoys turning ideas into functional digital experiences. I work on websites, mobile applications, and software projects, exploring new technologies and finding better ways to build things.\n\nI enjoy experimenting, learning by doing, and working on projects that challenge me to think differently. For me, building something is just as much about the process as the final result.",
        starred: true,
        date: "Dec 23",
      },
      {
        id: "ab2",
        type: "note",
        title: "Things I'm currently building",
        kicker: "Building",
        body: "Websites & Mobile Apps\nDigital Products & Experiences\n\nFocused on turning random ideas into real projects through experimentation and steady iteration.",
        starred: true,
        date: "Dec 18",
      },
      {
        id: "ab3",
        type: "note",
        title: "Why I enjoy creating things",
        kicker: "Notes",
        body: "For me, building something is just as much about the process as the final result. I enjoy working on projects that challenge me to think differently.\n\nI'd rather build something, learn from it, and improve than wait for the perfect idea.",
        starred: false,
        date: "Dec 12",
      },
      {
        id: "ab4",
        type: "note",
        title: "Ideas I'm exploring",
        kicker: "Exploring",
        body: "AI & Emerging Technologies\nUI/UX and interactive web experiences\nTurning random ideas into real projects",
        starred: false,
        date: "Dec 6",
      },
      {
        id: "ab5",
        type: "note",
        title: "Things I want to learn next",
        kicker: "Learning",
        body: "Reading about technology and startups\nExploring new tools and ideas\nDesign, Development & Business",
        starred: false,
        date: "Nov 29",
      },
    ],
  };

  const BLOG_FOLDER = {
    id: "blog",
    name: "Blog",
    color: "#168bff",
    backColor: "#0e6fd1",
    tabSide: "left",
    art: "blog",
    items: [
      {
        id: "bl1",
        type: "note",
        topic: "Design",
        cover: "grid-folders",
        title: "Designing interfaces that feel physical",
        summary: "Why flat paper textures, real tabs, and calm graph grids age better than glossy effects",
        quote: "When the chrome steps back, a single tactile detail carries the entire mood of a page.",
        body: "Most apps feel interchangeable because every card, button, and background competes for attention at the same volume. Gradients sit on top of gradients, borders glow, and nothing feels grounded.\n\nA physical desk works differently. The graph paper stays quiet, folders hold crisp color only on their face, and small details like a torn strip of tape or a fanned corner tell you immediately where you are.\n\nWhen building small personal tools, borrowing one honest constraint from paper — fixed margins, clear tabs, real counts — solves half the visual design before you pick a second font.",
        starred: true,
        date: "Dec 23",
      },
      {
        id: "bl2",
        type: "note",
        topic: "Code",
        cover: "terminal-grid",
        title: "Why vanilla HTML and CSS still win for small tools",
        summary: "Zero build steps, instant reloads, and container queries that scale every card cleanly",
        code: ".folder {\n  width: 100%;\n  aspect-ratio: 156 / 132;\n  container-type: inline-size;\n}\n\n.folder-name {\n  font-size: clamp(13px, 8.8cqw, 20px);\n}",
        body: "For a personal workspace with a handful of interactive views, skipping a framework removes hundreds of megabytes of ceremony. One HTML file, one stylesheet, and one small script open anywhere and stay fast on every device.\n\nModern CSS already covers the layout features people used to install libraries for. Container queries let each folder card scale its tabs, peeking snapshots, and typography proportionally from a narrow phone to a wide desktop screen.",
        starred: true,
        date: "Dec 19",
      },
      {
        id: "bl3",
        type: "note",
        topic: "Space",
        cover: "earth-orbit",
        title: "Watching the terminator line from orbit",
        summary: "The thin twilight band where day slips into night across Earth's curved horizon",
        quote: "At orbital speed, sunset is not a slow fade — it is a sharp geometry moving across clouds.",
        body: "Photos from low Earth orbit always draw my eye to the same strip: the terminator line separating bright cloud tops from deep shadow. It makes the atmosphere look impossibly thin.\n\nThere is a useful lesson in that contrast for UI work too. A tiny band of bright light next to deep quiet space feels far more dramatic than filling the whole frame with neon.",
        starred: false,
        date: "Dec 14",
      },
      {
        id: "bl4",
        type: "note",
        topic: "Life",
        cover: "desk-notes",
        title: "Keeping a digital desk instead of another feed",
        summary: "Collecting references in quiet folders beats scrolling an endless algorithmic timeline",
        body: "Feeds optimize for novelty, which means the things you actually loved yesterday get buried under fifty new posts by morning. Folders do the opposite: they reward returning.\n\nEvery folder on this page holds something I genuinely want to see again — notes about how I work, cans from my Monster collection, and small essays written slowly.",
        starred: false,
        date: "Dec 10",
      },
      {
        id: "bl5",
        type: "note",
        topic: "Design",
        cover: "color-swatches",
        title: "Color contrast on bright surfaces",
        summary: "Pairing saturated folder faces with crisp dark ink so every count stays legible",
        body: "Bright yellow, mint green, and electric blue look great as solid shapes, yet faint grey text disappears over them almost instantly. Dark ink near solid charcoal keeps titles sharp without darkening the cheerful colors.\n\nWhenever a folder shifts to a dark matte color like the Monster collection card, swapping cleanly to warm off-white text preserves the same effortless readability.",
        starred: false,
        date: "Dec 5",
      },
      {
        id: "bl6",
        type: "note",
        topic: "Notes",
        cover: "dot-rhythm",
        title: "Small rituals for finishing side projects",
        summary: "Trim the wishlist, fix the layout math first, and ship one clear flow per session",
        body: "Side projects rarely stall because the idea is hard. They stall because every small screen turns into a ten-feature roadmap.\n\nPicking one concrete finish line per sitting — one folder view, one working modal, one responsive pass — turns scattered evenings into something you can actually open and click through.",
        starred: false,
        date: "Nov 29",
      },
    ],
  };

  const PROJECTS_FOLDER = {
    id: "projects",
    name: "Projects",
    color: "#ff9a16",
    backColor: "#d67a04",
    tabSide: "right",
    art: "projects",
    items: [
      {
        id: "pr-hw1",
        type: "note",
        track: "Hardware",
        status: "Prototype",
        title: "Desk Air & Focus Node",
        summary: "Compact sensor unit showing room temperature, humidity, and CO₂ on a crisp OLED strip",
        body: "Built to sit quietly beneath a monitor and surface a gentle cue when room air feels stale during long desk sessions.",
        highlights: ["Low-power sensor polling loop", "High-contrast mini OLED status view", "Snap-fit enclosure layout"],
        tags: ["ESP32", "SCD41", "OLED"],
        starred: true,
        date: "Dec 20",
      },
      {
        id: "pr-hw2",
        type: "note",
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
        type: "note",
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
        type: "note",
        track: "Software",
        status: "Active",
        title: "Saved Folder Workspace",
        summary: "Tactile graph-paper portfolio organizing About me, Blog, Monster collection, and Projects",
        body: "This very workspace — built without frameworks using container queries, custom SVG artwork, and local persistence.",
        highlights: ["Responsive 2-to-3 column folder grid", "In-page zine, blog reader, and project tracks", "Offline-ready localStorage state"],
        tags: ["HTML", "CSS", "JavaScript"],
        starred: true,
        date: "Dec 23",
      },
      {
        id: "pr-sw2",
        type: "note",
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
        type: "note",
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
        type: "note",
        track: "AI",
        status: "Active",
        title: "Local Doc Summarizer",
        summary: "Private script that reads PDFs offline and pulls concise bullet takeaways",
        body: "Runs locally against lightweight models so study handouts and technical manuals never leave the machine.",
        highlights: ["Chunked page-by-page extraction", "Structured summary & action-item output", "Runs completely offline"],
        tags: ["Python", "Ollama", "PDF"],
        starred: true,
        date: "Dec 21",
      },
      {
        id: "pr-ai2",
        type: "note",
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
        type: "note",
        track: "AI",
        status: "Concept",
        title: "Study Flashcard Builder",
        summary: "Turns rough lecture notes into short Q&A review cards sorted by topic",
        body: "Filters noisy outlines into crisp spaced-repetition prompts exportable straight into markdown decks.",
        highlights: ["Automatic concept grouping", "Concise single-fact answers", "Markdown & CSV deck export"],
        tags: ["TypeScript", "LLM", "Markdown"],
        starred: false,
        date: "Dec 2",
      },
    ],
  };

  const GEAR_FOLDER = {
    id: "gear",
    name: "My gear",
    color: "#d4bdee",
    backColor: "#b499d4",
    tabSide: "right",
    art: "gear",
    items: [
      {
        id: "g1",
        type: "link",
        category: "Desk",
        image: "https://cdsassets.apple.com/live/SZLF0YNV/images/sp/111883_macbookair.png",
        fallbackImage: "assets/gear-macbook.jpg",
        title: "MacBook Air M1",
        body: "Primary laptop for coding, web builds, and everyday work",
        spec: "Apple M1 · Space Grey",
        url: "https://www.amazon.in/s?k=MacBook+Air+M1",
        starred: true,
        date: "Dec 23",
      },
      {
        id: "g2",
        type: "link",
        category: "Desk",
        image: "assets/gear-mouse.jpg",
        fallbackImage: "assets/gear-mouse.jpg",
        title: "2.4GHz Wireless Gaming Mouse",
        body: "Wireless optical gaming mouse with USB receiver in red and black for PC",
        spec: "2.4GHz · USB Receiver · C8K0",
        url: "https://www.amazon.in/s?k=2.4Ghz+Wireless+Optical+Gaming+Mouse+Red+Black+USB+Receiver+C8K0",
        starred: true,
        date: "Dec 23",
      },
      {
        id: "g3",
        type: "link",
        category: "Desk",
        image: "https://cybeart.in/cdn/shop/files/01-akula-65-signature-gaming-keyboard-01.webp?v=1794405113",
        fallbackImage: "assets/gear-keyboard.jpg",
        title: "CYBEART Akula 65",
        body: "67-key compact wireless mechanical keyboard with tri-mode Bluetooth 5.1, 2.4GHz, wired, hot-swappable RGB, pre-lubed linear switches, double-shot PBT keycaps, and 4000mAh battery",
        spec: "Tri-mode · 67 keys · 4000mAh",
        url: "https://cybeart.in",
        starred: true,
        date: "Dec 23",
      },
      {
        id: "g4",
        type: "link",
        category: "Audio",
        image: "https://m.media-amazon.com/images/I/71XBzSvq-NL.jpg",
        fallbackImage: "assets/gear-headphones.jpg",
        title: "Soundcore Headphones",
        body: "Everyday wireless headphones for focus music, calls, and editing",
        spec: "Soundcore by Anker",
        url: "https://www.amazon.in/s?k=Soundcore+wireless+headphones",
        starred: false,
        date: "Dec 23",
      },
      {
        id: "g5",
        type: "link",
        category: "Daily",
        image: "https://images-na.ssl-images-amazon.com/images/I/81+Xq01uV4L._AC_SL1500_.jpg",
        fallbackImage: "assets/gear-notebook.jpg",
        title: "Notes",
        body: "Hardcover notebook for quick sketches, ideas, and daily notes",
        spec: "Amazon link",
        url: "https://link.amazon/B05u2k0QY",
        starred: false,
        date: "Dec 23",
      },
    ],
  };

  const CONTACT_FOLDER = {
    id: "contact",
    name: "Contact",
    color: "#12d684",
    backColor: "#0cb26b",
    tabSide: "right",
    art: "contact",
    items: [
      { id: "ct1", type: "note", title: "Email", body: "Fastest way to reach out about projects or collaborations.", starred: true, date: "Dec 23" },
      { id: "ct2", type: "note", title: "GitHub", body: "Code experiments and side builds.", starred: false, date: "Dec 23" },
      { id: "ct3", type: "note", title: "LinkedIn", body: "Background and work updates.", starred: false, date: "Dec 23" },
    ],
  };

  const CONTACT_INFO_KEY = "contact_info_v2";
  const DEFAULT_CONTACT_INFO = {
    email: "jenish112005@gmail.com",
    linkedin: "https://www.linkedin.com/in/jenish-s-4aa3692b5/",
    instagram: "https://www.instagram.com/jenish_.tech/",
    substack: "https://substack.com/@jenishs1",
    location: "Tamil Nadu, India, Earth",
  };

  const DEFAULT_FOLDERS = [
    structuredClone(ABOUT_FOLDER),
    structuredClone(BLOG_FOLDER),
    structuredClone(PROJECTS_FOLDER),
    structuredClone(GEAR_FOLDER),
    structuredClone(MONSTER_FOLDER),
    structuredClone(CONTACT_FOLDER),
  ];

  // Artwork templates for folders (matching the tactile peeking cards and sticker badges)
  const FOLDER_ART = {
    about: {
      cards: `
        <span class="peek-card card-f1">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#f3efe6"/>
            <rect x="6" y="6" width="44" height="36" rx="2" fill="#e5dfd2"/>
            <circle cx="28" cy="21" r="8" fill="#1e1c18"/>
            <path d="M13 42c1-8 7-13 15-13s14 5 15 13Z" fill="#1e1c18"/>
            <rect x="10" y="48" width="24" height="3" rx="1.5" fill="#c7bfb0"/>
          </svg>
        </span>
        <span class="peek-card card-f2"><span class="note-lines">Field<br>notes<br>—<br>build,<br>write</span></span>
        <span class="peek-card card-f3">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#fff6c2"/>
            <path d="M8 16h34M8 24h28M8 32h32M8 40h20" stroke="#c9b458" stroke-width="2" stroke-linecap="round"/>
            <rect x="8" y="47" width="18" height="4" rx="2" fill="#161513" opacity="0.75"/>
          </svg><span class="card-curl"></span>
        </span>`,
      badgeShadow: true,
      badge: `<img class="badge-photo" src="assets/portrait.png" alt="Jenish portrait">`,
    },
    blog: {
      cards: "",
      badgeShadow: true,
      badge: `
        <svg viewBox="0 0 28 28" width="100%" height="100%">
          <circle cx="14" cy="14" r="14" fill="#0b2d63"/>
          <path d="M8.5 9.5c2-.8 3.9-.3 5.5 1 1.6-1.3 3.5-1.8 5.5-1v9.2c-2-.7-3.9-.2-5.5 1.1-1.6-1.3-3.5-1.8-5.5-1.1V9.5Z" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M14 10.5v9.3" stroke="#ffffff" stroke-width="1.4"/>
        </svg>`,
    },
    projects: {
      cards: `
        <span class="peek-card card-c1">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#17382b"/>
            <rect x="16" y="18" width="24" height="24" rx="3" fill="#0d2119" stroke="#4ad496" stroke-width="1.5"/>
            <path d="M22 18v-8M28 18v-8M34 18v-8M22 42v8M28 42v8M34 42v8M16 24H8M16 30H8M16 36H8M40 24h8M40 30h8M40 36h8" stroke="#4ad496" stroke-width="1.4" stroke-linecap="round"/>
            <circle cx="28" cy="30" r="3" fill="#4ad496"/>
          </svg>
        </span>
        <span class="peek-card card-c2">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#f5f3ee"/>
            <rect x="6" y="8" width="44" height="10" rx="2" fill="#168bff"/>
            <rect x="6" y="23" width="20" height="32" rx="2" fill="#dce9fa"/>
            <rect x="30" y="23" width="20" height="14" rx="2" fill="#e5e1d8"/>
            <rect x="30" y="41" width="20" height="14" rx="2" fill="#e5e1d8"/>
          </svg>
        </span>
        <span class="peek-card card-c3">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#1c1917"/>
            <path d="M14 20L28 12L42 20L28 32Z M14 20V40L28 48M42 20V40L28 48M28 32V48" stroke="#ff9a16" stroke-width="1.4" fill="none" stroke-linejoin="round"/>
            <circle cx="28" cy="12" r="3" fill="#ffd51a"/>
            <circle cx="14" cy="20" r="3" fill="#ff9a16"/>
            <circle cx="42" cy="20" r="3" fill="#ff9a16"/>
            <circle cx="28" cy="32" r="3.4" fill="#fff"/>
            <circle cx="28" cy="48" r="3" fill="#ff9a16"/>
          </svg>
          <span class="card-curl card-curl-tan"></span>
        </span>`,
      badgeShadow: true,
      badge: `
        <svg viewBox="0 0 28 28" width="100%" height="100%">
          <circle cx="14" cy="14" r="14" fill="#2b1904"/>
          <path d="M14 7.5L20 10.8L14 14L8 10.8L14 7.5Z" fill="none" stroke="#ffbc59" stroke-width="1.5" stroke-linejoin="round"/>
          <path d="M8 14.3L14 17.5L20 14.3M8 17.7L14 20.9L20 17.7" fill="none" stroke="#ffbc59" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
    },
    gear: {
      cards: `
        <span class="peek-card card-c1">
          <img src="assets/gear-macbook.jpg" alt="">
        </span>
        <span class="peek-card card-c2">
          <img src="assets/gear-keyboard.jpg" alt="">
        </span>
        <span class="peek-card card-c3">
          <img src="assets/gear-headphones.jpg" alt="">
        </span>`,
      badgeShadow: true,
      badge: `
        <svg viewBox="0 0 28 28" width="100%" height="100%">
          <circle cx="14" cy="14" r="14" fill="#2c1f3d"/>
          <rect x="7.5" y="9" width="13" height="8.5" rx="1.5" fill="none" stroke="#e9dcf8" stroke-width="1.4"/>
          <path d="M6 19.5h16" stroke="#e9dcf8" stroke-width="1.5" stroke-linecap="round"/>
        </svg>`,
    },
    contact: {
      cards: `
        <span class="peek-card card-c1">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#e9fbf3"/>
            <rect x="9" y="18" width="38" height="26" rx="4" fill="#ffffff" stroke="#0fb870" stroke-width="1.5"/>
            <path d="M10 20l18 14 18-14" fill="none" stroke="#0fb870" stroke-width="1.5" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="peek-card card-c2">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#0a3b26"/>
            <rect x="10" y="16" width="36" height="24" rx="8" fill="#12d684"/>
            <path d="M18 40l-4 7 10-7Z" fill="#12d684"/>
            <path d="M17 25h22M17 31h14" stroke="#0a3b26" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="peek-card card-c3">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#f5f3ee"/>
            <circle cx="28" cy="24" r="8" fill="#12d684"/>
            <path d="M14 48c2-9 8-13 14-13s12 4 14 13" fill="#0a3b26"/>
          </svg>
          <span class="card-curl card-curl-dark"></span>
        </span>`,
      badgeShadow: true,
      badge: `
        <svg viewBox="0 0 28 28" width="100%" height="100%">
          <circle cx="14" cy="14" r="14" fill="#0a3b26"/>
          <rect x="7" y="9.5" width="14" height="9.5" rx="2" fill="none" stroke="#c8ffe7" stroke-width="1.4"/>
          <path d="M7.5 10.5l6.5 5 6.5-5" fill="none" stroke="#c8ffe7" stroke-width="1.4" stroke-linejoin="round"/>
        </svg>`,
    },
    monster: {
      cards: `
        <span class="peek-card card-d1">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#eceef0"/>
            <rect x="13" y="8" width="30" height="52" rx="4" fill="#f7f8f9" stroke="#cfd4da" stroke-width="1"/>
            <rect x="15" y="6" width="26" height="4" rx="1.5" fill="#bfc5cc"/>
            <g transform="translate(15 15) scale(0.26)" fill="#9aa2ab">${MONSTER_CLAW_PATHS}</g>
            <rect x="13" y="42" width="30" height="5" fill="#dfe3e7"/>
          </svg>
        </span>
        <span class="peek-card card-d2">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#121412"/>
            <rect x="13" y="7" width="30" height="53" rx="4" fill="#1b1f1b" stroke="#2f352f" stroke-width="1"/>
            <rect x="15" y="5" width="26" height="4" rx="1.5" fill="#7c827b"/>
            <g transform="translate(14 15) scale(0.28)" fill="#95d600">${MONSTER_CLAW_PATHS}</g>
            <rect x="13" y="44" width="30" height="3" fill="#95d600" opacity="0.28"/>
          </svg>
        </span>
        <span class="peek-card card-d3">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#ff9eb0"/>
            <rect x="13" y="8" width="30" height="52" rx="4" fill="#ff6d8a" stroke="#e45270" stroke-width="1"/>
            <rect x="15" y="6" width="26" height="4" rx="1.5" fill="#ffd9df"/>
            <path d="M13 38 Q22 33 28 38 T43 38 V52 H13 Z" fill="#22b8cf" opacity="0.72"/>
            <g transform="translate(15 15) scale(0.26)" fill="#fff5f7">${MONSTER_CLAW_PATHS}</g>
          </svg>
          <span class="card-curl card-curl-lime"></span>
        </span>`,
      badgeShadow: true,
      badge: `
        <svg viewBox="0 0 100 100" width="100%" height="100%">
          <circle cx="50" cy="50" r="49" fill="#050705"/>
          <g fill="#95d600">${MONSTER_CLAW_PATHS}</g>
        </svg>`,
    },
  };

  function getGenericArt(color) {
    return {
      cards: `
        <span class="peek-card card-g1">
          <svg viewBox="0 0 56 64" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
            <rect width="56" height="64" fill="#ebe7df"/>
            <rect x="8" y="10" width="40" height="22" rx="4" fill="${color}" opacity="0.55"/>
            <path d="M8 40h28M8 47h20" stroke="#b9b2a5" stroke-width="2.5" stroke-linecap="round"/>
          </svg>
        </span>
        <span class="peek-card card-g2">
          <span class="note-lines">Saved<br>notes<br>and links</span>
          <span class="card-curl"></span>
        </span>`,
      badgeShadow: false,
      badge: `
        <svg viewBox="0 0 28 28" width="100%" height="100%">
          <circle cx="14" cy="14" r="13" fill="rgba(22,21,19,0.12)"/>
          <path d="M9 10.5A1.5 1.5 0 0 1 10.5 9h3.1l1.6 1.6h2.3A1.5 1.5 0 0 1 19 12.1v5.4a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 9 17.5v-7Z" fill="rgba(22,21,19,0.68)"/>
        </svg>`,
    };
  }

  // Utilities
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

  function formatItemCount(n) {
    return `${n} ${n === 1 ? "item" : "items"}`;
  }

  function formatFolderCount(n) {
    return `${n} ${n === 1 ? "folder" : "folders"}`;
  }

  function todayShort() {
    return new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function slugId(name) {
    const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "folder";
    return `${base}-${Date.now().toString(36).slice(-4)}`;
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(PROFILE_KEY);
      if (!raw) return structuredClone(DEFAULT_PROFILE);
      return { ...DEFAULT_PROFILE, ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_PROFILE);
    }
  }

  function saveProfile() {
    try {
      localStorage.setItem(PROFILE_KEY, JSON.stringify(state.profile));
    } catch {
      // Ignore storage quota errors
    }
  }

  function estimateReadMins(items) {
    const words = items
      .map((i) => `${i.title || ""} ${i.body || ""}`)
      .join(" ")
      .trim()
      .split(/\s+/)
      .filter(Boolean).length;
    return Math.max(1, Math.round(words / 180));
  }

  function loadContactInfo() {
    try {
      const raw = localStorage.getItem(CONTACT_INFO_KEY);
      if (!raw) return structuredClone(DEFAULT_CONTACT_INFO);
      return { ...DEFAULT_CONTACT_INFO, ...JSON.parse(raw) };
    } catch {
      return structuredClone(DEFAULT_CONTACT_INFO);
    }
  }

  function saveContactInfo() {
    try {
      localStorage.setItem(CONTACT_INFO_KEY, JSON.stringify(state.contactInfo));
    } catch {
      // Ignore storage quota errors
    }
  }

  function loadFolders() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_FOLDERS);
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return structuredClone(DEFAULT_FOLDERS);
      // Migrate existing cached default folders cleanly
      let migrated = false;
      const updated = parsed.map((f) => {
        if (f && f.id === "tasty-food") {
          migrated = true;
          return structuredClone(MONSTER_FOLDER);
        }
        if (f && f.id === "friends") {
          migrated = true;
          return structuredClone(ABOUT_FOLDER);
        }
        if (f && f.id === "astronomy") {
          migrated = true;
          return structuredClone(BLOG_FOLDER);
        }
        if (f && f.id === "jokes-lol") {
          migrated = true;
          return structuredClone(PROJECTS_FOLDER);
        }
        if (f && f.id === "cartoons") {
          migrated = true;
          return structuredClone(GEAR_FOLDER);
        }
        if (f && f.id === "sport") {
          migrated = true;
          return structuredClone(CONTACT_FOLDER);
        }
        return f;
      });
      if (!updated.some((f) => f && f.id === "gear")) {
        migrated = true;
        updated.splice(3, 0, structuredClone(GEAR_FOLDER));
      }
      if (!updated.some((f) => f && f.id === "contact")) {
        migrated = true;
        updated.push(structuredClone(CONTACT_FOLDER));
      }
      if (localStorage.getItem(ABOUT_VERSION_KEY) !== ABOUT_VERSION) {
        const aboutIdx = updated.findIndex((f) => f && f.id === "about-me");
        if (aboutIdx !== -1) updated[aboutIdx] = structuredClone(ABOUT_FOLDER);
        localStorage.setItem(ABOUT_VERSION_KEY, ABOUT_VERSION);
        migrated = true;
      }
      if (localStorage.getItem(GEAR_VERSION_KEY) !== GEAR_VERSION) {
        const gearIdx = updated.findIndex((f) => f && f.id === "gear");
        if (gearIdx !== -1) updated[gearIdx] = structuredClone(GEAR_FOLDER);
        localStorage.setItem(GEAR_VERSION_KEY, GEAR_VERSION);
        migrated = true;
      }
      if (localStorage.getItem(MONSTER_VERSION_KEY) !== MONSTER_VERSION) {
        const monsterIdx = updated.findIndex((f) => f && f.id === "monster-drinks");
        if (monsterIdx !== -1) updated[monsterIdx] = structuredClone(MONSTER_FOLDER);
        localStorage.setItem(MONSTER_VERSION_KEY, MONSTER_VERSION);
        migrated = true;
      }
      if (migrated) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      }
      return updated;
    } catch {
      return structuredClone(DEFAULT_FOLDERS);
    }
  }

  function saveFolders() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.folders));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }

  // App state
  const state = {
    folders: loadFolders(),
    profile: loadProfile(),
    contactInfo: loadContactInfo(),
    activeFolderId: null,
    activeFilter: "all",
    searchQuery: "",
    showStarredOnly: false,
    expandedZineIds: new Set(),
    activeBlogTopic: "All",
    activeBlogPostId: null,
    activeProjectTrack: "All",
    activeGearCategory: "All",
    newProjectTrack: "Hardware",
    newFolderColor: PALETTE[0],
    newFolderTabSide: "right",
    newItemType: "note",
  };

  // DOM refs
  const els = {
    homeView: document.getElementById("home-view"),
    folderView: document.getElementById("folder-view"),
    foldersGrid: document.getElementById("folders-grid"),
    homeEmpty: document.getElementById("home-empty"),
    searchBar: document.getElementById("search-bar"),
    searchInput: document.getElementById("search-input"),
    clearSearch: document.getElementById("clear-search"),
    emptyAddFolder: document.getElementById("empty-add-folder"),
    backToSaved: document.getElementById("back-to-saved"),
    emptyAddItem: document.getElementById("empty-add-item"),
    openFolderBanner: document.getElementById("open-folder-banner"),
    openFolderTitle: document.getElementById("open-folder-title"),
    openFolderMeta: document.getElementById("open-folder-meta"),
    openFolderBadge: document.getElementById("open-folder-badge"),
    itemFilters: document.getElementById("item-filters"),
    itemsGrid: document.getElementById("items-grid"),
    zineView: document.getElementById("zine-view"),
    blogView: document.getElementById("blog-view"),
    projectsView: document.getElementById("projects-view"),
    gearView: document.getElementById("gear-view"),
    contactView: document.getElementById("contact-view"),
    folderEmpty: document.getElementById("folder-empty"),
    itemTrackField: document.getElementById("item-track-field"),
    itemTrackGroup: document.getElementById("item-track-group"),
    addFolderModal: document.getElementById("add-folder-modal"),
    addFolderForm: document.getElementById("add-folder-form"),
    newFolderPreview: document.getElementById("new-folder-preview"),
    newFolderName: document.getElementById("new-folder-name"),
    folderNameError: document.getElementById("folder-name-error"),
    colorPicker: document.getElementById("color-picker"),
    addItemModal: document.getElementById("add-item-modal"),
    addItemForm: document.getElementById("add-item-form"),
    itemTypeGroup: document.getElementById("item-type-group"),
    newItemTitle: document.getElementById("new-item-title"),
    itemTitleError: document.getElementById("item-title-error"),
    itemBodyField: document.getElementById("item-body-field"),
    itemBodyLabel: document.getElementById("item-body-label"),
    newItemBody: document.getElementById("new-item-body"),
    itemUrlField: document.getElementById("item-url-field"),
    newItemUrl: document.getElementById("new-item-url"),
    itemUrlError: document.getElementById("item-url-error"),
    toast: document.getElementById("toast"),
  };

  let toastTimer = null;
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 2200);
  }

  function folderInnerMarkup(folder, { showEmptyCards = true } = {}) {
    const art = FOLDER_ART[folder.art] || getGenericArt(folder.color);
    const countLabel =
      folder.id === "blog" || folder.art === "blog"
        ? "Soon"
        : formatItemCount(folder.items ? folder.items.length : 0);
    return `
      <span class="folder-back" aria-hidden="true"></span>
      ${showEmptyCards && art.cards ? `<span class="cards-stack" aria-hidden="true">${art.cards}</span>` : ""}
      <span class="folder-front" aria-hidden="true">
        <svg viewBox="0 0 156 106" width="100%" height="100%" preserveAspectRatio="none">
          <path d="M0 16C0 9.4 5.4 4 12 4H66C72 4 76 11 84 11H144C150.6 11 156 16.4 156 23V94C156 100.6 150.6 106 144 106H12C5.4 106 0 100.6 0 94V16Z" fill="${escapeHtml(folder.color)}"/>
        </svg>
      </span>
      ${art.cutout || ""}
      <span class="folder-meta">
        <span class="folder-name">${escapeHtml(folder.name)}</span>
        <span class="folder-items">${countLabel}</span>
      </span>
      <span class="folder-badge ${art.badgeShadow ? "has-shadow" : ""}" aria-hidden="true">${art.badge}</span>
    `;
  }

  function renderHome() {
    const q = state.searchQuery.trim().toLowerCase();
    const visible = state.folders.filter((folder) => {
      if (state.showStarredOnly && !folder.items.some((item) => item.starred)) return false;
      if (!q) return true;
      return (
        folder.name.toLowerCase().includes(q) ||
        folder.items.some(
          (item) =>
            item.title.toLowerCase().includes(q) ||
            (item.body && item.body.toLowerCase().includes(q))
        )
      );
    });

    if (els.folderCount) {
      els.folderCount.textContent = state.showStarredOnly
        ? `${visible.length} starred`
        : formatFolderCount(state.folders.length);
    }

    if (visible.length === 0) {
      els.foldersGrid.innerHTML = "";
      els.homeEmpty.hidden = false;
      const titleEl = els.homeEmpty.querySelector(".empty-title");
      const copyEl = els.homeEmpty.querySelector(".empty-copy");
      if (state.showStarredOnly) {
        titleEl.textContent = "No starred items yet";
        copyEl.textContent = "Open any folder and tap the star on an item to pin it here";
      } else if (q) {
        titleEl.textContent = "No matching folders";
        copyEl.textContent = "Try another search term or create a new folder";
      } else {
        titleEl.textContent = "No folders yet";
        copyEl.textContent = "Create your first folder to organize saved notes and links";
      }
      return;
    }

    els.homeEmpty.hidden = true;
    els.foldersGrid.innerHTML = visible
      .map(
        (folder) => `
        <button type="button" class="folder${folder.dark ? " is-dark" : ""}" data-folder-id="${escapeHtml(folder.id)}" data-tab-side="${escapeHtml(folder.tabSide)}" style="--back-color: ${escapeHtml(folder.backColor)};" aria-label="Open ${escapeHtml(folder.name)}, ${formatItemCount(folder.items.length)}">
          ${folderInnerMarkup(folder)}
        </button>`
      )
      .join("");
  }

  function getActiveFolder() {
    return state.folders.find((f) => f.id === state.activeFolderId) || null;
  }

  function renderZineView(folder) {
    const p = state.profile;
    const items = folder.items;
    const [lead, ...rest] = items;
    const readMins = estimateReadMins(items);

    const tocHtml = items
      .map(
        (item, idx) => `
        <li>
          <button type="button" class="zine-toc-btn" data-jump-entry="${escapeHtml(item.id)}">
            <span class="zine-toc-num">${String(idx + 1).padStart(2, "0")}</span>
            <span class="zine-toc-label">${escapeHtml(item.title)}</span>
          </button>
        </li>`
      )
      .join("");

    const bioCardHtml = `
        <p class="bio-name">${escapeHtml(p.name)}</p>
        <p class="bio-role">${escapeHtml(p.role)}</p>
        <p class="bio-copy">${escapeHtml(p.bio)}</p>
        <div class="bio-now-list">
          <div class="bio-now-row"><span class="bio-now-key">Building</span><span class="bio-now-val">${escapeHtml(p.building)}</span></div>
          <div class="bio-now-row"><span class="bio-now-key">Exploring</span><span class="bio-now-val">${escapeHtml(p.exploring)}</span></div>
          <div class="bio-now-row"><span class="bio-now-key">Creating</span><span class="bio-now-val">${escapeHtml(p.creating)}</span></div>
          <div class="bio-now-row"><span class="bio-now-key">Learning</span><span class="bio-now-val">${escapeHtml(p.learning)}</span></div>
        </div>`;

    const leadHtml = lead
      ? `
        <article class="zine-feature" id="zine-entry-${escapeHtml(lead.id)}" data-item-id="${escapeHtml(lead.id)}">
          <div class="zine-entry-meta">
            <span class="zine-entry-kicker">
              <span class="zine-kicker-dot" aria-hidden="true"></span>
              <span>01 · ${escapeHtml(lead.kicker || (lead.type === "link" ? "Bookmark" : "Essay"))}</span>
            </span>
            <span class="item-card-controls">
              <span>${escapeHtml(lead.date || todayShort())}</span>
              <button type="button" class="item-action-btn${lead.starred ? " is-starred" : ""}" data-action="star" aria-label="${lead.starred ? "Unstar entry" : "Star entry"}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="${lead.starred ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>
                </svg>
              </button>
            </span>
          </div>
          <h2 class="zine-feature-title">${escapeHtml(lead.title)}</h2>
          ${lead.body ? `<p class="zine-feature-body">${escapeHtml(lead.body)}</p>` : ""}
          ${lead.pullquote ? `<blockquote class="zine-pullquote">${escapeHtml(lead.pullquote)}</blockquote>` : ""}
          ${
            lead.type === "link" && safeUrl(lead.url)
              ? `<a class="item-link" style="margin-top:14px;" href="${escapeHtml(safeUrl(lead.url))}" target="_blank" rel="noopener noreferrer">${escapeHtml(new URL(safeUrl(lead.url)).hostname)}</a>`
              : ""
          }
        </article>`
      : "";

    const restHtml = rest
      .map((item, i) => {
        const num = String(i + 2).padStart(2, "0");
        const expanded = state.expandedZineIds.has(item.id);
        const longBody = item.body && item.body.length > 130;
        const cardClass = [
          "zine-note-card",
          i % 3 === 1 ? "is-tinted" : "",
          i === rest.length - 1 && rest.length % 2 === 1 ? "is-wide" : "",
        ]
          .filter(Boolean)
          .join(" ");
        const validUrl = item.type === "link" && item.url ? safeUrl(item.url) : null;

        return `
        <article class="${cardClass}" id="zine-entry-${escapeHtml(item.id)}" data-item-id="${escapeHtml(item.id)}">
          <div class="zine-entry-meta" style="margin-bottom:4px;">
            <span class="zine-note-index">${num}</span>
            <span class="item-card-controls">
              <span>${escapeHtml(item.kicker || (item.type === "link" ? "Bookmark" : "Note"))} · ${escapeHtml(item.date || todayShort())}</span>
              <button type="button" class="item-action-btn${item.starred ? " is-starred" : ""}" data-action="star" aria-label="${item.starred ? "Unstar entry" : "Star entry"}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="${item.starred ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>
                </svg>
              </button>
            </span>
          </div>
          <h3 class="zine-note-title">${escapeHtml(item.title)}</h3>
          ${item.body ? `<p class="zine-note-body${longBody && !expanded ? " is-clamped" : ""}">${escapeHtml(item.body)}</p>` : ""}
          ${validUrl ? `<a class="item-link" href="${escapeHtml(validUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(new URL(validUrl).hostname)}</a>` : ""}
          ${longBody ? `<button type="button" class="zine-read-toggle" data-action="toggle-expand">${expanded ? "Fold note" : "Read more"}</button>` : ""}
        </article>`;
      })
      .join("");

    els.zineView.innerHTML = `
      <header class="zine-masthead">
        <div class="zine-issue-bar">
          <span class="zine-issue-tag">Issue 01</span>
          <span>${items.length} ${items.length === 1 ? "entry" : "entries"} · ${readMins} min read</span>
        </div>
        <div class="zine-headline-row">
          <h1 class="zine-title">About me</h1>
          <p class="zine-subtitle">Notebook essays, small obsessions, and what I am building right now</p>
        </div>
      </header>

      <div class="zine-spread">
        <aside class="zine-rail" aria-label="Author bio and index">
          <div class="bio-card">
            <div class="bio-card-head">
              <div class="bio-avatar"><img src="assets/portrait.png" alt="${escapeHtml(p.name)} portrait"></div>
            </div>
            ${bioCardHtml}
          </div>

          ${
            items.length > 0
              ? `<nav class="zine-toc" aria-label="Entry index">
                  <div class="zine-toc-head">
                    <span>Index</span>
                    <span>${String(items.length).padStart(2, "0")}</span>
                  </div>
                  <ol class="zine-toc-list">${tocHtml}</ol>
                </nav>`
              : ""
          }
        </aside>

        <div class="zine-entries">
          ${leadHtml}
          ${rest.length > 0 ? `<div class="zine-subgrid">${restHtml}</div>` : ""}
          ${
            items.length === 0
              ? `<div class="empty-state">
                  <p class="empty-title">No journal entries yet</p>
                  <p class="empty-copy">Write your first note to start Issue 01</p>
                </div>`
              : ""
          }
        </div>
      </div>
    `;
  }

  function blogCoverSvg(coverKey) {
    const covers = {
      "grid-folders": `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#eaf2ff"/>
        <path d="M0 48h400M0 96h400M0 144h400M0 192h400M50 0v240M100 0v240M150 0v240M200 0v240M250 0v240M300 0v240M350 0v240" stroke="#cfe0fa" stroke-width="1"/>
        <rect x="64" y="64" width="136" height="106" rx="14" fill="#ffd51a" transform="rotate(-4 132 117)"/>
        <rect x="172" y="56" width="152" height="114" rx="14" fill="#168bff" transform="rotate(3 248 113)"/>
        <rect x="122" y="96" width="152" height="102" rx="14" fill="#1e221f"/>
        <circle cx="242" cy="166" r="14" fill="#95d600"/>
      </svg>`,
      "terminal-grid": `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#131820"/>
        <circle cx="48" cy="44" r="6" fill="#ff5d64"/><circle cx="68" cy="44" r="6" fill="#ffd51a"/><circle cx="88" cy="44" r="6" fill="#12d684"/>
        <rect x="44" y="76" width="132" height="10" rx="5" fill="#4f9cf9"/>
        <rect x="68" y="102" width="184" height="10" rx="5" fill="#2d3a4b"/>
        <rect x="68" y="128" width="142" height="10" rx="5" fill="#2d3a4b"/>
        <rect x="44" y="154" width="88" height="10" rx="5" fill="#8fa8c8"/>
        <rect x="280" y="76" width="76" height="90" rx="10" fill="#1c2633" stroke="#2f4156"/>
      </svg>`,
      "earth-orbit": `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#07162a"/>
        <circle cx="72" cy="54" r="2" fill="#fff" opacity="0.8"/><circle cx="326" cy="42" r="1.6" fill="#fff" opacity="0.7"/>
        <circle cx="268" cy="86" r="1.3" fill="#fff" opacity="0.6"/><circle cx="132" cy="36" r="1.4" fill="#fff" opacity="0.5"/>
        <circle cx="200" cy="300" r="215" fill="#168bff"/>
        <circle cx="200" cy="300" r="215" fill="none" stroke="#8fd0ff" stroke-width="6" opacity="0.5"/>
        <path d="M90 156c44-22 104-28 164-12M138 192c46-12 96-10 142 6" stroke="#eef7ff" stroke-width="8" stroke-linecap="round" opacity="0.7" fill="none"/>
      </svg>`,
      "desk-notes": `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#f7f2e7"/>
        <path d="M0 40h400M0 80h400M0 120h400M0 160h400M0 200h400" stroke="#e8e0cf" stroke-width="1"/>
        <rect x="78" y="42" width="166" height="162" rx="10" fill="#ffffff" stroke="#ded6c6"/>
        <path d="M104 82h114M104 106h96M104 130h108M104 154h72" stroke="#b9b1a1" stroke-width="6" stroke-linecap="round"/>
        <rect x="218" y="64" width="108" height="118" rx="8" fill="#fff6c2" stroke="#e5d896" transform="rotate(6 272 123)"/>
      </svg>`,
      "color-swatches": `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#faf9f6"/>
        <rect x="44" y="48" width="60" height="144" rx="12" fill="#ffd51a"/>
        <rect x="110" y="48" width="60" height="144" rx="12" fill="#168bff"/>
        <rect x="176" y="48" width="60" height="144" rx="12" fill="#1e221f"/>
        <rect x="242" y="48" width="60" height="144" rx="12" fill="#12d684"/>
        <rect x="308" y="48" width="48" height="144" rx="12" fill="#ff9a16"/>
      </svg>`,
      "dot-rhythm": `<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="240" fill="#f1f4f8"/>
        <g fill="#168bff">
          <circle cx="80" cy="70" r="10" opacity="0.25"/><circle cx="140" cy="70" r="10" opacity="0.5"/>
          <circle cx="200" cy="70" r="10"/><circle cx="260" cy="70" r="10" opacity="0.35"/><circle cx="320" cy="70" r="10" opacity="0.7"/>
          <circle cx="80" cy="120" r="10" opacity="0.8"/><circle cx="140" cy="120" r="10" opacity="0.2"/>
          <circle cx="200" cy="120" r="10" opacity="0.65"/><circle cx="260" cy="120" r="10"/><circle cx="320" cy="120" r="10" opacity="0.3"/>
          <circle cx="80" cy="170" r="10" opacity="0.4"/><circle cx="140" cy="170" r="10" opacity="0.9"/>
          <circle cx="200" cy="170" r="10" opacity="0.3"/><circle cx="260" cy="170" r="10" opacity="0.6"/><circle cx="320" cy="170" r="10"/>
        </g>
      </svg>`,
    };
    return covers[coverKey] || covers["earth-orbit"];
  }

  function renderBlogView() {
    els.blogView.innerHTML = `
      <header class="blog-masthead">
        <div class="blog-title-group">
          <span class="blog-kicker">
            <span class="blog-kicker-dot" aria-hidden="true"></span>
            <span>Blog</span>
          </span>
          <h1 class="blog-heading">Soon</h1>
        </div>
        <span class="blog-stats">Drafts cooking</span>
      </header>

      <div class="empty-state" style="padding:56px 24px;">
        <svg width="160" height="128" viewBox="0 0 160 128" fill="none" aria-hidden="true" style="margin-bottom:8px;">
          <!-- Desk surface line -->
          <path d="M18 108h124" stroke="#161513" stroke-width="2" stroke-linecap="round" opacity="0.2"/>
          <!-- Blank notebook paper -->
          <rect x="44" y="66" width="76" height="40" rx="5" fill="#ffffff" stroke="#161513" stroke-width="2" transform="rotate(-3 82 86)"/>
          <path d="M58 80h18" stroke="#168bff" stroke-width="2.5" stroke-linecap="round"/>
          <!-- Blinking cursor line -->
          <rect x="81" y="74" width="2.4" height="12" rx="1.2" fill="#161513"/>
          <!-- Goofy wide-eyed round buddy peeking behind the page -->
          <circle cx="80" cy="54" r="24" fill="#eaf3ff" stroke="#161513" stroke-width="2"/>
          <!-- Hair tuft -->
          <path d="M74 31c-2-7 5-10 8-4 2-6 9-4 7 4" stroke="#161513" stroke-width="2" stroke-linecap="round" fill="none"/>
          <!-- Huge goofy eyes looking slightly sideways -->
          <circle cx="71" cy="50" r="6" fill="#ffffff" stroke="#161513" stroke-width="1.8"/>
          <circle cx="89" cy="50" r="6" fill="#ffffff" stroke="#161513" stroke-width="1.8"/>
          <circle cx="73" cy="50" r="2.6" fill="#161513"/>
          <circle cx="91" cy="50" r="2.6" fill="#161513"/>
          <!-- Tiny flat "thinking" mouth -->
          <path d="M75 62q5-2 10 0" stroke="#161513" stroke-width="1.8" stroke-linecap="round"/>
          <!-- Sweat drop -->
          <path d="M111 36c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10Z" fill="#168bff" opacity="0.75"/>
          <!-- Oversized yellow pencil resting diagonally -->
          <g transform="translate(106 58) rotate(32)">
            <rect x="0" y="0" width="12" height="36" rx="2" fill="#ffd51a" stroke="#161513" stroke-width="1.8"/>
            <rect x="0" y="-6" width="12" height="6" rx="2" fill="#ff9eb0" stroke="#161513" stroke-width="1.8"/>
            <polygon points="0,36 12,36 6,46" fill="#f0d9b8" stroke="#161513" stroke-width="1.8" stroke-linejoin="round"/>
            <polygon points="4,42 8,42 6,46" fill="#161513"/>
          </g>
          <!-- Steaming tiny coffee mug -->
          <rect x="24" y="88" width="16" height="18" rx="3" fill="#ffffff" stroke="#161513" stroke-width="1.8"/>
          <path d="M40 92h4a3.5 3.5 0 0 1 0 7h-4" stroke="#161513" stroke-width="1.8"/>
          <path d="M29 82c0-3 3-3 3-6M35 82c0-3 3-3 3-6" stroke="#168bff" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          <!-- Thought dots -->
          <circle cx="116" cy="24" r="3" fill="#d9e7fa" stroke="#161513" stroke-width="1.5"/>
          <circle cx="126" cy="17" r="4.5" fill="#d9e7fa" stroke="#161513" stroke-width="1.5"/>
        </svg>
        <p class="empty-title" style="font-family:var(--font-serif);font-size:28px;font-weight:500;">Still staring at the blank page</p>
        <p class="empty-copy" style="margin:0;">Posts are coming soon</p>
      </div>
    `;
  }

  const PROJECT_TRACKS = [
    {
      key: "Hardware",
      desc: "Boards, sensors, and physical builds",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
    },
    {
      key: "Software",
      desc: "Web apps, tools, and interfaces",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
    },
    {
      key: "AI",
      desc: "Agents, vision, and local workflows",
      icon: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2L6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/></svg>`,
    },
  ];

  function renderProjectsView(folder) {
    const items = folder.items;
    const trackCounts = PROJECT_TRACKS.reduce((acc, t) => {
      acc[t.key] = items.filter((i) => (i.track || "Software") === t.key).length;
      return acc;
    }, {});

    const visibleTracks =
      state.activeProjectTrack === "All"
        ? PROJECT_TRACKS
        : PROJECT_TRACKS.filter((t) => t.key === state.activeProjectTrack);

    const shelfHtml = PROJECT_TRACKS.map(
      (track) => `
      <button type="button" class="track-card${state.activeProjectTrack === track.key ? " is-active" : ""}" data-select-track="${track.key}" aria-pressed="${state.activeProjectTrack === track.key}">
        <div class="track-card-top">
          <span class="track-icon-box" aria-hidden="true">${track.icon}</span>
          <span class="track-card-count">${trackCounts[track.key]}</span>
        </div>
        <span class="track-card-name">${track.key}</span>
        <span class="track-card-desc">${track.desc}</span>
      </button>`
    ).join("");

    const sectionsHtml = visibleTracks
      .map((track) => {
        const trackItems = items.filter((i) => (i.track || "Software") === track.key);
        const dotClass = `is-${track.key.toLowerCase()}`;
        const rowsHtml = trackItems
          .map((item) => {
            const tags = Array.isArray(item.tags) ? item.tags : [];
            const highlights = Array.isArray(item.highlights) ? item.highlights : [];
            const validUrl = item.url ? safeUrl(item.url) : null;
            return `
            <article class="project-row" data-project-id="${escapeHtml(item.id)}">
              <div class="project-row-head" role="link" tabindex="0" data-project-open="${escapeHtml(item.id)}" aria-label="Open ${escapeHtml(item.title)} project page">
                <div class="project-row-main">
                  <div class="project-row-title-line">
                    <h3 class="project-row-title">${escapeHtml(item.title)}</h3>
                    ${item.status ? `<span class="project-status">${escapeHtml(item.status)}</span>` : ""}
                  </div>
                  ${item.summary || item.body ? `<p class="project-row-summary">${escapeHtml(item.summary || item.body)}</p>` : ""}
                  ${
                    tags.length > 0
                      ? `<div class="project-tags">${tags.map((tag) => `<span class="project-tag">${escapeHtml(tag)}</span>`).join("")}</div>`
                      : ""
                  }
                </div>
                <div class="project-row-side">
                  <button type="button" class="item-action-btn${item.starred ? " is-starred" : ""}" data-project-action="star" aria-label="${item.starred ? "Unstar project" : "Star project"}">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="${item.starred ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>
                    </svg>
                  </button>
                  <span class="project-chevron" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M6 3l5 5-5 5"/>
                    </svg>
                  </span>
                </div>
              </div>
            </article>`;
          })
          .join("");

        return `
        <section class="project-group" aria-label="${track.key} projects">
          <div class="project-group-head">
            <h2 class="project-group-title">
              <span class="project-group-dot ${dotClass}" aria-hidden="true"></span>
              <span>${track.key}</span>
            </h2>
            <span class="project-group-count">${trackItems.length} ${trackItems.length === 1 ? "project" : "projects"}</span>
          </div>
          ${
            trackItems.length > 0
              ? `<div class="project-list">${rowsHtml}</div>`
              : `<div class="empty-state" style="padding:28px 16px;">
                  <p class="empty-copy" style="margin:0;">No ${track.key.toLowerCase()} projects added yet</p>
                </div>`
          }
        </section>`;
      })
      .join("");

    els.projectsView.innerHTML = `
      <header class="projects-masthead">
        <div class="blog-title-group">
          <span class="projects-kicker">
            <span class="projects-kicker-dot" aria-hidden="true"></span>
            <span>Build index</span>
          </span>
          <h1 class="projects-heading">Projects</h1>
        </div>
        <span class="projects-summary-meta">${trackCounts.Hardware} Hardware · ${trackCounts.Software} Software · ${trackCounts.AI} AI</span>
      </header>

      <div class="track-shelf" role="group" aria-label="Filter by track">${shelfHtml}</div>

      ${
        state.activeProjectTrack !== "All"
          ? `<div class="track-reset-row">
              <span>Showing ${escapeHtml(state.activeProjectTrack)} builds</span>
              <button type="button" class="track-reset-btn" data-select-track="All">Show all tracks</button>
            </div>`
          : ""
      }

      <div class="project-sections">${sectionsHtml}</div>
    `;
  }

  function gearSvg(kind) {
    const map = {
      laptop: `<svg viewBox="0 0 120 76" fill="none">
        <rect x="18" y="8" width="84" height="50" rx="6" fill="#2c1f3d"/>
        <rect x="23" y="13" width="74" height="40" rx="3" fill="#b79adb"/>
        <rect x="30" y="20" width="28" height="26" rx="2" fill="#f3effa" opacity="0.9"/>
        <path d="M64 24h24M64 31h18M64 38h22" stroke="#f3effa" stroke-width="3" stroke-linecap="round" opacity="0.8"/>
        <path d="M8 60h104l-6 8H14l-6-8Z" fill="#5e4a79"/>
      </svg>`,
      mouse: `<svg viewBox="0 0 120 76" fill="none">
        <rect x="44" y="10" width="32" height="56" rx="16" fill="#2c1f3d"/>
        <line x1="44" y1="30" x2="76" y2="30" stroke="#7c63a4" stroke-width="1.5"/>
        <rect x="57.5" y="18" width="5" height="9" rx="2.5" fill="#d4bdee"/>
      </svg>`,
      light: `<svg viewBox="0 0 120 76" fill="none">
        <polygon points="34,30 86,30 104,68 16,68" fill="#ffd51a" opacity="0.22"/>
        <rect x="42" y="64" width="36" height="6" rx="3" fill="#2c1f3d"/>
        <rect x="57" y="28" width="6" height="36" fill="#5e4a79"/>
        <path d="M32 30h56l-8-14H40l-8 14Z" fill="#2c1f3d"/>
        <line x1="36" y1="30" x2="84" y2="30" stroke="#ffd51a" stroke-width="3" stroke-linecap="round"/>
      </svg>`,
      keyboard: `<svg viewBox="0 0 120 76" fill="none">
        <rect x="14" y="20" width="92" height="38" rx="6" fill="#2c1f3d"/>
        <g fill="#e9dcf8">
          <rect x="22" y="27" width="8" height="7" rx="1.5"/><rect x="33" y="27" width="8" height="7" rx="1.5"/>
          <rect x="44" y="27" width="8" height="7" rx="1.5"/><rect x="55" y="27" width="8" height="7" rx="1.5"/>
          <rect x="66" y="27" width="8" height="7" rx="1.5"/><rect x="77" y="27" width="8" height="7" rx="1.5"/>
          <rect x="88" y="27" width="10" height="7" rx="1.5"/>
          <rect x="22" y="37" width="12" height="7" rx="1.5"/><rect x="37" y="37" width="8" height="7" rx="1.5"/>
          <rect x="48" y="37" width="8" height="7" rx="1.5"/><rect x="59" y="37" width="8" height="7" rx="1.5"/>
          <rect x="70" y="37" width="8" height="7" rx="1.5"/><rect x="81" y="37" width="17" height="7" rx="1.5"/>
          <rect x="22" y="47" width="14" height="5" rx="1.5"/><rect x="39" y="47" width="40" height="5" rx="1.5"/>
          <rect x="82" y="47" width="16" height="5" rx="1.5"/>
        </g>
      </svg>`,
      headphones: `<svg viewBox="0 0 120 76" fill="none">
        <path d="M32 48V34a28 28 0 0 1 56 0v14" stroke="#2c1f3d" stroke-width="6" stroke-linecap="round"/>
        <rect x="24" y="38" width="14" height="24" rx="7" fill="#5e4a79"/>
        <rect x="82" y="38" width="14" height="24" rx="7" fill="#5e4a79"/>
        <rect x="34" y="40" width="5" height="20" rx="2.5" fill="#d4bdee"/>
        <rect x="81" y="40" width="5" height="20" rx="2.5" fill="#d4bdee"/>
      </svg>`,
      notebook: `<svg viewBox="0 0 120 76" fill="none">
        <rect x="34" y="10" width="52" height="58" rx="5" fill="#ffffff" stroke="#b499d4" stroke-width="2"/>
        <rect x="34" y="10" width="10" height="58" rx="3" fill="#2c1f3d"/>
        <g fill="#c9b4e3">
          <circle cx="54" cy="24" r="1.6"/><circle cx="64" cy="24" r="1.6"/><circle cx="74" cy="24" r="1.6"/>
          <circle cx="54" cy="34" r="1.6"/><circle cx="64" cy="34" r="1.6"/><circle cx="74" cy="34" r="1.6"/>
          <circle cx="54" cy="44" r="1.6"/><circle cx="64" cy="44" r="1.6"/><circle cx="74" cy="44" r="1.6"/>
          <circle cx="54" cy="54" r="1.6"/><circle cx="64" cy="54" r="1.6"/><circle cx="74" cy="54" r="1.6"/>
        </g>
      </svg>`,
    };
    return map[kind] || map.laptop;
  }

  function renderGearView(folder) {
    const items = folder.items;
    const cats = ["All", ...new Set(items.map((i) => i.category || "Desk"))];
    if (!cats.includes(state.activeGearCategory)) state.activeGearCategory = "All";

    const filtered = items.filter(
      (i) => state.activeGearCategory === "All" || (i.category || "Desk") === state.activeGearCategory
    );

    els.gearView.innerHTML = `
      <header class="section-masthead">
        <div class="blog-title-group">
          <span class="projects-kicker">
            <span class="gear-kicker-dot" aria-hidden="true"></span>
            <span>Daily setup</span>
          </span>
          <h1 class="projects-heading">My gear</h1>
        </div>
        <span class="projects-summary-meta">${items.length} ${items.length === 1 ? "item" : "items"}</span>
      </header>

      <div class="gear-topics" role="tablist" aria-label="Filter gear">
        ${cats
          .map(
            (cat) => `
          <button type="button" class="gear-topic-btn${cat === state.activeGearCategory ? " is-active" : ""}" data-gear-cat="${escapeHtml(cat)}" role="tab" aria-selected="${cat === state.activeGearCategory}">${escapeHtml(cat)}</button>`
          )
          .join("")}
      </div>

      ${
        filtered.length > 0
          ? `<div class="gear-grid">
              ${filtered
                .map((item) => {
                  const storeUrl = item.url ? safeUrl(item.url) : null;
                  const visualHtml = item.image
                    ? `<img src="${escapeHtml(item.image)}" ${item.fallbackImage ? `data-fallback-src="${escapeHtml(item.fallbackImage)}"` : ""} alt="${escapeHtml(item.title)}" loading="lazy">`
                    : gearSvg(item.icon);
                  const inner = `
                  <div class="gear-visual">${visualHtml}</div>
                  <div class="gear-meta-row">
                    <span class="gear-cat">${escapeHtml(item.category || "Desk")}</span>
                    <button type="button" class="item-action-btn${item.starred ? " is-starred" : ""}" data-gear-action="star" aria-label="${item.starred ? "Unstar item" : "Star item"}">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="${item.starred ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>
                      </svg>
                    </button>
                  </div>
                  <h2 class="gear-title">${escapeHtml(item.title)}</h2>
                  ${item.body ? `<p class="gear-note">${escapeHtml(item.body)}</p>` : ""}
                  <span class="gear-spec">
                    <span>${escapeHtml(item.spec || item.date || todayShort())}</span>
                    ${storeUrl ? `<span class="gear-store-label">View ↗</span>` : ""}
                  </span>`;

                  return storeUrl
                    ? `<a class="gear-card" href="${escapeHtml(storeUrl)}" target="_blank" rel="noopener noreferrer" data-gear-id="${escapeHtml(item.id)}">${inner}</a>`
                    : `<article class="gear-card" data-gear-id="${escapeHtml(item.id)}">${inner}</article>`;
                })
                .join("")}
            </div>`
          : `<div class="empty-state">
              <p class="empty-title">No gear in this category yet</p>
              <p class="empty-copy">Use Add gear to list a product you use</p>
            </div>`
      }
    `;
  }

  function renderContactView() {
    const c = state.contactInfo;
    const liUrl = safeUrl(c.linkedin);
    const igUrl = safeUrl(c.instagram);
    const ssUrl = safeUrl(c.substack);

    const channelsHtml = `
        <div class="contact-list">
          <div class="contact-row">
            <span class="contact-key">Email</span>
            <a class="contact-val" href="mailto:${escapeHtml(c.email)}">${escapeHtml(c.email)}</a>
            <button type="button" class="contact-copy-btn" data-copy="${escapeHtml(c.email)}">Copy</button>
          </div>
          <div class="contact-row">
            <span class="contact-key">LinkedIn</span>
            ${liUrl ? `<a class="contact-val" href="${escapeHtml(liUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.linkedin.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : `<span class="contact-val">${escapeHtml(c.linkedin)}</span>`}
            <button type="button" class="contact-copy-btn" data-copy="${escapeHtml(c.linkedin)}">Copy</button>
          </div>
          <div class="contact-row">
            <span class="contact-key">Instagram</span>
            ${igUrl ? `<a class="contact-val" href="${escapeHtml(igUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.instagram.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : `<span class="contact-val">${escapeHtml(c.instagram)}</span>`}
            <button type="button" class="contact-copy-btn" data-copy="${escapeHtml(c.instagram)}">Copy</button>
          </div>
          <div class="contact-row">
            <span class="contact-key">Substack</span>
            ${ssUrl ? `<a class="contact-val" href="${escapeHtml(ssUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(c.substack.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""))}</a>` : `<span class="contact-val">${escapeHtml(c.substack)}</span>`}
            <button type="button" class="contact-copy-btn" data-copy="${escapeHtml(c.substack)}">Copy</button>
          </div>
          <div class="contact-row">
            <span class="contact-key">Location</span>
            <span class="contact-val">${escapeHtml(c.location)}</span>
            <span></span>
          </div>
        </div>`;

    els.contactView.innerHTML = `
      <header class="section-masthead">
        <div class="blog-title-group">
          <span class="projects-kicker">
            <span class="contact-kicker-dot" aria-hidden="true"></span>
            <span>Reach out</span>
          </span>
          <h1 class="projects-heading">Contact</h1>
        </div>
        <span class="projects-summary-meta">Direct links and quick note</span>
      </header>

      <div class="contact-layout">
        <section class="contact-panel" aria-label="Contact links">
          <div class="contact-panel-head">
            <h2 class="contact-panel-title">Channels</h2>
          </div>
          ${channelsHtml}
        </section>

        <section class="contact-panel" aria-label="Send a quick note">
          <h2 class="contact-panel-title">Quick note</h2>
          <form id="contact-note-form" class="contact-form">
            <label class="field">
              <span class="field-label">Name</span>
              <input name="sender" type="text" class="field-input" required placeholder="Your name">
            </label>
            <label class="field">
              <span class="field-label">Email</span>
              <input name="senderEmail" type="email" class="field-input" required placeholder="you@example.com">
            </label>
            <label class="field">
              <span class="field-label">Message</span>
              <textarea name="message" class="field-input field-textarea" rows="3" required placeholder="Say hi or share an idea"></textarea>
            </label>
            <button type="submit" class="btn-primary">Send it</button>
            <p class="contact-hint">Short notes stay saved on this device for now — for a direct reply, email me at jenish112005@gmail.com</p>
          </form>
        </section>
      </div>
    `;
  }

  function renderFolderView() {
    const folder = getActiveFolder();
    if (!folder) {
      closeFolder();
      return;
    }

    const isAbout = folder.id === "about-me" || folder.art === "about";
    const isBlog = folder.id === "blog" || folder.art === "blog";
    const isProjects = folder.id === "projects" || folder.art === "projects";
    const isGear = folder.id === "gear" || folder.art === "gear";
    const isContact = folder.id === "contact" || folder.art === "contact";

    els.openFolderBanner.hidden = true;
    els.itemFilters.hidden = true;
    els.itemsGrid.hidden = true;
    els.zineView.hidden = true;
    els.blogView.hidden = true;
    els.projectsView.hidden = true;
    els.gearView.hidden = true;
    els.contactView.hidden = true;
    els.folderEmpty.hidden = true;

    if (isAbout) {
      els.zineView.hidden = false;
      renderZineView(folder);
      return;
    }

    if (isBlog) {
      els.blogView.hidden = false;
      renderBlogView(folder);
      return;
    }

    if (isProjects) {
      els.projectsView.hidden = false;
      renderProjectsView(folder);
      return;
    }

    if (isGear) {
      els.gearView.hidden = false;
      renderGearView(folder);
      return;
    }

    if (isContact) {
      els.contactView.hidden = false;
      renderContactView(folder);
      return;
    }

    els.openFolderBanner.hidden = false;
    els.itemsGrid.hidden = false;

    const art = FOLDER_ART[folder.art] || getGenericArt(folder.color);
    els.openFolderBanner.classList.toggle("is-dark", Boolean(folder.dark));
    els.openFolderBanner.dataset.tabSide = folder.tabSide;
    els.openFolderBanner.style.setProperty("--banner-color", folder.color);
    els.openFolderBanner.style.setProperty("--banner-back", folder.backColor);
    els.openFolderTitle.textContent = folder.name;
    els.openFolderMeta.textContent = formatItemCount(folder.items.length);
    els.openFolderBadge.className = `banner-badge${art.badgeShadow ? " has-shadow" : ""}`;
    els.openFolderBadge.innerHTML = art.badge;

    // Hide filter chips on the Monster drinks page
    const hideFilters = folder.id === "monster-drinks" || folder.art === "monster";
    els.itemFilters.hidden = hideFilters;
    if (hideFilters) {
      state.activeFilter = "all";
    } else {
      // Update filter chip active states
      els.itemFilters.querySelectorAll(".filter-chip").forEach((chip) => {
        const active = chip.dataset.filter === state.activeFilter;
        chip.classList.toggle("is-active", active);
        chip.setAttribute("aria-selected", String(active));
      });
    }

    const items = folder.items.filter(
      (item) => state.activeFilter === "all" || item.type === state.activeFilter
    );

    if (items.length === 0) {
      els.itemsGrid.innerHTML = "";
      els.folderEmpty.hidden = false;
      const titleEl = els.folderEmpty.querySelector(".empty-title");
      titleEl.textContent =
        state.activeFilter === "all"
          ? "No items in this folder yet"
          : `No ${state.activeFilter === "photo" ? "snapshots" : `${state.activeFilter}s`} here yet`;
      return;
    }

    els.folderEmpty.hidden = true;
    els.itemsGrid.innerHTML = items
      .map((item) => {
        const typeLabel =
          item.type === "note" ? "Note" : item.type === "link" ? "Link" : "Snapshot";
        const validUrl = item.type === "link" && item.url ? safeUrl(item.url) : null;
        const starClass = item.starred ? "item-action-btn is-starred" : "item-action-btn";
        return `
        <article class="item-card" data-item-id="${escapeHtml(item.id)}">
          <div class="item-card-head">
            <span class="item-type-label">${typeLabel}</span>
            <div class="item-card-controls">
              <button type="button" class="${starClass}" data-action="star" aria-label="${item.starred ? "Unstar item" : "Star item"}" aria-pressed="${Boolean(item.starred)}">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="${item.starred ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M12 20s-7.5-4.6-7.5-10a4.3 4.3 0 0 1 7.5-2.9A4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10Z"/>
                </svg>
              </button>
              ${
                hideFilters
                  ? ""
                  : `<button type="button" class="item-action-btn is-delete" data-action="delete-item" aria-label="Delete item">
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round">
                  <path d="M4 4l8 8M12 4l-8 8"/>
                </svg>
              </button>`
              }
            </div>
          </div>
          ${
            item.type === "photo"
              ? `<div class="item-snapshot-thumb${item.icon === "can" ? " is-can" : ""}" style="background:${escapeHtml(item.color || folder.color)};">
                  ${
                    item.image
                      ? `<img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" data-can-color="${escapeHtml(item.canColor || "#222")}" data-can-accent="${escapeHtml(item.accent || "#95d600")}" loading="lazy">`
                      : item.icon === "can"
                        ? `<svg viewBox="0 0 64 96" width="54" height="82" aria-hidden="true">
                            <rect x="14" y="10" width="36" height="76" rx="6" fill="${escapeHtml(item.canColor || "#222")}" stroke="rgba(0,0,0,0.14)" stroke-width="1.5"/>
                            <rect x="18" y="6" width="28" height="6" rx="2" fill="rgba(180,186,192,0.9)"/>
                            <rect x="18" y="84" width="28" height="4" rx="2" fill="rgba(180,186,192,0.8)"/>
                            <g transform="translate(15 26) scale(0.34)" fill="${escapeHtml(item.accent || "#95d600")}">${MONSTER_CLAW_PATHS}</g>
                          </svg>`
                        : `<svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="rgba(22,21,19,0.45)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2"/>
                            <circle cx="8.5" cy="10" r="1.5"/>
                            <path d="M21 16l-5-5-6 6-3-3-4 4"/>
                          </svg>`
                  }
                </div>`
              : ""
          }
          <h3 class="item-title">${escapeHtml(item.title)}</h3>
          ${item.body ? `<p class="item-body">${escapeHtml(item.body)}</p>` : ""}
          ${
            validUrl
              ? `<a class="item-link" href="${escapeHtml(validUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(new URL(validUrl).hostname)}</a>`
              : ""
          }
          <span class="item-date">${escapeHtml(item.date || todayShort())}</span>
        </article>`;
      })
      .join("");
  }

  function openFolder(folderId, pushHash = true) {
    const folder = state.folders.find((f) => f.id === folderId);
    if (!folder) return;
    state.activeFolderId = folderId;
    state.activeFilter = "all";
    state.activeBlogTopic = "All";
    state.activeBlogPostId = null;
    state.activeProjectTrack = "All";
    state.activeGearCategory = "All";
    els.homeView.hidden = true;
    els.folderView.hidden = false;
    renderFolderView();
    if (pushHash) {
      history.pushState({ folderId }, "", `#folder/${encodeURIComponent(folderId)}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function closeFolder(pushHash = true) {
    state.activeFolderId = null;
    els.folderView.hidden = true;
    els.homeView.hidden = false;
    renderHome();
    if (pushHash && location.hash.startsWith("#folder/")) {
      history.pushState({}, "", location.pathname + location.search);
    }
  }

  // Modal helpers
  function openModal(modalEl, focusEl) {
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    if (focusEl) setTimeout(() => focusEl.focus(), 20);
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if (els.addFolderModal.hidden && els.addItemModal.hidden) {
      document.body.style.overflow = "";
    }
  }

  // Add Folder UI
  function renderColorPicker() {
    els.colorPicker.innerHTML = PALETTE.map(
      (swatch) => `
      <button type="button" class="color-swatch ${swatch.id === state.newFolderColor.id ? "is-selected" : ""}" data-color-id="${swatch.id}" style="background:${swatch.color};" role="radio" aria-checked="${swatch.id === state.newFolderColor.id}" aria-label="${swatch.label}"></button>`
    ).join("");
  }

  function renderNewFolderPreview() {
    const name = els.newFolderName.value.trim() || "New folder";
    const previewFolder = {
      name,
      color: state.newFolderColor.color,
      backColor: state.newFolderColor.back,
      dark: Boolean(state.newFolderColor.dark),
      tabSide: state.newFolderTabSide,
      art: "generic",
      items: [],
    };
    els.newFolderPreview.classList.toggle("is-dark", previewFolder.dark);
    els.newFolderPreview.dataset.tabSide = previewFolder.tabSide;
    els.newFolderPreview.style.setProperty("--back-color", previewFolder.backColor);
    els.newFolderPreview.innerHTML = folderInnerMarkup(previewFolder);
  }

  function showAddFolderModal() {
    state.newFolderColor = PALETTE[0];
    state.newFolderTabSide = "right";
    els.newFolderName.value = "";
    els.folderNameError.hidden = true;
    renderColorPicker();
    els.addFolderForm.querySelectorAll("[data-tab-side]").forEach((btn) => {
      const active = btn.dataset.tabSide === state.newFolderTabSide;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
    renderNewFolderPreview();
    openModal(els.addFolderModal, els.newFolderName);
  }

  // Add Item UI
  function setItemType(type) {
    state.newItemType = type;
    els.itemTypeGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.itemType === type;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
    els.itemUrlField.hidden = type !== "link";
    els.itemBodyField.hidden = false;
    els.itemBodyLabel.textContent = type === "note" ? "Note" : type === "link" ? "Description (optional)" : "Caption";
    els.itemUrlError.hidden = true;
  }

  function setProjectTrack(track) {
    state.newProjectTrack = track;
    els.itemTrackGroup.querySelectorAll(".seg-btn").forEach((btn) => {
      const active = btn.dataset.projectTrack === track;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-checked", String(active));
    });
  }

  function showAddItemModal() {
    const folder = getActiveFolder();
    if (!folder) return;
    const isProjects = folder.id === "projects" || folder.art === "projects";
    els.newItemTitle.value = "";
    els.newItemBody.value = "";
    els.newItemUrl.value = "";
    els.itemTitleError.hidden = true;
    els.itemUrlError.hidden = true;
    els.itemTrackField.hidden = !isProjects;
    if (isProjects) {
      setProjectTrack(state.activeProjectTrack !== "All" ? state.activeProjectTrack : "Hardware");
    }
    setItemType("note");
    openModal(els.addItemModal, els.newItemTitle);
  }

  // Event listeners
  els.foldersGrid.addEventListener("click", (e) => {
    const folderBtn = e.target.closest("[data-folder-id]");
    if (folderBtn) openFolder(folderBtn.dataset.folderId);
  });

  els.emptyAddFolder.addEventListener("click", showAddFolderModal);

  els.backToSaved.addEventListener("click", () => closeFolder());

  els.emptyAddItem.addEventListener("click", showAddItemModal);

  els.itemFilters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-filter]");
    if (!chip) return;
    state.activeFilter = chip.dataset.filter;
    renderFolderView();
  });

  els.itemsGrid.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img && img.tagName === "IMG" && img.dataset.canColor) {
        const parent = img.parentElement;
        if (parent) {
          parent.innerHTML = `<svg viewBox="0 0 64 96" width="54" height="82" aria-hidden="true">
            <rect x="14" y="10" width="36" height="76" rx="6" fill="${escapeHtml(img.dataset.canColor)}" stroke="rgba(0,0,0,0.14)" stroke-width="1.5"/>
            <rect x="18" y="6" width="28" height="6" rx="2" fill="rgba(180,186,192,0.9)"/>
            <rect x="18" y="84" width="28" height="4" rx="2" fill="rgba(180,186,192,0.8)"/>
            <g transform="translate(15 26) scale(0.34)" fill="${escapeHtml(img.dataset.canAccent || "#95d600")}">${MONSTER_CLAW_PATHS}</g>
          </svg>`;
        }
      }
    },
    true
  );

  els.itemsGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const card = btn.closest("[data-item-id]");
    const folder = getActiveFolder();
    if (!card || !folder) return;
    const itemId = card.dataset.itemId;
    const item = folder.items.find((i) => i.id === itemId);
    if (!item) return;

    if (btn.dataset.action === "star") {
      item.starred = !item.starred;
      saveFolders();
      renderFolderView();
    } else if (btn.dataset.action === "delete-item") {
      folder.items = folder.items.filter((i) => i.id !== itemId);
      saveFolders();
      renderFolderView();
      showToast("Item removed");
    }
  });

  // Add folder form interactions
  els.newFolderName.addEventListener("input", () => {
    els.folderNameError.hidden = true;
    renderNewFolderPreview();
  });

  els.colorPicker.addEventListener("click", (e) => {
    const swatch = e.target.closest("[data-color-id]");
    if (!swatch) return;
    const found = PALETTE.find((p) => p.id === swatch.dataset.colorId);
    if (!found) return;
    state.newFolderColor = found;
    renderColorPicker();
    renderNewFolderPreview();
  });

  els.addFolderForm.querySelectorAll("[data-tab-side]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.newFolderTabSide = btn.dataset.tabSide;
      els.addFolderForm.querySelectorAll("[data-tab-side]").forEach((b) => {
        const active = b.dataset.tabSide === state.newFolderTabSide;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-checked", String(active));
      });
      renderNewFolderPreview();
    });
  });

  els.addFolderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = els.newFolderName.value.trim();
    if (!name) {
      els.folderNameError.hidden = false;
      els.newFolderName.focus();
      return;
    }

    const folder = {
      id: slugId(name),
      name,
      color: state.newFolderColor.color,
      backColor: state.newFolderColor.back,
      dark: Boolean(state.newFolderColor.dark),
      tabSide: state.newFolderTabSide,
      art: "generic",
      items: [],
    };

    state.folders.push(folder);
    state.showStarredOnly = false;
    state.searchQuery = "";
    els.searchInput.value = "";
    els.searchBar.hidden = true;
    saveFolders();
    closeModal(els.addFolderModal);
    closeFolder(false);
    showToast(`Created "${folder.name}"`);
  });

  // Add item form interactions
  els.itemTypeGroup.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-item-type]");
    if (btn) setItemType(btn.dataset.itemType);
  });

  els.newItemTitle.addEventListener("input", () => {
    els.itemTitleError.hidden = true;
  });

  els.newItemUrl.addEventListener("input", () => {
    els.itemUrlError.hidden = true;
  });

  els.addItemForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const folder = getActiveFolder();
    if (!folder) return;

    const title = els.newItemTitle.value.trim();
    if (!title) {
      els.itemTitleError.hidden = false;
      els.newItemTitle.focus();
      return;
    }

    let url = "";
    if (state.newItemType === "link") {
      const rawUrl = els.newItemUrl.value.trim();
      const validated = safeUrl(rawUrl);
      if (!validated) {
        els.itemUrlError.hidden = false;
        els.newItemUrl.focus();
        return;
      }
      url = validated;
    }

    const newItem = {
      id: `item-${Date.now().toString(36)}`,
      type: state.newItemType,
      title,
      body: els.newItemBody.value.trim(),
      summary: folder.id === "blog" || folder.id === "projects" ? els.newItemBody.value.trim().slice(0, 140) : "",
      topic: folder.id === "blog" ? "Notes" : undefined,
      cover: folder.id === "blog" ? "grid-folders" : undefined,
      track: folder.id === "projects" ? state.newProjectTrack : undefined,
      status: folder.id === "projects" ? "Active" : undefined,
      tags: folder.id === "projects" ? [state.newProjectTrack] : undefined,
      category: folder.id === "gear" ? "Desk" : undefined,
      icon: folder.id === "gear" ? "laptop" : undefined,
      spec: folder.id === "gear" ? todayShort() : undefined,
      url,
      color: folder.color,
      starred: false,
      date: todayShort(),
    };

    folder.items.unshift(newItem);
    state.activeFilter = "all";
    if (folder.id === "blog") {
      state.activeBlogTopic = "All";
      state.activeBlogPostId = null;
    }
    saveFolders();
    closeModal(els.addItemModal);
    renderFolderView();
    showToast("Item saved");
  });

  // Close modal buttons & backdrop click
  document.querySelectorAll("[data-close]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeModal(document.getElementById(btn.dataset.close));
    });
  });

  [els.addFolderModal, els.addItemModal].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
  });

  // Zine ("About me") interactions
  els.zineView.addEventListener("click", (e) => {
    const folder = getActiveFolder();
    if (!folder) return;

    const tocBtn = e.target.closest("[data-jump-entry]");
    if (tocBtn) {
      const target = document.getElementById(`zine-entry-${tocBtn.dataset.jumpEntry}`);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    const actionBtn = e.target.closest("[data-action]");
    if (!actionBtn) return;
    const card = actionBtn.closest("[data-item-id]");
    if (!card) return;
    const itemId = card.dataset.itemId;
    const item = folder.items.find((i) => i.id === itemId);
    if (!item) return;

    if (actionBtn.dataset.action === "star") {
      item.starred = !item.starred;
      saveFolders();
      renderZineView(folder);
    } else if (actionBtn.dataset.action === "delete-item") {
      folder.items = folder.items.filter((i) => i.id !== itemId);
      state.expandedZineIds.delete(itemId);
      saveFolders();
      renderZineView(folder);
      showToast("Entry removed");
    } else if (actionBtn.dataset.action === "toggle-expand") {
      if (state.expandedZineIds.has(itemId)) state.expandedZineIds.delete(itemId);
      else state.expandedZineIds.add(itemId);
      renderZineView(folder);
    }
  });

  // Blog folder interactions
  els.blogView.addEventListener("click", (e) => {
    const folder = getActiveFolder();
    if (!folder) return;

    const topicBtn = e.target.closest("[data-blog-topic]");
    if (topicBtn) {
      state.activeBlogTopic = topicBtn.dataset.blogTopic;
      renderBlogView(folder);
      return;
    }

    const openBtn = e.target.closest("[data-blog-open]");
    if (openBtn) {
      state.activeBlogPostId = openBtn.dataset.blogOpen;
      renderBlogView(folder);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const actionBtn = e.target.closest("[data-blog-action]");
    if (!actionBtn) return;

    if (actionBtn.dataset.blogAction === "back") {
      state.activeBlogPostId = null;
      renderBlogView(folder);
    } else if (actionBtn.dataset.blogAction === "star") {
      const post = folder.items.find((i) => i.id === actionBtn.dataset.postId);
      if (post) {
        post.starred = !post.starred;
        saveFolders();
        renderBlogView(folder);
      }
    }
  });

  // Projects folder interactions
  els.projectsView.addEventListener("click", (e) => {
    const folder = getActiveFolder();
    if (!folder) return;

    const trackBtn = e.target.closest("[data-select-track]");
    if (trackBtn) {
      const chosen = trackBtn.dataset.selectTrack;
      state.activeProjectTrack = chosen === state.activeProjectTrack && chosen !== "All" ? "All" : chosen;
      renderProjectsView(folder);
      return;
    }

    const starBtn = e.target.closest('[data-project-action="star"]');
    if (starBtn) {
      e.stopPropagation();
      const row = starBtn.closest("[data-project-id]");
      const item = row ? folder.items.find((i) => i.id === row.dataset.projectId) : null;
      if (item) {
        item.starred = !item.starred;
        saveFolders();
        renderProjectsView(folder);
      }
      return;
    }

    const openEl = e.target.closest("[data-project-open]");
    if (openEl) {
      window.location.href = `project.html?id=${encodeURIComponent(openEl.dataset.projectOpen)}`;
    }
  });

  els.projectsView.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const openEl = e.target.closest("[data-project-open]");
    if (!openEl || e.target.closest("button")) return;
    e.preventDefault();
    window.location.href = `project.html?id=${encodeURIComponent(openEl.dataset.projectOpen)}`;
  });

  els.itemTrackGroup.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-project-track]");
    if (btn) setProjectTrack(btn.dataset.projectTrack);
  });

  // My Gear folder interactions
  els.gearView.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img && img.tagName === "IMG" && img.dataset.fallbackSrc && img.getAttribute("src") !== img.dataset.fallbackSrc) {
        img.src = img.dataset.fallbackSrc;
      }
    },
    true
  );

  els.gearView.addEventListener("click", (e) => {
    const folder = getActiveFolder();
    if (!folder) return;

    const catBtn = e.target.closest("[data-gear-cat]");
    if (catBtn) {
      state.activeGearCategory = catBtn.dataset.gearCat;
      renderGearView(folder);
      return;
    }

    const starBtn = e.target.closest('[data-gear-action="star"]');
    if (starBtn) {
      e.preventDefault();
      e.stopPropagation();
      const card = starBtn.closest("[data-gear-id]");
      const item = card ? folder.items.find((i) => i.id === card.dataset.gearId) : null;
      if (item) {
        item.starred = !item.starred;
        saveFolders();
        renderGearView(folder);
      }
    }
  });

  // Contact folder interactions
  els.contactView.addEventListener("click", (e) => {
    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      const value = copyBtn.dataset.copy;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(value).then(
          () => showToast(`Copied ${value}`),
          () => showToast("Copy unavailable")
        );
      } else {
        showToast("Copy unavailable");
      }
    }
  });

  els.contactView.addEventListener("submit", (e) => {
    if (e.target.id === "contact-note-form") {
      e.preventDefault();
      const folder = getActiveFolder();
      const data = new FormData(e.target);
      const sender = String(data.get("sender") || "").trim();
      const message = String(data.get("message") || "").trim();
      if (!sender || !message) return;
      if (folder) {
        folder.items.unshift({
          id: `msg-${Date.now().toString(36)}`,
          type: "note",
          title: `Note from ${sender}`,
          body: message,
          starred: false,
          date: todayShort(),
        });
        saveFolders();
      }
      e.target.reset();
      showToast("Message dropped locally");
    }
  });

  // Search
  els.searchInput.addEventListener("input", () => {
    state.searchQuery = els.searchInput.value;
    if (state.activeFolderId) closeFolder();
    else renderHome();
  });

  els.clearSearch.addEventListener("click", () => {
    state.searchQuery = "";
    els.searchInput.value = "";
    els.searchBar.hidden = true;
    renderHome();
  });

  // Avatar button returns home
  document.getElementById("reset-demo-btn").addEventListener("click", () => {
    state.showStarredOnly = false;
    state.searchQuery = "";
    els.searchInput.value = "";
    els.searchBar.hidden = true;
    closeFolder();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!els.addFolderModal.hidden) {
        closeModal(els.addFolderModal);
      } else if (!els.addItemModal.hidden) {
        closeModal(els.addItemModal);
      } else if (state.activeBlogPostId) {
        state.activeBlogPostId = null;
        renderFolderView();
      } else if (state.activeFolderId) {
        closeFolder();
      }
    } else if (e.key === "/" && !e.target.closest("input, textarea") && els.addFolderModal.hidden && els.addItemModal.hidden) {
      e.preventDefault();
      if (state.activeFolderId) closeFolder();
      els.searchBar.hidden = false;
      els.searchInput.focus();
    }
  });

  // Back/forward browser history support
  window.addEventListener("popstate", () => {
    const match = location.hash.match(/^#folder\/(.+)$/);
    if (match) {
      openFolder(decodeURIComponent(match[1]), false);
    } else {
      closeFolder(false);
    }
  });

  // Initial render
  const initialMatch = location.hash.match(/^#folder\/(.+)$/);
  if (initialMatch && state.folders.some((f) => f.id === decodeURIComponent(initialMatch[1]))) {
    openFolder(decodeURIComponent(initialMatch[1]), false);
  } else {
    renderHome();
  }
})();
