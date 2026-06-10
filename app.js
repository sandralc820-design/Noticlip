const newsItems = [
  {
    id: 1,
    type: "video",
    pace: "quick",
    durationSeconds: 50,
    category: "Musica",
    publisher: "Cultura Pop",
    handle: "culturapop",
    avatar: "https://ui-avatars.com/api/?name=CP&background=111111&color=36d6ff&rounded=true&bold=true",
    headline:
      "La idea de escribir otro disco me aterrorizaba: tres anos para volver a empezar.",
    summary:
      "Un clip sobre el miedo creativo, el bloqueo y la presion de publicar despues de un proyecto que ya marco una etapa.",
    body: [
      "La pieza resume una tension muy reconocible en la musica: cuando el siguiente disco deja de ser una promesa y se convierte en una carga.",
      "La espera, los descartes y el miedo a repetirse explican por que algunos procesos creativos se alargan mucho mas de lo previsto.",
      "En Noticlip, este formato funciona como noticia audiovisual breve: se reproduce al llegar a ella y se pausa al seguir bajando."
    ],
    video: "assets/disco-terror.mp4",
    likes: 18400,
    comments: 217,
    saves: 1206,
    shares: 344,
    tags: ["Musica", "Cultura", "Entrevista"]
  },
  {
    id: 2,
    type: "video",
    pace: "quick",
    durationSeconds: 96,
    category: "Television",
    publisher: "Television al Dia",
    handle: "tvaldia",
    avatar: "https://ui-avatars.com/api/?name=TV&background=ff4d74&color=fff&rounded=true&bold=true",
    headline:
      "Pasapalabra contra El Rosco: la intrahistoria de una batalla judicial historica.",
    summary:
      "Una disputa por derechos, formatos y television que termino convirtiendose en uno de los casos mas comentados del entretenimiento espanol.",
    body: [
      "El caso no fue solo una pelea entre cadenas. Tambien puso sobre la mesa como se protegen los formatos televisivos cuando un programa se convierte en ritual diario.",
      "La cronologia ayuda a entender por que una mecanica aparentemente sencilla puede acabar teniendo un enorme valor comercial.",
      "Este clip queda integrado como noticia de video en el feed y se activa automaticamente al hacer scroll hasta el."
    ],
    video: "assets/pasapalabra-batalla.mp4",
    likes: 23600,
    comments: 604,
    saves: 1810,
    shares: 899,
    tags: ["Television", "Judicial", "Pasapalabra"]
  },
  {
    id: 3,
    type: "video",
    pace: "quick",
    durationSeconds: 56,
    category: "Politica",
    publisher: "Actualidad",
    handle: "actualidad",
    avatar: "https://ui-avatars.com/api/?name=A&background=36d6ff&color=081014&rounded=true&bold=true",
    headline:
      "Primer cara a cara entre Pedro Sanchez y Alberto Nunez Feijoo tras la imputacion.",
    summary:
      "El enfrentamiento parlamentario marca el tono politico de la jornada tras una decision judicial de alto impacto.",
    body: [
      "El intercambio concentra los marcos de ambos partidos: responsabilidad institucional, desgaste del rival y control del relato publico.",
      "La noticia funciona especialmente bien en formato clip porque permite ver tono, gesto y respuesta sin salir del feed.",
      "Al desplazarte a otra pieza, el video se pausa automaticamente para que el consumo sea fluido."
    ],
    video: "assets/cara-a-cara.mp4",
    likes: 34800,
    comments: 1240,
    saves: 956,
    shares: 2110,
    tags: ["Politica", "Sanchez", "Feijoo"]
  },
  {
    id: 4,
    type: "video",
    pace: "quick",
    durationSeconds: 36,
    category: "Actualidad",
    publisher: "Ac2ality",
    handle: "ac2ality",
    verified: true,
    avatar: "https://ui-avatars.com/api/?name=A2&background=111111&color=36d6ff&rounded=true&bold=true",
    headline: "La ultima hora que Ac2ality resume en menos de un minuto.",
    summary: "Una noticia de actualidad contada en formato breve, directo y completamente vertical.",
    body: [
      "Ac2ality transforma la ultima hora en una pieza breve que conserva las imagenes y los datos esenciales.",
      "El formato entra en el modo rapido de Noticlip porque dura menos de tres minutos.",
      "La atribucion del medio permanece visible durante toda la reproduccion."
    ],
    video: "assets/ac2ality.mp4",
    likes: 42100,
    comments: 814,
    saves: 2300,
    shares: 1700,
    tags: ["Actualidad", "Ac2ality", "Ultima hora"]
  },
  {
    id: 5,
    type: "video",
    pace: "slow",
    durationSeconds: 278,
    category: "Sociedad",
    publisher: "ABC",
    handle: "abc_es",
    verified: true,
    avatar: "https://ui-avatars.com/api/?name=ABC&background=ffffff&color=111111&rounded=true&bold=true",
    headline: "La historia y el esfuerzo detras de una torre humana multitudinaria.",
    summary: "ABC sigue una exhibicion colectiva que convierte coordinacion, tradicion y riesgo en un relato de largo formato.",
    body: [
      "La pieza muestra la preparacion y la tension de una torre humana ante miles de espectadores.",
      "Con cuatro minutos y medio de duracion, forma parte del modo pausado de Noticlip.",
      "Al girar el telefono, el video se presenta en horizontal y con controles de reproduccion."
    ],
    video: "assets/abc-videoplayback.mp4",
    likes: 19600,
    comments: 512,
    saves: 1400,
    shares: 883,
    tags: ["Sociedad", "ABC", "Tradicion"]
  },
  {
    id: 6,
    type: "video",
    pace: "slow",
    durationSeconds: 590,
    category: "Internacional",
    publisher: "Noticias Ilustradas",
    handle: "noticiasilustradas",
    verified: true,
    avatar: "https://ui-avatars.com/api/?name=NI&background=ff4d74&color=ffffff&rounded=true&bold=true",
    headline: "Que ha pasado con Henry Nowak en Reino Unido.",
    summary: "Noticias Ilustradas reconstruye el caso de Henry Nowak mediante narracion, contexto y recursos graficos.",
    body: [
      "La pieza desarrolla el caso durante casi diez minutos para explicar antecedentes y consecuencias.",
      "Aunque el contenido original es vertical, Noticlip lo integra sin recortarlo dentro del modo pausado.",
      "El formato largo permite seguir una historia completa sin la urgencia del scroll rapido."
    ],
    video: "assets/henry-nowak-noticias-ilustradas.mp4",
    likes: 53700,
    comments: 1700,
    saves: 8100,
    shares: 3100,
    tags: ["Internacional", "Reino Unido", "Henry Nowak"]
  },
  {
    id: 7,
    type: "video",
    pace: "slow",
    durationSeconds: 571,
    category: "Cultura",
    publisher: "El Mundo",
    handle: "elmundoes",
    verified: true,
    avatar: "https://ui-avatars.com/api/?name=EM&background=efd95a&color=111111&rounded=true&bold=true",
    headline: "El Mundo entra en el universo creativo de una figura de la cultura contemporanea.",
    summary: "Un perfil audiovisual de largo formato que acompana al protagonista dentro de su espacio de trabajo.",
    body: [
      "El reportaje observa el proceso creativo desde dentro y deja espacio para escuchar al protagonista.",
      "Sus nueve minutos y medio encajan en la experiencia horizontal de Noticlip.",
      "Los controles permiten detenerse, avanzar y retomar el video con un ritmo menos impulsivo."
    ],
    video: "assets/el-mundo-videoplayback.mp4",
    likes: 31800,
    comments: 744,
    saves: 4200,
    shares: 1300,
    tags: ["Cultura", "El Mundo", "Entrevista"]
  }
];

