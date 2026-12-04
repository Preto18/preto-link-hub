import { SITE_DATA } from "./data.js";
import { ICONS, TECH_ICONS } from "./icons.js";
import { initAnimatedBackground } from "./background.js";
import { runDecryptedText, bindSpotlightGroup, initTechDock } from "./effects.js";

const STORAGE_LANG_KEY = "preto_hub_lang";

const state = {
  lang: loadInitialLang(),
  activeModalId: null,
  lastTriggerEl: null,
  toastTimer: null,
  cancelDecrypt: null,
  cleanupDock: null
};

const dom = {
  bgCanvas: document.getElementById("bg-canvas"),
  skipLink: document.getElementById("skip-link"),
  shareBtn: document.getElementById("share-btn"),
  shareIcon: document.getElementById("share-icon"),
  langToggle: document.getElementById("lang-toggle"),
  profileHero: document.getElementById("profile-hero"),
  linksList: document.getElementById("links-list"),
  socialsHeading: document.getElementById("socials-heading"),
  socialsList: document.getElementById("socials-list"),
  projectsHeading: document.getElementById("projects-heading"),
  projectsGrid: document.getElementById("projects-grid"),
  techHeading: document.getElementById("tech-heading"),
  techDock: document.getElementById("tech-dock"),
  modalBackdrop: document.getElementById("project-modal"),
  modalPanel: document.querySelector(".modal-panel"),
  modalDomain: document.getElementById("modal-domain"),
  modalTitle: document.getElementById("modal-title"),
  modalClose: document.getElementById("modal-close"),
  modalCloseIcon: document.getElementById("modal-close-icon"),
  modalDetails: document.getElementById("modal-details"),
  modalHighlightsHeading: document.getElementById("modal-highlights-heading"),
  modalHighlights: document.getElementById("modal-highlights"),
  modalStackHeading: document.getElementById("modal-stack-heading"),
  modalTechs: document.getElementById("modal-techs"),
  modalActions: document.getElementById("modal-actions"),
  toast: document.getElementById("toast"),
  toastIcon: document.getElementById("toast-icon"),
  toastMessage: document.getElementById("toast-message")
};

function loadInitialLang() {
  try {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === "es" || saved === "en") return saved;
  } catch {
    // Ignore storage errors in restricted contexts.
  }
  return "es";
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function t() {
  return SITE_DATA.i18n[state.lang];
}

function renderChrome() {
  const strings = t();
  document.documentElement.lang = state.lang;
  dom.skipLink.textContent = strings.skipLink;
  dom.shareBtn.setAttribute("aria-label", strings.shareBtn);
  dom.shareIcon.innerHTML = ICONS.share;
  dom.socialsHeading.textContent = strings.socialsHeading;
  dom.projectsHeading.textContent = strings.projectsHeading;
  dom.techHeading.textContent = strings.techHeading;
  dom.modalClose.setAttribute("aria-label", strings.modalClose);
  dom.modalCloseIcon.innerHTML = ICONS.close;
  dom.toastIcon.innerHTML = ICONS.check;

  dom.langToggle.querySelectorAll("[data-lang]").forEach((el) => {
    el.dataset.active = el.dataset.lang === state.lang ? "true" : "false";
  });
}

function renderProfile() {
  const { profile } = SITE_DATA;
  const lang = state.lang;
  const roleText = profile.role[lang];

  if (state.cancelDecrypt) {
    state.cancelDecrypt();
    state.cancelDecrypt = null;
  }

  dom.profileHero.innerHTML = `
    <div class="profile-header-row">
      <div class="avatar-editorial">
        <img
          src="${escapeHtml(profile.avatar)}"
          alt="${escapeHtml(profile.alias)}"
          width="108"
          height="135"
        />
      </div>
      <div class="profile-identity">
        <h1 class="profile-name">${escapeHtml(profile.alias)}</h1>
        <span class="profile-handle">${escapeHtml(profile.handle)}</span>
        <p class="profile-role" id="profile-role">
          <span class="sr-only">${escapeHtml(roleText)}</span>
          <span class="profile-role-visual" aria-hidden="true">${escapeHtml(roleText)}</span>
        </p>
      </div>
    </div>
    <p class="profile-bio">${escapeHtml(profile.bio[lang])}</p>
  `;

  const roleVisual = dom.profileHero.querySelector(".profile-role-visual");
  state.cancelDecrypt = runDecryptedText(roleVisual, roleText, { speed: 28, maxIterations: 3 });
}

