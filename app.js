// Rollen, Startwerte und Perspektivtexte für den Einstieg.
const ROLE_CONFIG = {
  usa: {
    label: "USA",
    description:
      "Du blickst aus der Perspektive der Vereinigten Staaten auf Europa. Sicherheit, wirtschaftliche Stabilisierung und der Schutz politischer Bündnisse stehen besonders im Vordergrund.",
    startEffects: {
      trust: 2,
      influenceUSA: 8,
      influenceUSSR: -4,
      europeStability: 1,
      germanySupply: 2,
      tension: 2
    }
  },
  ussr: {
    label: "UdSSR",
    description:
      "Du spielst aus sowjetischer Perspektive. Sicherheitszonen, Reparationsfragen und die Verhinderung eines erneuten Angriffs aus dem Westen prägen deine Sicht auf die Nachkriegsordnung.",
    startEffects: {
      trust: -1,
      influenceUSA: -4,
      influenceUSSR: 8,
      europeStability: 0,
      germanySupply: 1,
      tension: 3
    }
  },
  uk: {
    label: "Grossbritannien",
    description:
      "Du vertrittst Grossbritannien. Dein Blick richtet sich auf das europäische Gleichgewicht, die Sicherung demokratischer Handlungsspielräume und die Begrenzung neuer Machtmonopole.",
    startEffects: {
      trust: 3,
      influenceUSA: 2,
      influenceUSSR: -1,
      europeStability: 3,
      germanySupply: 1,
      tension: 0
    }
  },
  france: {
    label: "Frankreich",
    description:
      "Du nimmst die Perspektive Frankreichs ein. Sicherheit gegenüber Deutschland, politische Mitsprache und eine stabile europäische Ordnung sind für dich besonders wichtig.",
    startEffects: {
      trust: 1,
      influenceUSA: 1,
      influenceUSSR: -1,
      europeStability: 4,
      germanySupply: 0,
      tension: 1
    }
  },
  neutral: {
    label: "Neutraler Modus",
    description:
      "Du spielst ohne feste Lagerbindung. Dieser Modus eignet sich besonders, um Entwicklungen vergleichend zu betrachten und Entscheidungen stärker quellen- und problemorientiert zu treffen.",
    startEffects: {
      trust: 4,
      influenceUSA: 0,
      influenceUSSR: 0,
      europeStability: 2,
      germanySupply: 2,
      tension: -2
    }
  }
};

const STAT_CONFIG = [
  { key: "trust", label: "Vertrauen Ost-West", color: "#2d5f87" },
  { key: "influenceUSA", label: "Einfluss USA", color: "#b9882d" },
  { key: "influenceUSSR", label: "Einfluss UdSSR", color: "#9d3f2c" },
  { key: "europeStability", label: "Stabilität Europas", color: "#5a7a4f" },
  { key: "germanySupply", label: "Versorgung Deutschlands", color: "#8c6a1e" },
  { key: "tension", label: "Konfliktspannung", color: "#7f1d1d" }
];

const PHASE_DESCRIPTIONS = {
  "Kriegsende und Neuordnung":
    "Die gemeinsame Kriegsallianz organisiert Sieg, Besatzung und erste Nachkriegsinstitutionen. Kooperation ist noch möglich, aber erste Zielkonflikte werden sichtbar.",
  "Zerfall der Allianz":
    "Misstrauen wächst. Reden, Doktrinen und Wirtschaftsprogramme deuten die Nachkriegsordnung zunehmend als Systemkonflikt.",
  "Zuspitzung des Konflikts":
    "Deutschland und besonders Berlin werden zum Kristallisationspunkt der Blockbildung. Aus Spannungen werden dauerhafte institutionelle Gegensätze."
};