const opinionItems = [];

function detectExperienceMode() {
  const landscape = window.innerWidth > window.innerHeight;
  const mobileLike = window.matchMedia("(pointer: coarse)").matches || window.innerWidth <= 950;
  return landscape && mobileLike ? "slow" : "quick";
}

const mobileDemo = new URLSearchParams(window.location.search).get("demo") === "1";

const state = {
  view: mobileDemo ? "main" : "auth",
  activeTab: "home",
  feedType: "forYou",
  experienceMode: detectExperienceMode(),
  saved: new Set(),
  liked: new Set(),
  following: new Set(),
  commentsOpenFor: null,
  readingArticle: null,
  compactReading: false,
  cleanMode: false,
  soundOn: true,
  alerts: true,
  query: "",
  selectedTopic: null,
  userComments: {}
};

const app = document.querySelector("#app");
let toastTimer = 0;
let observer = null;
let pressTimer = 0;
let longPressTriggered = false;

const icons = {
  google: () =>
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M22.6 12.2c0-.8-.1-1.5-.2-2.2H12v4.2h5.9c-.3 1.4-1.1 2.5-2.2 3.3v2.7h3.6c2.1-1.9 3.3-4.7 3.3-8z"/><path fill="#34A853" d="M12 24c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.5H2.2V18C4 21.5 7.7 24 12 24z"/><path fill="#FBBC05" d="M5.8 14.1c-.2-.7-.3-1.4-.3-2.1s.1-1.4.3-2.1V7.1H2.2C1.4 8.6 1 10.2 1 12s.4 3.4 1.2 4.9l3.6-2.8z"/><path fill="#EA4335" d="M12 4.4c1.6 0 3.1.6 4.2 1.6l3.2-3.1C17.5 1.1 15 0 12 0 7.7 0 4 2.5 2.2 6.1l3.6 2.8C6.7 6.3 9.1 4.4 12 4.4z"/></svg>`,
  home: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 10.8 9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M9.5 20v-6h5v6"/></svg>`,
  search: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>`,
  bookmark: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.5 3.5h11A1.5 1.5 0 0 1 19 5v16l-7-3.2L5 21V5a1.5 1.5 0 0 1 1.5-1.5z"/></svg>`,
  user: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.4-4.2 4-6 8-6s6.6 1.8 8 6"/></svg>`,
  heart: () =>
    `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.4 10.6 20C5.5 15.4 2 12.2 2 8.4 2 5.4 4.4 3 7.4 3c1.8 0 3.5.8 4.6 2.1C13.1 3.8 14.8 3 16.6 3 19.6 3 22 5.4 22 8.4c0 3.8-3.5 7-8.6 11.6L12 21.4z"/></svg>`,
  comment: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3C6.5 3 2 6.8 2 11.4c0 2.7 1.6 5.1 4 6.6-.2.9-.7 1.9-1.3 2.8-.2.3.1.7.5.6 1.7-.4 3-1.1 4-1.8.9.2 1.8.3 2.8.3 5.5 0 10-3.8 10-8.5S17.5 3 12 3z"/></svg>`,
  share: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 4.1v3.6C8.5 8 4.4 11.2 2.5 17.3c-.2.7.7 1.1 1.2.6 2.6-2.7 5.8-3.9 10.3-3.9v3.9c0 .8 1 .2 1.6-.4L22 12l-6.4-7.4c-.6-.6-1.6-.2-1.6.5z"/></svg>`,
  play: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`,
  pen: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m16.9 3.7 3.4 3.4"/><path d="M19 9 8.7 19.3 4 20l.7-4.7L15 5"/></svg>`,
  back: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>`,
  x: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>`,
  send: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>`,
  check: () =>
    `<svg class="verified" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2 2.1 2.3 3.1-.4.7 3 2.8 1.4-1.4 2.8 1.4 2.8-2.8 1.4-.7 3-3.1-.4L12 22l-2.1-2.3-3.1.4-.7-3-2.8-1.4 1.4-2.8-1.4-2.8 2.8-1.4.7-3 3.1.4L12 2Zm-1 13.2 5.4-5.4-1.5-1.5-3.9 3.9-1.9-1.9-1.5 1.5 3.4 3.4Z"/></svg>`,
  settings: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7Z"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8 1.7 1.7 0 0 0 1.5 1h.2a2 2 0 0 1 0 4h-.2a1.7 1.7 0 0 0-1.5 1Z"/></svg>`,
  volume: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5L11 19V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18.5 5.5a9 9 0 0 1 0 13"/></svg>`,
  volumeOff: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6.5 9H3v6h3.5L11 19V5Z"/><path d="m17 9 4 4"/><path d="m21 9-4 4"/></svg>`,
  clean: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>`,
  restore: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4v5H4"/><path d="M15 4v5h5"/><path d="M9 20v-5H4"/><path d="M15 20v-5h5"/></svg>`,
  rotate: () =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="3" width="12" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 6-7"/><path d="m3 5 .1 4 4-.7"/></svg>`
};