function renderLinks() {
  const lang = state.lang;
  const strings = t();

  dom.linksList.innerHTML = SITE_DATA.links
    .map((link) => {
      const iconSvg = ICONS[link.icon] || ICONS.globe;

      if (link.kind === "email") {
        return `
          <div class="link-card link-card-email" data-spotlight data-link-id="${escapeHtml(link.id)}">
            <div class="link-card-top">
              <span class="pill-icon">${iconSvg}</span>
              <a
                class="email-mini-btn"
                href="${escapeHtml(link.url)}"
                aria-label="${escapeHtml(strings.sendEmailBtn)}"
              >
                ${escapeHtml(strings.sendEmailBtn)}
              </a>
            </div>
            <div class="email-row-body">
              <button
                type="button"
                class="email-copy-trigger"
                data-copy-email="${escapeHtml(link.email)}"
              >
                <span class="pill-label">${escapeHtml(link.label[lang])}</span>
                <span class="pill-sub">${escapeHtml(link.displayUrl)}</span>
              </button>
              <span class="pill-trail" aria-hidden="true">${ICONS.copy}</span>
            </div>
          </div>
        `;
      }

      return `
        <a
          class="link-card"
          data-spotlight
          href="${escapeHtml(link.url)}"
          target="_blank"
          rel="noopener noreferrer"
          data-link-id="${escapeHtml(link.id)}"
        >
          <div class="link-card-top">
            <span class="pill-icon">${iconSvg}</span>
            <span class="pill-trail">${ICONS.arrowUpRight}</span>
          </div>
          <div class="link-card-body">
            <span class="pill-label">${escapeHtml(link.label[lang])}</span>
            <span class="pill-sub">${escapeHtml(link.displayUrl)}</span>
          </div>
        </a>
      `;
    })
    .join("");
}

function renderSocials() {
  const lang = state.lang;

  dom.socialsList.innerHTML = SITE_DATA.socials
    .map((item) => {
      const iconSvg = ICONS[item.icon] || ICONS.globe;
      const isPhone = item.id === "phone";
      const wideClass = isPhone ? " social-item-wide" : "";

      if (item.kind === "external") {
        return `
          <a
            class="social-item${wideClass}"
            data-spotlight
            href="${escapeHtml(item.url)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span class="social-icon">${iconSvg}</span>
            <span class="social-copy">
              <span class="social-label">${escapeHtml(item.label[lang])}</span>
              <span class="social-value">${escapeHtml(item.value)}</span>
            </span>
            <span class="social-trail">${ICONS.arrowUpRight}</span>
          </a>
        `;
      }

      return `
        <button
          type="button"
          class="social-item${wideClass}"
          data-spotlight
          data-copy-social="${escapeHtml(item.value)}"
          data-social-label="${escapeHtml(item.label[lang])}"
        >
          <span class="social-icon">${iconSvg}</span>
          <span class="social-copy">
            <span class="social-label">${escapeHtml(item.label[lang])}</span>
            <span class="social-value">${escapeHtml(item.value)}</span>
          </span>
          <span class="social-trail">${ICONS.copy}</span>
        </button>
      `;
    })
    .join("");
}

function renderProjects() {
  const lang = state.lang;
  const strings = t();

  dom.projectsGrid.innerHTML = SITE_DATA.projects
    .map((project) => {
      const tagsHtml = project.techs
        .map((tech) => `<li class="project-tech-tag">${escapeHtml(tech)}</li>`)
        .join("");

      const externalUrl = project.liveUrl || project.repoUrl;
      const externalLabel = project.liveUrl ? strings.visitSite : strings.viewRepo;

      return `
        <article class="project-card" data-spotlight data-featured="${project.featured ? "true" : "false"}">
          <div class="project-top">
            <span class="project-domain">${escapeHtml(project.domain)}</span>
            <span class="project-status">${escapeHtml(project.status[lang])}</span>
          </div>
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <p class="project-summary">${escapeHtml(project.summary[lang])}</p>

          <ul class="project-tech-list">
            ${tagsHtml}
          </ul>

          <div class="project-actions">
            <button
              type="button"
              class="btn-primary"
              data-open-project="${escapeHtml(project.id)}"
            >
              <span>${escapeHtml(strings.inspectProject)}</span>
            </button>
            ${
              externalUrl
                ? `<a
                    class="btn-secondary"
                    href="${escapeHtml(externalUrl)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>${escapeHtml(externalLabel)}</span>
                    ${ICONS.arrowUpRight}
                  </a>`
                : ""
            }
          </div>
        </article>
      `;
    })
    .join("");
}

function renderTechnologies() {
  const lang = state.lang;

  if (state.cleanupDock) {
    state.cleanupDock();
    state.cleanupDock = null;
  }

  dom.techDock.innerHTML = SITE_DATA.technologies
    .map((tech) => {
      const iconSvg = TECH_ICONS[tech.id] || ICONS.terminal;
      const category = tech.category[lang];
      return `
        <li
          class="tech-item"
          tabindex="0"
          aria-label="${escapeHtml(`${tech.name} — ${category}`)}"
        >
          <span class="tech-icon">${iconSvg}</span>
          <span class="tech-tooltip" role="tooltip">
            <span class="tech-tooltip-name">${escapeHtml(tech.name)}</span>
            <span class="tech-tooltip-cat">${escapeHtml(category)}</span>
          </span>
        </li>
      `;
    })
    .join("");

  state.cleanupDock = initTechDock(dom.techDock);
}