const GLOSSARY = [
  {
    term: "Truman-Doktrin",
    explanation:
      "Aussenpolitische Grundlinie der USA von 1947: Staaten, die aus amerikanischer Sicht durch kommunistischen Druck bedroht waren, sollten unterstützt werden."
  },
  {
    term: "Marshallplan",
    explanation:
      "Amerikanisches Hilfsprogramm zum wirtschaftlichen Wiederaufbau Europas. Es stabilisierte vor allem Westeuropa und vertiefte zugleich die Blockbildung."
  },
  {
    term: "Bizone",
    explanation:
      "Zusammenschluss der amerikanischen und britischen Besatzungszonen in Deutschland 1947. 1948 kam die französische Zone faktisch hinzu, sodass die Trizone entstand."
  },
  {
    term: "Blockade",
    explanation:
      "Absperrung von Verkehrswegen nach West-Berlin durch die Sowjetunion 1948/49, um Druck auf die Westmächte auszuüben."
  },
  {
    term: "Luftbrücke",
    explanation:
      "Versorgung West-Berlins über Luftkorridore durch die Westmächte während der Berlin-Blockade. Sie wurde zu einem Symbol westlicher Standhaftigkeit."
  },
  {
    term: "Containment",
    explanation:
      "Strategie der Eindämmung sowjetischen beziehungsweise kommunistischen Einflusses, die mit der Truman-Doktrin verbunden wird."
  }
];

const BASE_STATS = {
  trust: 50,
  influenceUSA: 50,
  influenceUSSR: 50,
  europeStability: 50,
  germanySupply: 50,
  tension: 50
};

// Zentraler Spielzustand; alle Renderfunktionen lesen aus diesem Objekt.
const state = {
  selectedRole: null,
  teacherMode: false,
  started: false,
  currentEventIndex: 0,
  stats: { ...BASE_STATS },
  answers: [],
  modal: null
};

const elements = {
  startScreen: document.getElementById("start-screen"),
  roleGrid: document.getElementById("role-grid"),
  selectedRoleInfo: document.getElementById("selected-role-info"),
  teacherModeStart: document.getElementById("teacher-mode-start"),
  startGameButton: document.getElementById("start-game-button"),
  gameScreen: document.getElementById("game-screen"),
  roleBadge: document.getElementById("role-badge"),
  teacherBadge: document.getElementById("teacher-badge"),
  statusGrid: document.getElementById("status-grid"),
  progressLabel: document.getElementById("progress-label"),
  currentPhaseTitle: document.getElementById("current-phase-title"),
  phaseDescription: document.getElementById("phase-description"),
  progressFill: document.getElementById("progress-fill"),
  phaseChips: document.getElementById("phase-chips"),
  timeline: document.getElementById("timeline"),
  modalRoot: document.getElementById("modal-root"),
  restartButton: document.getElementById("restart-button"),
  overviewButton: document.getElementById("overview-button"),
  glossaryButton: document.getElementById("glossary-button"),
  teacherToggleButton: document.getElementById("teacher-toggle-button"),
  openCurrentEventButton: document.getElementById("open-current-event-button"),
  endScreen: document.getElementById("end-screen")
};

function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function formatSignedValue(value) {
  return `${value > 0 ? "+" : ""}${value}`;
}

function getRoleConfig() {
  return ROLE_CONFIG[state.selectedRole];
}

function getAnsweredEvent(eventId) {
  return state.answers.find((entry) => entry.eventId === eventId);
}

function getCurrentEvent() {
  return window.GAME_EVENTS[state.currentEventIndex] || null;
}

function getCompletedCount() {
  return state.answers.length;
}

function getCurrentPhase() {
  const currentEvent = getCurrentEvent();
  if (currentEvent) {
    return currentEvent.phase;
  }
  const lastEvent = window.GAME_EVENTS[window.GAME_EVENTS.length - 1];
  return lastEvent.phase;
}

function applyEffects(effects) {
  STAT_CONFIG.forEach((stat) => {
    state.stats[stat.key] = clamp(state.stats[stat.key] + (effects[stat.key] || 0));
  });
}