function allItems() {
  return [...newsItems, ...opinionItems];
}

function formatCount(value) {
  if (value >= 1000000) return `${(value / 1000000).toFixed(1).replace(".", ",")} M`;
  if (value >= 1000) {
    const short = value / 1000;
    return `${Number.isInteger(short) ? short : short.toFixed(1).replace(".", ",")} mil`;
  }
  return String(value);
}

function formatDuration(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remaining = Math.round(seconds % 60);
  return `${minutes}:${String(remaining).padStart(2, "0")}`;
}

function showToast(message) {
  clearTimeout(toastTimer);
  const existing = app.querySelector(".toast");
  if (existing) existing.remove();
  app.insertAdjacentHTML("beforeend", `<div class="toast" role="status">${message}</div>`);
  toastTimer = window.setTimeout(() => {
    app.querySelector(".toast")?.remove();
  }, 2300);
}

function setState(patch) {
  Object.assign(state, patch);
  render();
}

function render() {
  cleanupMedia();
  app.innerHTML = state.view === "auth" ? renderLogin() : renderMain();
  bindEvents();
  syncVideoSound();
  setupMediaObserver();
}

function renderLogin() {
  return `
    <section class="login">
      <div class="login-panel">
        <h1 class="login-logo">Noticlip<span class="brand-mark">.</span></h1>
        <p class="login-subtitle">Tu feed de noticias sin ruido.</p>
        <form class="field-stack" data-action="login">
          <input class="text-field" type="email" autocomplete="email" placeholder="Correo electronico" aria-label="Correo electronico" />
          <input class="text-field" type="password" autocomplete="current-password" placeholder="Contrasena" aria-label="Contrasena" />
          <button class="primary-btn" type="submit">${icons.play()} Entrar al feed</button>
        </form>
        <div class="divider">O continuar con</div>
        <button class="secondary-btn" type="button" data-action="login">${icons.google()} Google</button>
      </div>
    </section>
  `;
}

function renderMain() {
  const articleLayer = state.readingArticle ? renderReader(state.readingArticle) : "";
  const commentsLayer = state.commentsOpenFor ? renderComments(state.commentsOpenFor) : "";
  const content = state.activeTab === "home" ? renderHome() : renderPanel();
  const cleanHome = state.cleanMode && state.activeTab === "home" && !state.readingArticle && !state.commentsOpenFor;
  const header = cleanHome ? "" : state.activeTab === "home" ? renderHomeHeader() : renderSimpleHeader();
  return `
    ${header}
    ${content}
    ${cleanHome ? renderCleanRestore() : renderBottomNav()}
    ${articleLayer}
    ${commentsLayer}
  `;
}