function openProjectModal(projectId, triggerEl) {
  const project = SITE_DATA.projects.find((p) => p.id === projectId);
  if (!project) return;

  const lang = state.lang;
  const strings = t();

  state.activeModalId = projectId;
  state.lastTriggerEl = triggerEl || document.activeElement;

  dom.modalDomain.textContent = project.domain;
  dom.modalTitle.textContent = project.title;
  dom.modalDetails.textContent = project.details[lang];
  dom.modalHighlightsHeading.textContent = strings.modalHighlights;
  dom.modalStackHeading.textContent = strings.modalStack;

  dom.modalHighlights.innerHTML = project.highlights[lang]
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  dom.modalTechs.innerHTML = project.techs
    .map((tech) => `<li class="project-tech-tag">${escapeHtml(tech)}</li>`)
    .join("");

  const actionButtons = [];
  if (project.liveUrl) {
    actionButtons.push(`
      <a
        class="btn-primary"
        href="${escapeHtml(project.liveUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>${escapeHtml(strings.visitSite)}</span>
        ${ICONS.arrowUpRight}
      </a>
    `);
  }
  if (project.repoUrl) {
    actionButtons.push(`
      <a
        class="${project.liveUrl ? "btn-secondary" : "btn-primary"}"
        href="${escapeHtml(project.repoUrl)}"
        target="_blank"
        rel="noopener noreferrer"
      >
        ${ICONS.github}
        <span>${escapeHtml(strings.viewRepo)}</span>
      </a>
    `);
  }

  dom.modalActions.innerHTML = actionButtons.join("");
  dom.modalBackdrop.hidden = false;
  document.body.style.overflow = "hidden";
  dom.modalClose.focus();
}

function closeProjectModal() {
  if (dom.modalBackdrop.hidden) return;
  dom.modalBackdrop.hidden = true;
  document.body.style.overflow = "";
  state.activeModalId = null;

  if (state.lastTriggerEl && typeof state.lastTriggerEl.focus === "function") {
    state.lastTriggerEl.focus();
  }
  state.lastTriggerEl = null;
}

async function copyText(text, successMsg, failMsg) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const temp = document.createElement("textarea");
      temp.value = text;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      const copied = document.execCommand("copy");
      document.body.removeChild(temp);
      if (!copied) throw new Error("Copy failed");
    }
    showToast(successMsg);
  } catch {
    showToast(failMsg);
  }
}

async function handleShare() {
  const strings = t();
  const shareUrl = window.location.href;
  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title,
        url: shareUrl
      });
      return;
    } catch {
      // Fallback to clipboard copy if share is dismissed or unavailable.
    }
  }
  copyText(shareUrl, strings.linkCopied, shareUrl);
}

function showToast(message) {
  if (state.toastTimer) {
    clearTimeout(state.toastTimer);
  }
  dom.toastMessage.textContent = message;
  dom.toast.hidden = false;
  state.toastTimer = setTimeout(() => {
    dom.toast.hidden = true;
  }, 3200);
}

function renderAll() {
  renderChrome();
  renderProfile();
  renderLinks();
  renderSocials();
  renderProjects();
  renderTechnologies();
}

function bindEvents() {
  dom.shareBtn.addEventListener("click", handleShare);

  dom.langToggle.addEventListener("click", () => {
    state.lang = state.lang === "es" ? "en" : "es";
    try {
      localStorage.setItem(STORAGE_LANG_KEY, state.lang);
    } catch {
      // Ignore storage errors.
    }
    renderAll();
    if (state.activeModalId) {
      openProjectModal(state.activeModalId, state.lastTriggerEl);
    }
  });

  dom.linksList.addEventListener("click", (event) => {
    const copyBtn = event.target.closest("[data-copy-email]");
    if (copyBtn) {
      const strings = t();
      copyText(copyBtn.dataset.copyEmail, strings.emailCopied, strings.emailCopyFailed);
    }
  });

  dom.socialsList.addEventListener("click", (event) => {
    const copyBtn = event.target.closest("[data-copy-social]");
    if (copyBtn) {
      const strings = t();
      const label = copyBtn.dataset.socialLabel || "";
      const value = copyBtn.dataset.copySocial || "";
      copyText(value, strings.copiedValue(label, value), strings.copyFailedValue(value));
    }
  });

  dom.projectsGrid.addEventListener("click", (event) => {
    const openBtn = event.target.closest("[data-open-project]");
    if (openBtn) {
      openProjectModal(openBtn.dataset.openProject, openBtn);
    }
  });

  dom.modalClose.addEventListener("click", closeProjectModal);

  dom.modalBackdrop.addEventListener("click", (event) => {
    if (event.target === dom.modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !dom.modalBackdrop.hidden) {
      closeProjectModal();
      return;
    }

    if (event.key === "Tab" && !dom.modalBackdrop.hidden) {
      const focusable = dom.modalPanel.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
}

function initApp() {
  initAnimatedBackground(dom.bgCanvas);
  renderAll();
  bindSpotlightGroup(document.querySelector(".split-grid"));
  bindEvents();
}

initApp();