function resetState() {
  state.started = false;
  state.currentEventIndex = 0;
  state.stats = { ...BASE_STATS };
  state.answers = [];
  state.modal = null;
}

function initializeRoleCards() {
  const cardsMarkup = Object.entries(ROLE_CONFIG)
    .map(
      ([roleKey, role]) => `
        <button class="role-card" data-role="${roleKey}" type="button">
          <h3>${role.label}</h3>
          <p>${role.description}</p>
        </button>
      `
    )
    .join("");

  elements.roleGrid.innerHTML = cardsMarkup;

  elements.roleGrid.querySelectorAll(".role-card").forEach((card) => {
    card.addEventListener("click", () => {
      state.selectedRole = card.dataset.role;
      elements.roleGrid.querySelectorAll(".role-card").forEach((roleCard) => {
        roleCard.classList.toggle("selected", roleCard.dataset.role === state.selectedRole);
      });
      renderSelectedRole();
    });
  });
}

function renderSelectedRole() {
  const role = getRoleConfig();

  if (!role) {
    elements.selectedRoleInfo.innerHTML = `
      <h3>Noch keine Rolle gewählt</h3>
      <p>Wähle eine Perspektive, um das Spiel zu starten. Jede Rolle betont andere Interessen und verändert die Ausgangslage leicht.</p>
    `;
    elements.startGameButton.disabled = true;
    return;
  }

  elements.selectedRoleInfo.innerHTML = `
    <h3>${role.label}</h3>
    <p>${role.description}</p>
  `;
  elements.startGameButton.disabled = false;
}

// Rendert die sichtbaren Spielwerte samt Farbskala und Prozentbalken.
function renderStatusGrid() {
  elements.statusGrid.innerHTML = STAT_CONFIG.map((stat) => {
    const value = Math.round(state.stats[stat.key]);
    return `
      <article class="status-card">
        <div class="status-card-head">
          <span>${stat.label}</span>
          <strong>${value}</strong>
        </div>
        <div class="meter" aria-hidden="true">
          <div class="meter-fill" style="width: ${value}%; background: ${stat.color};"></div>
        </div>
      </article>
    `;
  }).join("");
}

function renderProgressPanel() {
  const completed = getCompletedCount();
  const total = window.GAME_EVENTS.length;
  const phase = getCurrentPhase();
  const progressPercent = (completed / total) * 100;

  elements.progressLabel.textContent = `Fortschritt: ${completed} von ${total} Ereignissen abgeschlossen`;
  elements.currentPhaseTitle.textContent = phase;
  elements.phaseDescription.textContent = PHASE_DESCRIPTIONS[phase];
  elements.progressFill.style.width = `${progressPercent}%`;

  const phaseNames = [...new Set(window.GAME_EVENTS.map((event) => event.phase))];
  elements.phaseChips.innerHTML = phaseNames
    .map(
      (phaseName) => `
        <span class="phase-chip ${phaseName === phase ? "active" : ""}">
          ${phaseName}
        </span>
      `
    )
    .join("");
}

function renderTimeline() {
  elements.timeline.innerHTML = window.GAME_EVENTS
    .map((event, index) => {
      const isCompleted = index < state.currentEventIndex;
      const isCurrent = index === state.currentEventIndex && state.started && !isGameFinished();
      const isLocked = index > state.currentEventIndex;
      const alignment = index % 2 === 0 ? "left" : "right";
      const answer = getAnsweredEvent(event.id);

      const summary = answer
        ? `Deine Entscheidung: ${answer.option.label}`
        : isLocked
          ? "Noch gesperrt"
          : "Zum Bearbeiten öffnen";

      return `
        <div class="timeline-entry ${alignment} ${isCompleted ? "completed" : ""} ${isCurrent ? "current" : ""}">
          <div class="timeline-pin" aria-hidden="true"></div>
          <article class="timeline-card ${isLocked ? "locked" : ""}">
            <button type="button" data-event-index="${index}" ${isLocked ? "disabled" : ""}>
              <div class="timeline-date">${event.date}</div>
              <h4>${event.title}</h4>
              <p>${event.phase}</p>
              <span class="mini-badge">${summary}</span>
            </button>
          </article>
        </div>
      `;
    })
    .join("");

  elements.timeline.querySelectorAll("button[data-event-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const eventIndex = Number(button.dataset.eventIndex);
      openEventModal(eventIndex);
    });
  });
}