function renderCleanRestore() {
  return `
    <button class="clean-restore" data-clean-toggle aria-label="Mostrar controles">
      ${icons.restore()}
    </button>
  `;
}

function renderHomeHeader() {
  const slowMode = state.experienceMode === "slow";
  return `
    <header class="topbar">
      <div class="topbar-row">
        <div class="brand">Noticlip<span class="brand-mark">.</span></div>
        <nav class="feed-toggle" aria-label="Tipo de feed">
          <button class="feed-tab ${state.feedType === "following" ? "active" : ""}" data-feed="following">Siguiendo</button>
          <button class="feed-tab ${state.feedType === "forYou" ? "active" : ""}" data-feed="forYou">Para ti</button>
        </nav>
        <button class="mode-chip ${slowMode ? "slow" : ""}" data-mode-toggle aria-label="Cambiar ritmo de noticias">
          ${icons.rotate()}
          <span>${slowMode ? "Pausa" : "Rapido"}</span>
        </button>
      </div>
    </header>
  `;
}

function renderSimpleHeader() {
  if (state.readingArticle) return "";
  return `<header class="screen-titlebar"><div class="brand">Noticlip<span class="brand-mark">.</span></div></header>`;
}

function getFeedItems() {
  const feedItems = newsItems.filter((item) => item.pace === state.experienceMode);
  if (state.feedType === "following") {
    const followed = feedItems.filter((item) => state.following.has(item.id));
    return followed.length ? followed : feedItems.slice(0, 2);
  }
  return feedItems;
}

function renderHome() {
  const items = getFeedItems();
  return `
    <section class="feed ${state.cleanMode ? "clean-feed" : ""}" id="feed" aria-label="Feed de noticias">
      ${items.map(renderClip).join("")}
    </section>
  `;
}

function renderClip(item) {
  const liked = state.liked.has(item.id);
  const saved = state.saved.has(item.id);
  const following = state.following.has(item.id);
  const likeCount = item.likes + (liked ? 1 : 0);
  const saveCount = item.saves + (saved ? 1 : 0);
  return `
    <article class="clip video-clip ${item.pace === "slow" ? "slow-clip" : "quick-clip"}" data-clip-id="${item.id}">
      ${renderClipMedia(item)}
      <div class="pause-badge hidden">${icons.play()}</div>
      <div class="clip-info">
        <div class="publisher-row">
          <p class="publisher"><strong>${item.publisher}</strong><span>@${item.handle}</span></p>
          <span class="duration-chip">${formatDuration(item.durationSeconds)}</span>
        </div>
        <p class="headline">${item.headline}</p>
        <button class="read-btn" data-read="${item.id}">${icons.pen()} Leer mas</button>
      </div>
      <aside class="action-rail" aria-label="Acciones">
        <button class="avatar-action" data-follow="${item.id}" aria-label="${following ? "Siguiendo" : "Seguir"} a ${item.publisher}">
          <img src="${item.avatar}" alt="${item.publisher}" />
          ${following ? "" : `<span class="follow-dot">+</span>`}
        </button>
        <button class="action-btn ${liked ? "liked" : ""}" data-like="${item.id}" aria-label="Me gusta">
          ${icons.heart()}<span>${formatCount(likeCount)}</span>
        </button>
        <button class="action-btn" data-comments="${item.id}" aria-label="Comentarios">
          ${icons.comment()}<span>${formatCount(item.comments + getComments(item.id).length)}</span>
        </button>
        <button class="action-btn ${saved ? "saved" : ""}" data-save="${item.id}" aria-label="Guardar">
          ${icons.bookmark()}<span>${formatCount(saveCount)}</span>
        </button>
        <button class="action-btn" data-share="${item.id}" aria-label="Compartir">
          ${icons.share()}<span>${formatCount(item.shares)}</span>
        </button>
      </aside>
    </article>
  `;
}

function renderClipMedia(item) {
  if (item.video) {
    const poster = item.image ? ` poster="${item.image}"` : "";
    const longControls = item.pace === "slow" ? " controls" : " loop";
    return `<video class="clip-media" src="${item.video}"${poster}${longControls} playsinline preload="metadata"></video>`;
  }

  const images = item.images?.length ? item.images : [item.image];
  if (images.length > 1) {
    return `
      <div class="clip-carousel" data-carousel="${item.id}">
        <div class="carousel-track">
          ${images
            .map(
              (image, index) => `
                <div class="carousel-slide">
                  <img class="carousel-image" src="${image}" alt="${item.publisher} imagen ${index + 1}" />
                </div>
              `
            )
            .join("")}
        </div>
        <div class="carousel-dots" aria-hidden="true">
          ${images.map((_, index) => `<span class="${index === 0 ? "active" : ""}"></span>`).join("")}
        </div>
      </div>
    `;
  }

  return `<img class="clip-media clip-image-media" src="${item.image}" alt="">`;
}

function renderPanel() {
  if (state.activeTab === "search") return renderSearch();
  if (state.activeTab === "saved") return renderSaved();
  return renderProfile();
}

function renderSearch() {
  const topics = [
    { tag: "Politica", meta: "Cara a cara y contexto" },
    { tag: "Television", meta: "Pasapalabra y formatos" },
    { tag: "Internacional", meta: "Historias explicadas" },
    { tag: "Cultura", meta: "Entrevistas y perfiles" }
  ];
  const q = state.query.trim().toLowerCase();
  const filtered = allItems().filter((item) => {
    const haystack = `${item.headline} ${item.category} ${item.publisher} ${item.tags.join(" ")}`.toLowerCase();
    const matchesQuery = q ? haystack.includes(q) : true;
    const matchesTopic = state.selectedTopic ? haystack.includes(topicQuery(state.selectedTopic)) : true;
    return matchesQuery && matchesTopic;
  });

  return `
    <section class="panel-screen" aria-label="Explorar">
      <div class="search-box">
        ${icons.search()}
        <input class="search-input" type="search" placeholder="Buscar medios o temas..." value="${escapeHtml(state.query)}" aria-label="Buscar" />
      </div>
      <h1 class="section-heading">En tendencia</h1>
      <div class="topic-grid">
        ${topics
          .map(
            (topic, index) => `
              <button class="topic-btn" data-topic="${topic.tag}">
                <span class="topic-rank">${index + 1}</span>
                <span><span class="topic-title">#${topic.tag}</span><span class="topic-meta">${topic.meta}</span></span>
                ${state.selectedTopic === topic.tag ? icons.check() : ""}
              </button>
            `
          )
          .join("")}
      </div>
      <h2 class="section-heading result-heading">${state.selectedTopic || state.query ? "Resultados" : "Para leer ahora"}</h2>
      <div class="result-list">
        ${filtered.length ? filtered.map(renderStoryRow).join("") : renderEmpty("search", "No hay resultados con ese filtro.")}
      </div>
    </section>
  `;
}

function renderSaved() {
  const saved = allItems().filter((item) => state.saved.has(item.id));
  return `
    <section class="panel-screen" aria-label="Guardados">
      <h1 class="section-heading">Guardados</h1>
      <div class="saved-list">
        ${saved.length ? saved.map(renderStoryRow).join("") : renderEmpty("bookmark", "Tu coleccion esta vacia.")}
      </div>
    </section>
  `;
}

function renderProfile() {
  return `
    <section class="panel-screen" aria-label="Perfil">
      <div class="profile-head">
        <img src="https://i.pravatar.cc/160?u=lector-pro" alt="Usuario Nuevo" />
        <h1>Usuario Nuevo</h1>
        <p>@lector_pro</p>
        <div class="profile-stats">
          <span><strong>${state.following.size || 2}</strong>Siguiendo</span>
          <span><strong>${state.saved.size}</strong>Guardados</span>
          <span><strong>${state.liked.size}</strong>Me gusta</span>
        </div>
      </div>

      <section class="profile-section">
        <div class="section-label">${icons.settings()}<h2>Ajustes</h2></div>
        <div class="settings-list">
          <button class="settings-item" data-toggle-setting="alerts">
            <span>Alertas de ultima hora</span>
            <span class="switch ${state.alerts ? "active" : ""}" aria-hidden="true"></span>
          </button>
          <button class="settings-item" data-toggle-setting="compactReading">
            <span>Lectura compacta</span>
            <span class="switch ${state.compactReading ? "active" : ""}" aria-hidden="true"></span>
          </button>
          <button class="settings-item" data-action="logout">
            <span>Cerrar sesion</span>
            ${icons.back()}
          </button>
        </div>
      </section>
    </section>
  `;
}

function renderStoryRow(item) {
  const thumb = getPrimaryImage(item);
  const media = item.video && !item.image
    ? `<span class="story-thumb video-thumb">${icons.play()}</span>`
    : `<img src="${thumb}" alt="" />`;
  return `
    <button class="story-row" data-read="${item.id}">
      ${media}
      <span>
        <span class="eyebrow">${item.category}</span>
        <h3>${item.headline}</h3>
        <span class="muted">${item.publisher}</span>
      </span>
    </button>
  `;
}

function renderOpinionCard(item) {
  return `
    <button class="opinion-card" data-read="${item.id}">
      <div class="author-line">
        <img src="${item.avatar}" alt="${item.publisher}" />
        <span>
          <span class="author-name">${item.publisher}${item.verified ? icons.check() : ""}</span>
          <span class="author-role">${item.role}</span>
        </span>
      </div>
      <span class="eyebrow">${item.category}</span>
      <h3>${item.headline}</h3>
    </button>
  `;
}

function renderEmpty(iconName, text) {
  return `
    <div class="empty-state">
      <div>
        ${icons[iconName] ? icons[iconName]() : icons.search()}
        <p>${text}</p>
      </div>
    </div>
  `;
}