function createDeltaMarkup(effects) {
  const changedStats = STAT_CONFIG.filter((stat) => (effects[stat.key] || 0) !== 0);
  if (!changedStats.length) {
    return "<p>Diese Entscheidung verändert die Spielwerte nicht direkt.</p>";
  }

  return `
    <div class="delta-list">
      ${changedStats
        .map((stat) => {
          const delta = effects[stat.key];
          return `
            <div class="delta-item">
              <span>${stat.label}</span>
              <span class="${delta >= 0 ? "delta-positive" : "delta-negative"}">${formatSignedValue(delta)}</span>
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function showModal(markup) {
  elements.modalRoot.innerHTML = markup;
  elements.modalRoot.classList.remove("hidden");
}

function closeModal() {
  elements.modalRoot.classList.add("hidden");
  elements.modalRoot.innerHTML = "";
}

// Öffnet die Ereigniskarte entweder im Entscheidungsmodus oder als Rückblick.
function openEventModal(eventIndex) {
  const event = window.GAME_EVENTS[eventIndex];
  const answer = getAnsweredEvent(event.id);
  const isCurrentEvent = eventIndex === state.currentEventIndex && !answer && !isGameFinished();
  const canAdvanceFromHere =
    Boolean(answer) && eventIndex === state.currentEventIndex && !isGameFinished();

  const optionsMarkup = event.options
    .map(
      (option, optionIndex) => `
        <button class="option-button" type="button" data-option-index="${optionIndex}">
          <strong>Option ${optionIndex + 1}</strong>
          <span>${option.label}</span>
          ${state.teacherMode ? `<div class="teacher-hint">${option.teacherHint}</div>` : ""}
        </button>
      `
    )
    .join("");

  const answerMarkup = answer
    ? `
      <section class="feedback-box">
        <h4>Deine Entscheidung</h4>
        <p><strong>${answer.option.label}</strong></p>
        <p>${answer.option.feedback}</p>
      </section>
      <section class="delta-box">
        <h4>Auswirkungen auf die Spielwerte</h4>
        ${createDeltaMarkup(answer.option.effects)}
      </section>
    `
    : `
      <section class="question-box">
        <h4>Frage oder Dilemma</h4>
        <p>${event.question}</p>
      </section>
      <div class="options-list">${optionsMarkup}</div>
    `;

  const markup = `
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="event-title">
      <div class="modal-head">
        <div>
          <p>${event.phase} · ${event.category}</p>
          <h3 id="event-title">${event.title}</h3>
          <div class="modal-meta">
            <span class="mini-badge">${event.date}</span>
            <span class="mini-badge">${getRoleConfig().label}</span>
          </div>
        </div>
        <button class="modal-close" type="button" data-close-modal>Schliessen</button>
      </div>
      <div class="modal-body">
        <section class="context-box">
          <h4>Historischer Kurzkontext</h4>
          <p>${event.context}</p>
        </section>
        ${answerMarkup}
        <section class="historical-box">
          <h4>Was geschah historisch?</h4>
          <p>${event.historicalNote}</p>
        </section>
      </div>
      <div class="modal-actions">
        ${
          canAdvanceFromHere
            ? `<button class="primary-button" type="button" data-advance-event>${eventIndex < window.GAME_EVENTS.length - 1 ? "Nächstes Ereignis" : "Zur Auswertung"}</button>`
            : `<button class="secondary-button" type="button" data-close-modal>Zurück</button>`
        }
      </div>
    </div>
  `;

  showModal(markup);

  elements.modalRoot.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  if (!answer && isCurrentEvent) {
    elements.modalRoot.querySelectorAll("[data-option-index]").forEach((button) => {
      button.addEventListener("click", () => {
        handleOptionSelection(eventIndex, Number(button.dataset.optionIndex));
      });
    });
  }

  const advanceButton = elements.modalRoot.querySelector("[data-advance-event]");
  if (advanceButton) {
    advanceButton.addEventListener("click", () => {
      closeModal();
      advanceToNextStep();
    });
  }
}

function handleOptionSelection(eventIndex, optionIndex) {
  const event = window.GAME_EVENTS[eventIndex];
  const option = event.options[optionIndex];

  applyEffects(option.effects);
  state.answers.push({
    eventId: event.id,
    eventTitle: event.title,
    option
  });

  renderDashboard();
  openEventModal(eventIndex);
}

function advanceToNextStep() {
  state.currentEventIndex += 1;
  renderDashboard();

  if (isGameFinished()) {
    renderEndScreen();
    return;
  }

  openEventModal(state.currentEventIndex);
}

function isGameFinished() {
  return state.currentEventIndex >= window.GAME_EVENTS.length;
}

function toggleTeacherMode() {
  state.teacherMode = !state.teacherMode;
  elements.teacherModeStart.checked = state.teacherMode;
  renderDashboard();
}

function openOverviewModal() {
  const cards = window.GAME_EVENTS
    .map((event, index) => {
      const answer = getAnsweredEvent(event.id);
      const detail = answer
        ? `<p><strong>Deine Entscheidung:</strong> ${answer.option.label}</p>`
        : `<p><strong>Status:</strong> ${index <= state.currentEventIndex ? "Noch offen oder aktuell" : "Noch nicht erreicht"}</p>`;

      return `
        <article class="overview-card">
          <p>${event.phase} · ${event.date}</p>
          <h4>${event.title}</h4>
          <p>${event.context}</p>
          ${detail}
          <p><strong>Historische Notiz:</strong> ${event.historicalNote}</p>
        </article>
      `;
    })
    .join("");

  showModal(`
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="overview-title">
      <div class="overview-header">
        <div>
          <p>Gesamtdarstellung aller Stationen</p>
          <h3 id="overview-title">Historische Übersicht 1945-1949</h3>
        </div>
        <button class="modal-close" type="button" data-close-modal>Schliessen</button>
      </div>
      <div class="overview-grid">${cards}</div>
    </div>
  `);

  elements.modalRoot.querySelector("[data-close-modal]").addEventListener("click", closeModal);
}

function openGlossaryModal() {
  const entries = GLOSSARY.map(
    (item) => `
      <article class="glossary-card">
        <h4>${item.term}</h4>
        <p>${item.explanation}</p>
      </article>
    `
  ).join("");

  showModal(`
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="glossary-title">
      <div class="overview-header">
        <div>
          <p>Zentrale Begriffe des frühen Kalten Krieges</p>
          <h3 id="glossary-title">Glossar</h3>
        </div>
        <button class="modal-close" type="button" data-close-modal>Schliessen</button>
      </div>
      <div class="glossary-grid">${entries}</div>
    </div>
  `);

  elements.modalRoot.querySelector("[data-close-modal]").addEventListener("click", closeModal);
}

function buildTeacherSummary() {
  const teacherCards = window.GAME_EVENTS
    .map(
      (event) => `
        <article class="teacher-card">
          <p>${event.date}</p>
          <h4>${event.title}</h4>
          <p>${event.question}</p>
          ${event.options
            .map(
              (option, index) => `
                <p><strong>Option ${index + 1}:</strong> ${option.teacherHint}</p>
              `
            )
            .join("")}
        </article>
      `
    )
    .join("");

  return `
    <div class="teacher-grid">
      ${teacherCards}
    </div>
  `;
}

// Leitet aus den Endwerten ein interpretierbares politisches Profil ab.
function evaluateEnding() {
  const { trust, europeStability, tension, influenceUSA, influenceUSSR, germanySupply } = state.stats;

  if (trust >= 60 && tension <= 42 && europeStability >= 58) {
    return {
      title: "Kooperationsorientierte Nachkriegsordnung",
      summary:
        "Deine Entscheidungen hielten Kooperation und gemeinsame Problemlösung vergleichsweise stark. In deinem Verlauf bleibt die Blockbildung zwar eine Gefahr, doch internationale Abstimmung und gemeinsame Verantwortung haben Gewicht.",
      comparison:
        "Historisch setzte sich diese kooperationsorientierte Linie nur teilweise durch. Tatsächlich überwogen bis 1949 zunehmend Misstrauen, getrennte Wirtschaftsordnungen und politische Lagerbildung."
    };
  }

  if (tension >= 68 && trust <= 38) {
    return {
      title: "Eskalierende Ost-West-Spannung",
      summary:
        "Dein Kurs beschleunigt die Konfrontation deutlich. Sicherheitsdenken, Prestigelogik und harte Reaktionen treiben Europa rasch in einen offenen Systemgegensatz.",
      comparison:
        "Das liegt nahe an der historischen Dynamik vieler Krisenmomente. Besonders Berlin zeigte 1948/49, wie schnell Machtfragen in eine gefährliche Eskalationsspirale geraten konnten."
    };
  }

  if (influenceUSA >= 58 && influenceUSSR >= 58) {
    return {
      title: "Frühe Blockbildung",
      summary:
        "Beide Grossmächte haben in deinem Spielverlauf deutlich an Gewicht gewonnen. Europa stabilisiert sich teilweise, aber vor allem innerhalb konkurrierender Machtblöcke.",
      comparison:
        "Diese Auswertung kommt der historischen Entwicklung von 1947 bis 1949 besonders nahe: Die Allianz zerfiel, und die politische, wirtschaftliche und institutionelle Spaltung Europas vertiefte sich."
    };
  }

  if (europeStability <= 44 || germanySupply <= 44) {
    return {
      title: "Instabile Nachkriegsordnung",
      summary:
        "In deinem Verlauf bleiben Versorgungskrisen, institutionelle Unsicherheit und mangelnde Abstimmung prägend. Weder Kooperation noch klare Stabilisierung setzen sich überzeugend durch.",
      comparison:
        "Historisch war die Lage 1945/46 tatsächlich von grosser Unsicherheit geprägt. Erst spätere Westintegration und wirtschaftliche Erholung stabilisierten Teile Europas etwas stärker."
    };
  }

  return {
    title: "Angespannte, aber begrenzte Konkurrenz",
    summary:
      "Dein Ergebnis liegt zwischen Kooperation und offener Eskalation. Rivalität bestimmt die Politik, doch an einigen Stellen gelingt es, die Konfliktspannung unterhalb direkter militärischer Konfrontation zu halten.",
    comparison:
      "Diese Auswertung greift einen wichtigen historischen Punkt auf: Der beginnende Kalte Krieg war scharf und systemisch, blieb aber zunächst unterhalb eines direkten Grossmachtkriegs."
  }
}

function renderEndScreen() {
  const result = evaluateEnding();

  elements.endScreen.classList.remove("hidden");
  elements.endScreen.innerHTML = `
    <p class="eyebrow">Endauswertung</p>
    <h3>Dein Profil zur Nachkriegsordnung</h3>
    <p>
      Das Spiel ist abgeschlossen. Du hast alle ${window.GAME_EVENTS.length} Ereignisse durchlaufen und eine eigene Entwicklung vom Kriegsende bis zur frühen Blockbildung gestaltet.
    </p>
    <div class="result-highlight">
      <h4>${result.title}</h4>
      <p>${result.summary}</p>
    </div>
    <div class="summary-grid">
      <article class="result-card">
        <h4>Historischer Vergleich</h4>
        <p>${result.comparison}</p>
      </article>
      <article class="result-card">
        <h4>Gewählte Rolle</h4>
        <p>${getRoleConfig().label}</p>
        <p>${getRoleConfig().description}</p>
      </article>
      <article class="result-card">
        <h4>Deutungshilfe</h4>
        <p>
          Achte besonders auf das Verhältnis zwischen Vertrauen, Konfliktspannung und Versorgung. Genau in dieser Spannung wurde zwischen 1945 und 1949 aus Kriegsallianz schrittweise Kalter Krieg.
        </p>
      </article>
    </div>
    ${
      state.teacherMode
        ? `
          <div class="summary-grid">
            <article class="result-card">
              <h4>Lehrpersonenmodus</h4>
              <p>Alle Kartenhinweise und historischen Orientierungspunkte bleiben eingeblendet.</p>
            </article>
          </div>
          ${buildTeacherSummary()}
        `
        : ""
    }
    <div class="end-actions">
      <button class="primary-button" type="button" data-restart-end>Neu starten</button>
      <button class="secondary-button" type="button" data-overview-end>Historische Übersicht öffnen</button>
    </div>
  `;

  elements.endScreen.querySelector("[data-restart-end]").addEventListener("click", restartGame);
  elements.endScreen.querySelector("[data-overview-end]").addEventListener("click", openOverviewModal);
}

function renderDashboard() {
  elements.roleBadge.textContent = `Rolle: ${getRoleConfig().label}`;
  elements.teacherBadge.textContent = state.teacherMode ? "Lehrpersonenmodus an" : "Lehrpersonenmodus aus";
  elements.endScreen.classList.toggle("hidden", !isGameFinished());

  renderStatusGrid();
  renderProgressPanel();
  renderTimeline();

  const currentEvent = getCurrentEvent();
  elements.openCurrentEventButton.disabled = isGameFinished() || !currentEvent;
  if (currentEvent) {
    elements.openCurrentEventButton.textContent = `Aktuelles Ereignis öffnen: ${currentEvent.title}`;
  } else {
    elements.openCurrentEventButton.textContent = "Auswertung geöffnet";
  }
}

function startGame() {
  const selectedRoleKey = state.selectedRole;
  const role = ROLE_CONFIG[selectedRoleKey];
  resetState();
  state.selectedRole = selectedRoleKey;
  state.teacherMode = elements.teacherModeStart.checked;
  state.started = true;

  applyEffects(role.startEffects);

  elements.startScreen.classList.add("hidden");
  elements.gameScreen.classList.remove("hidden");

  renderDashboard();
  openEventModal(0);
}

function restartGame() {
  closeModal();
  resetState();
  state.selectedRole = null;
  state.teacherMode = false;
  elements.teacherModeStart.checked = false;
  elements.gameScreen.classList.add("hidden");
  elements.startScreen.classList.remove("hidden");
  initializeRoleCards();
  renderSelectedRole();
}

function attachGlobalListeners() {
  elements.startGameButton.addEventListener("click", startGame);
  elements.restartButton.addEventListener("click", restartGame);
  elements.overviewButton.addEventListener("click", openOverviewModal);
  elements.glossaryButton.addEventListener("click", openGlossaryModal);
  elements.teacherToggleButton.addEventListener("click", toggleTeacherMode);
  elements.openCurrentEventButton.addEventListener("click", () => {
    if (!isGameFinished()) {
      openEventModal(state.currentEventIndex);
    }
  });
  elements.teacherModeStart.addEventListener("change", () => {
    state.teacherMode = elements.teacherModeStart.checked;
  });
  elements.modalRoot.addEventListener("click", (event) => {
    if (event.target === elements.modalRoot) {
      closeModal();
    }
  });
}

function init() {
  initializeRoleCards();
  renderSelectedRole();
  attachGlobalListeners();
}

init();