function renderBottomNav() {
  const tabs = [
    ["home", "Inicio", icons.home],
    ["search", "Explorar", icons.search],
    ["saved", "Guardados", icons.bookmark],
    ["profile", "Perfil", icons.user]
  ];
  return `
    <nav class="bottom-nav" aria-label="Navegacion principal">
      ${tabs
        .map(([tab, label, icon]) => {
          const badge = tab === "saved" && state.saved.size ? `<span class="nav-badge">${state.saved.size}</span>` : "";
          return `
            <button class="nav-btn ${state.activeTab === tab ? "active" : ""}" data-tab="${tab}">
              ${icon()}${badge}<span>${label}</span>
            </button>
          `;
        })
        .join("")}
    </nav>
  `;
}

function renderReader(item) {
  const saved = state.saved.has(item.id);
  const body = getReaderParagraphs(item).map((paragraph) => `<p>${paragraph}</p>`).join("");
  const hero = renderReaderMedia(item);
  return `
    <article class="reader" aria-label="Noticia completa">
      <header class="reader-top">
        <button class="tool-btn" data-close-reader aria-label="Volver">${icons.back()}</button>
        <span class="reader-source">${item.publisher}</span>
      </header>
      ${hero}
      <div class="reader-body ${state.compactReading ? "compact" : ""}">
        <span class="eyebrow">${item.category}</span>
        <h1>${item.headline}</h1>
        <div class="reader-author">
          <img src="${item.avatar}" alt="${item.publisher}" />
          <span>
            <strong>${item.publisher}${item.verified ? icons.check() : ""}</strong>
            <span class="muted">${item.role || "Redaccion Noticlip"}</span>
          </span>
          <button class="tool-btn ${saved ? "saved" : ""}" data-save="${item.id}" aria-label="Guardar">${icons.bookmark()}</button>
        </div>
        <div class="reader-text">${body}</div>
      </div>
    </article>
  `;
}

function getPrimaryImage(item) {
  return item.image || item.images?.[0] || item.avatar;
}

function renderReaderMedia(item) {
  if (item.video) {
    const poster = item.image ? ` poster="${item.image}"` : "";
    return `<video class="reader-hero" src="${item.video}"${poster} controls autoplay playsinline></video>`;
  }

  const images = item.images?.length ? item.images : [item.image];
  if (images.length > 1) {
    return `
      <div class="reader-gallery">
        ${images.map((image, index) => `<img class="reader-hero" src="${image}" alt="${item.publisher} imagen ${index + 1}">`).join("")}
      </div>
    `;
  }

  return `<img class="reader-hero" src="${getPrimaryImage(item)}" alt="">`;
}

function getReaderParagraphs(item) {
  if (state.compactReading) {
    return [item.summary || item.body?.[0], item.body?.[0]].filter(Boolean).slice(0, 2);
  }

  const expanded = item.expandedBody || [
    "La pieza se integra en un formato pensado para pasar de la imagen al contexto sin perder el ritmo del feed.",
    "El desarrollo completo puede sumar antecedentes, reacciones y claves de lectura para quien quiera ir mas alla del titular.",
    "Asi conviven los posts visuales, los videos y las noticias de lectura larga dentro de la misma experiencia."
  ];

  return [...(item.body || []), ...expanded];
}

function renderComments(itemId) {
  const item = allItems().find((entry) => entry.id === itemId);
  const comments = [
    { name: "Marta", avatar: "https://i.pravatar.cc/90?u=marta", text: "Me gusta que el resumen vaya directo al punto." },
    { name: "Diego", avatar: "https://i.pravatar.cc/90?u=diego", text: "Faltaria ver el dato por comunidades, ahi cambia mucho." },
    ...(state.userComments[itemId] || [])
  ];
  return `
    <section class="comments-sheet" aria-label="Comentarios">
      <header class="sheet-head">
        <h2>${comments.length} comentarios</h2>
        <button class="tool-btn" data-close-comments aria-label="Cerrar comentarios">${icons.x()}</button>
      </header>
      <div class="comments-list">
        ${comments
          .map(
            (comment) => `
              <div class="comment">
                <img src="${comment.avatar}" alt="${comment.name}" />
                <span><strong>${comment.name}</strong><p>${comment.text}</p></span>
              </div>
            `
          )
          .join("")}
      </div>
      <form class="comment-form" data-comment-form="${item.id}">
        <input type="text" placeholder="Anadir comentario..." aria-label="Anadir comentario" />
        <button type="submit" aria-label="Enviar">${icons.send()}</button>
      </form>
    </section>
  `;
}

function bindEvents() {
  app.querySelector("form[data-action='login']")?.addEventListener("submit", (event) => {
    event.preventDefault();
    setState({ view: "main", activeTab: "home", cleanMode: false, soundOn: true });
    showToast("Bienvenida a Noticlip");
  });

  app.querySelectorAll("button[data-action='login']").forEach((el) => {
    el.addEventListener("click", (event) => {
      event.preventDefault();
      setState({ view: "main", activeTab: "home", cleanMode: false, soundOn: true });
      showToast("Bienvenida a Noticlip");
    });
  });

  app.querySelectorAll("[data-feed]").forEach((button) => {
    button.addEventListener("click", () => setState({ feedType: button.dataset.feed }));
  });

  app.querySelector("[data-mode-toggle]")?.addEventListener("click", () => {
    const nextMode = state.experienceMode === "quick" ? "slow" : "quick";
    state.experienceMode = nextMode;
    render();
    showToast(nextMode === "slow" ? "Ritmo pausado: noticias de 3 a 10 min" : "Ritmo rapido: noticias de menos de 3 min");
  });

  app.querySelectorAll("[data-tab]").forEach((button) => {
    button.addEventListener("click", () => setState({ activeTab: button.dataset.tab, readingArticle: null, commentsOpenFor: null, cleanMode: false }));
  });

  app.querySelectorAll("[data-like]").forEach((button) => {
    button.addEventListener("click", () => toggleSet("liked", Number(button.dataset.like), "Te gusta", "Me gusta eliminado"));
  });

  app.querySelectorAll("[data-save]").forEach((button) => {
    button.addEventListener("click", () => toggleSet("saved", Number(button.dataset.save), "Guardada", "Eliminada de guardados"));
  });

  app.querySelectorAll("[data-follow]").forEach((button) => {
    button.addEventListener("click", () => toggleSet("following", Number(button.dataset.follow), "Medio seguido", "Has dejado de seguirlo"));
  });

  app.querySelectorAll("[data-read]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = allItems().find((entry) => entry.id === Number(button.dataset.read));
      setState({ readingArticle: item, commentsOpenFor: null });
    });
  });

  app.querySelectorAll("[data-comments]").forEach((button) => {
    button.addEventListener("click", () => setState({ commentsOpenFor: Number(button.dataset.comments) }));
  });

  app.querySelectorAll("[data-share]").forEach((button) => {
    button.addEventListener("click", () => shareItem(Number(button.dataset.share)));
  });

  app.querySelectorAll("[data-clean-toggle]").forEach((button) => {
    button.addEventListener("click", () => toggleCleanMode());
  });

  app.querySelectorAll("[data-carousel-prev]").forEach((button) => {
    button.addEventListener("click", () => moveCarousel(Number(button.dataset.carouselPrev), -1));
  });

  app.querySelectorAll("[data-carousel-next]").forEach((button) => {
    button.addEventListener("click", () => moveCarousel(Number(button.dataset.carouselNext), 1));
  });

  app.querySelectorAll(".carousel-track").forEach((track) => {
    track.addEventListener("scroll", () => updateCarouselDots(track.closest(".clip-carousel")));
  });

  app.querySelector("[data-close-reader]")?.addEventListener("click", () => setState({ readingArticle: null }));
  app.querySelector("[data-close-comments]")?.addEventListener("click", () => setState({ commentsOpenFor: null }));

  app.querySelector(".search-input")?.addEventListener("input", (event) => {
    state.query = event.target.value;
    updateSearchResults();
  });

  app.querySelectorAll("[data-topic]").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedTopic = state.selectedTopic === button.dataset.topic ? null : button.dataset.topic;
      render();
    });
  });

  app.querySelectorAll("[data-toggle-setting]").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.toggleSetting;
      state[key] = !state[key];
      render();
      showToast(state[key] ? "Activado" : "Desactivado");
    });
  });

  app.querySelector("[data-action='logout']")?.addEventListener("click", () => {
    state.view = "auth";
    state.activeTab = "home";
    state.readingArticle = null;
    state.commentsOpenFor = null;
    state.cleanMode = false;
    render();
  });

  app.querySelectorAll(".clip").forEach((clip) => {
    clip.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      longPressTriggered = false;
      clearTimeout(pressTimer);
      pressTimer = window.setTimeout(() => {
        longPressTriggered = true;
        toggleCleanMode();
      }, 560);
    });

    ["pointerup", "pointercancel", "pointerleave"].forEach((eventName) => {
      clip.addEventListener(eventName, () => clearTimeout(pressTimer));
    });

    clip.addEventListener("click", (event) => {
      if (event.target.closest("button")) return;
      if (longPressTriggered) {
        longPressTriggered = false;
        return;
      }
      const video = clip.querySelector("video");
      const item = allItems().find((entry) => entry.id === Number(clip.dataset.clipId));
      if (!video) {
        if (item) setState({ readingArticle: item, commentsOpenFor: null });
        return;
      }
      if (item?.pace === "slow") return;
      toggleSound();
    });
  });

  app.querySelector(".comment-form")?.addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.querySelector("input");
    const text = input.value.trim();
    const itemId = Number(form.dataset.commentForm);
    if (!text) return;
    if (!state.userComments[itemId]) state.userComments[itemId] = [];
    state.userComments[itemId].push({
      name: "Tu",
      avatar: "https://i.pravatar.cc/90?u=lector-pro",
      text: escapeHtml(text)
    });
    state.commentsOpenFor = itemId;
    input.value = "";
    render();
    showToast("Comentario anadido");
  });
}

function toggleSound() {
  state.soundOn = !state.soundOn;
  syncVideoSound();
  showToast(state.soundOn ? "Sonido activado" : "Video en silencio");
}

function syncVideoSound() {
  app.querySelectorAll("video").forEach((video) => {
    video.muted = !state.soundOn;
    video.volume = state.soundOn ? 1 : 0;
  });
}

function toggleCleanMode() {
  state.cleanMode = !state.cleanMode;
  render();
  showToast(state.cleanMode ? "Pantalla despejada" : "Controles visibles");
}

function moveCarousel(id, direction) {
  const carousel = app.querySelector(`.clip-carousel[data-carousel="${id}"]`);
  const track = carousel?.querySelector(".carousel-track");
  if (!track) return;
  const slideWidth = track.clientWidth;
  const slideCount = track.children.length;
  const current = Math.round(track.scrollLeft / slideWidth);
  const next = Math.max(0, Math.min(slideCount - 1, current + direction));
  track.scrollTo({ left: next * slideWidth, behavior: "smooth" });
  updateCarouselDots(carousel, next);
}

function updateCarouselDots(carousel, forcedIndex) {
  const track = carousel?.querySelector(".carousel-track");
  if (!track) return;
  const activeIndex = forcedIndex ?? Math.round(track.scrollLeft / track.clientWidth);
  carousel.querySelectorAll(".carousel-dots span").forEach((dot, index) => {
    dot.classList.toggle("active", index === activeIndex);
  });
}

function toggleSet(key, id, onMessage, offMessage) {
  let message = onMessage;
  if (state[key].has(id)) {
    state[key].delete(id);
    message = offMessage;
  } else {
    state[key].add(id);
  }
  render();
  showToast(message);
}

function shareItem(id) {
  const item = allItems().find((entry) => entry.id === id);
  const text = `Noticlip: ${item.headline}`;
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(
      () => showToast("Enlace copiado"),
      () => showToast("Listo para compartir")
    );
  } else {
    showToast("Listo para compartir");
  }
}

function getComments(itemId) {
  return state.userComments[itemId] || [];
}

function updateSearchResults() {
  const panel = app.querySelector(".panel-screen");
  if (!panel) return;
  const searchValue = app.querySelector(".search-input")?.value || "";
  state.query = searchValue;
  const q = state.query.trim().toLowerCase();
  const filtered = allItems().filter((item) => {
    const haystack = `${item.headline} ${item.category} ${item.publisher} ${item.tags.join(" ")}`.toLowerCase();
    const matchesQuery = q ? haystack.includes(q) : true;
    const matchesTopic = state.selectedTopic ? haystack.includes(topicQuery(state.selectedTopic)) : true;
    return matchesQuery && matchesTopic;
  });
  const resultList = panel.querySelector(".result-list");
  if (!resultList) return;
  const resultHeading = panel.querySelector(".result-heading");
  if (resultHeading) resultHeading.textContent = state.query || state.selectedTopic ? "Resultados" : "Para leer ahora";
  resultList.innerHTML = filtered.length ? filtered.map(renderStoryRow).join("") : renderEmpty("search", "No hay resultados con ese filtro.");
  resultList.querySelectorAll("[data-read]").forEach((button) => {
    button.addEventListener("click", () => {
      const item = allItems().find((entry) => entry.id === Number(button.dataset.read));
      setState({ readingArticle: item });
    });
  });
}

function topicQuery(topic) {
  const topicMap = {
    Politica: "politica",
    Television: "television",
    Internacional: "internacional",
    Cultura: "cultura"
  };
  return (topicMap[topic] || topic).toLowerCase();
}

function setupMediaObserver() {
  const feed = app.querySelector("#feed");
  const videos = app.querySelectorAll(".clip video");
  if (!feed || !videos.length) return;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        const clip = video.closest(".clip");
        const badge = clip?.querySelector(".pause-badge");
        if (entry.isIntersecting) {
          videos.forEach((otherVideo) => {
            if (otherVideo !== video) otherVideo.pause();
          });
          video.muted = !state.soundOn;
          video.volume = state.soundOn ? 1 : 0;
          video.play().then(() => badge?.classList.add("hidden")).catch(() => {
            video.muted = true;
            video.play().then(() => badge?.classList.add("hidden")).catch(() => badge?.classList.remove("hidden"));
          });
        } else {
          video.pause();
          badge?.classList.add("hidden");
        }
      });
    },
    { root: feed, threshold: 0.62 }
  );
  videos.forEach((video) => observer.observe(video));
}

function cleanupMedia() {
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  app.querySelectorAll("video").forEach((video) => video.pause());
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

render();

let orientationTimer = 0;
function syncExperienceWithOrientation() {
  clearTimeout(orientationTimer);
  orientationTimer = window.setTimeout(() => {
    const nextMode = detectExperienceMode();
    if (nextMode === state.experienceMode) return;
    state.experienceMode = nextMode;
    state.cleanMode = false;
    render();
    showToast(nextMode === "slow" ? "Horizontal: ritmo pausado" : "Vertical: ritmo rapido");
  }, 140);
}

window.addEventListener("resize", syncExperienceWithOrientation);
window.addEventListener("orientationchange", syncExperienceWithOrientation);
