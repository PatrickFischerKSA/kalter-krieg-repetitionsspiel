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

const PHASE_INFO = {
  "Kriegsende und Neuordnung": {
    description:
      "Die gemeinsame Kriegsallianz organisiert Sieg, Besatzung und erste Nachkriegsinstitutionen. Kooperation ist noch möglich, aber erste Zielkonflikte werden sichtbar.",
    goal:
      "Nach dieser Phase kannst du erklären, warum aus gemeinsamen Kriegszielen noch keine stabile Friedensordnung entstand."
  },
  "Zerfall der Allianz": {
    description:
      "Misstrauen wächst. Reden, Doktrinen und Wirtschaftsprogramme deuten die Nachkriegsordnung zunehmend als Systemkonflikt.",
    goal:
      "Nach dieser Phase kannst du zeigen, wie aus politischen Deutungen, Sicherheitsinteressen und Wirtschaftshilfen schrittweise Blockbildung wurde."
  },
  "Zuspitzung des Konflikts": {
    description:
      "Deutschland und besonders Berlin werden zum Kristallisationspunkt der Blockbildung. Aus Spannungen werden dauerhafte institutionelle Gegensätze.",
    goal:
      "Nach dieser Phase kannst du begründen, weshalb Deutschland und Berlin zum Zentrum des frühen Kalten Krieges wurden."
  }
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
  events: [],
  currentEventIndex: 0,
  stats: { ...BASE_STATS },
  answers: [],
  pendingDecision: null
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
  phaseGoal: document.getElementById("phase-goal"),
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

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getRoleConfig() {
  return ROLE_CONFIG[state.selectedRole];
}

function getEvents() {
  return state.events.length ? state.events : window.GAME_EVENTS;
}

function getCurrentEvent() {
  return getEvents()[state.currentEventIndex] || null;
}

function getCurrentPhase() {
  const currentEvent = getCurrentEvent();
  if (currentEvent) {
    return currentEvent.phase;
  }
  const events = getEvents();
  return events[events.length - 1].phase;
}

function getAnsweredEvent(eventId) {
  return state.answers.find((entry) => entry.eventId === eventId);
}

function isGameFinished() {
  return state.currentEventIndex >= getEvents().length;
}

function getCompletedCount() {
  return state.answers.length;
}

function applyEffects(effects) {
  STAT_CONFIG.forEach((stat) => {
    state.stats[stat.key] = clamp(state.stats[stat.key] + (effects[stat.key] || 0));
  });
}

function shuffleArray(items) {
  const copy = [...items];

  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swapIndex]] = [copy[swapIndex], copy[index]];
  }

  return copy;
}

function createBalancedSlotPool(eventCount, optionCount) {
  const slotOrder = shuffleArray([...Array(optionCount).keys()]);
  const baseCount = Math.floor(eventCount / optionCount);
  const remainder = eventCount % optionCount;
  const pool = [];

  slotOrder.forEach((slot, slotIndex) => {
    const occurrences = baseCount + (slotIndex < remainder ? 1 : 0);
    for (let count = 0; count < occurrences; count += 1) {
      pool.push(slot);
    }
  });

  return shuffleArray(pool);
}

// Mischt die Wissensfragen pro Spieldurchlauf neu und verteilt korrekte Antworten zugleich fair auf die verfügbaren Positionen.
function createSessionEvents() {
  const events = typeof structuredClone === "function"
    ? structuredClone(window.GAME_EVENTS)
    : JSON.parse(JSON.stringify(window.GAME_EVENTS));
  const groupsByOptionCount = new Map();

  events.forEach((event, eventIndex) => {
    const optionCount = event.knowledgeQuestion.options.length;
    const group = groupsByOptionCount.get(optionCount) || [];
    group.push(eventIndex);
    groupsByOptionCount.set(optionCount, group);
  });

  groupsByOptionCount.forEach((eventIndices, optionCount) => {
    const slotPool = createBalancedSlotPool(eventIndices.length, optionCount);

    eventIndices.forEach((eventIndex, groupIndex) => {
      const event = events[eventIndex];
      const correctOption = event.knowledgeQuestion.options.find((option) => option.correct);
      const incorrectOptions = shuffleArray(
        event.knowledgeQuestion.options.filter((option) => !option.correct)
      );
      const arrangedOptions = [];
      const targetSlot = slotPool[groupIndex];
      let incorrectIndex = 0;

      for (let slot = 0; slot < optionCount; slot += 1) {
        if (slot === targetSlot) {
          arrangedOptions.push(correctOption);
        } else {
          arrangedOptions.push(incorrectOptions[incorrectIndex]);
          incorrectIndex += 1;
        }
      }

      event.knowledgeQuestion.options = arrangedOptions;
    });
  });

  return events;
}

function resetProgress() {
  state.started = false;
  state.events = [];
  state.currentEventIndex = 0;
  state.stats = { ...BASE_STATS };
  state.answers = [];
  state.pendingDecision = null;
}

function initializeRoleCards() {
  elements.roleGrid.innerHTML = Object.entries(ROLE_CONFIG)
    .map(
      ([roleKey, role]) => `
        <button class="role-card" data-role="${roleKey}" type="button">
          <h3>${role.label}</h3>
          <p>${role.description}</p>
        </button>
      `
    )
    .join("");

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
      <p>Wähle eine Perspektive, um das Spiel zu starten. Jede Rolle setzt andere historische Prioritäten und verändert die Ausgangslage leicht.</p>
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
  const events = getEvents();
  const total = events.length;
  const phase = getCurrentPhase();
  const phaseInfo = PHASE_INFO[phase];
  const progressPercent = (completed / total) * 100;

  elements.progressLabel.textContent = `Fortschritt: ${completed} von ${total} Ereignissen abgeschlossen`;
  elements.currentPhaseTitle.textContent = phase;
  elements.phaseDescription.textContent = phaseInfo.description;
  elements.phaseGoal.textContent = phaseInfo.goal;
  elements.progressFill.style.width = `${progressPercent}%`;

  const phaseNames = [...new Set(events.map((event) => event.phase))];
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
  elements.timeline.innerHTML = getEvents()
    .map((event, index) => {
      const answer = getAnsweredEvent(event.id);
      const isCompleted = Boolean(answer);
      const isCurrent = index === state.currentEventIndex && !isGameFinished();
      const isLocked = index > state.currentEventIndex;
      const alignment = index % 2 === 0 ? "left" : "right";
      const isKnowledgeStage =
        state.pendingDecision && state.pendingDecision.eventIndex === index && !answer;

      let summary = "Zum Bearbeiten öffnen";
      if (isLocked) {
        summary = "Noch gesperrt";
      } else if (answer) {
        summary = `Entscheidung getroffen · Wissensfrage ${answer.knowledgeCorrect ? "korrekt" : "überprüft"}`;
      } else if (isKnowledgeStage) {
        summary = "Wissensfrage läuft";
      }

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
      openEventModal(Number(button.dataset.eventIndex));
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

function createPerspectivesMarkup(event) {
  if (!event.perspectives || !event.perspectives.length) {
    return "";
  }

  return `
    <section class="perspective-box">
      <h4>Wie wurde dieselbe Lage unterschiedlich gedeutet?</h4>
      <div class="perspective-grid">
        ${event.perspectives
          .map(
            (entry) => `
              <article class="perspective-item">
                <h5>${entry.label}</h5>
                <p>${entry.text}</p>
              </article>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function createMisconceptionMarkup(event) {
  if (!event.misconception) {
    return "";
  }

  return `
    <section class="misconception-box">
      <h4>Typische Fehlvorstellung</h4>
      <p><strong>${event.misconception.claim}</strong></p>
      <p>${event.misconception.clarification}</p>
    </section>
  `;
}

function getEventStage(eventIndex) {
  const event = getEvents()[eventIndex];
  if (getAnsweredEvent(event.id)) {
    return "result";
  }
  if (state.pendingDecision && state.pendingDecision.eventIndex === eventIndex) {
    return "knowledge";
  }
  return "decision";
}

function showModal(markup) {
  elements.modalRoot.innerHTML = markup;
  elements.modalRoot.classList.remove("hidden");
}

function closeModal() {
  elements.modalRoot.classList.add("hidden");
  elements.modalRoot.innerHTML = "";
}

function buildDecisionStage(event) {
  return `
    <section class="context-box">
      <h4>Historischer Kurzkontext</h4>
      <p>${event.context}</p>
    </section>
    <section class="question-box">
      <h4>1. Dilemma und Entscheidung</h4>
      <p>${event.question}</p>
    </section>
    <div class="options-list">
      ${event.options
        .map(
          (option, optionIndex) => `
            <button class="option-button" type="button" data-option-index="${optionIndex}">
              <strong>Option ${optionIndex + 1}</strong>
              <span>${option.label}</span>
              ${state.teacherMode ? `<div class="teacher-hint">${option.teacherHint}</div>` : ""}
            </button>
          `
        )
        .join("")}
    </div>
  `;
}

function buildKnowledgeStage(event, pendingDecision) {
  const selectedOption = event.options[pendingDecision.optionIndex];

  return `
    <section class="feedback-box">
      <h4>Deine gewählte Linie</h4>
      <p><strong>${selectedOption.label}</strong></p>
      <p>Bevor die historische Einordnung erscheint, folgt eine kurze Wissensfrage. So verknüpfst du Urteil und Sachwissen direkt miteinander.</p>
    </section>
    <section class="knowledge-box">
      <h4>2. Kurze Wissensfrage</h4>
      <p>${event.knowledgeQuestion.prompt}</p>
      <div class="options-list">
        ${event.knowledgeQuestion.options
          .map(
            (option, knowledgeIndex) => `
              <button class="option-button" type="button" data-knowledge-index="${knowledgeIndex}">
                <strong>Antwort ${knowledgeIndex + 1}</strong>
                <span>${option.text}</span>
                ${
                  state.teacherMode && option.correct
                    ? '<div class="teacher-hint">Im Lehrpersonenmodus als historisch korrekte Antwort markiert.</div>'
                    : ""
                }
              </button>
            `
          )
          .join("")}
      </div>
    </section>
  `;
}

function buildResultStage(event, answer, isCurrentAnsweredEvent) {
  const knowledgeOption = event.knowledgeQuestion.options[answer.knowledgeIndex];
  const correctOption = event.knowledgeQuestion.options.find((option) => option.correct);

  return `
    <section class="feedback-box">
      <h4>1. Rückmeldung zu deiner Entscheidung</h4>
      <p><strong>${answer.option.label}</strong></p>
      <p>${answer.option.feedback}</p>
    </section>
    <section class="knowledge-box">
      <h4>2. Wissensfrage ausgewertet</h4>
      <p><strong>${event.knowledgeQuestion.prompt}</strong></p>
      <p>Deine Antwort: ${knowledgeOption.text}</p>
      <p><strong>${answer.knowledgeCorrect ? "Korrekt." : "Nicht ganz."}</strong> ${knowledgeOption.explanation}</p>
      ${
        state.teacherMode
          ? `<div class="teacher-hint">Historisch korrekte Antwort: ${correctOption.text}</div>`
          : ""
      }
    </section>
    <section class="historical-box">
      <h4>3. Was geschah historisch?</h4>
      <p>${event.historicalNote}</p>
    </section>
    <section class="delta-box">
      <h4>Auswirkungen auf die Spielwerte</h4>
      ${createDeltaMarkup(answer.option.effects)}
    </section>
    ${createPerspectivesMarkup(event)}
    ${createMisconceptionMarkup(event)}
    <div class="modal-actions">
      ${
        isCurrentAnsweredEvent
          ? `<button class="primary-button" type="button" data-advance-event>${state.currentEventIndex < getEvents().length - 1 ? "Nächstes Ereignis" : "Zur Auswertung"}</button>`
          : `<button class="secondary-button" type="button" data-close-modal>Schliessen</button>`
      }
    </div>
  `;
}

// Öffnet die Ereigniskarte als Lernsequenz aus Dilemma, Wissensfrage und Einordnung.
function openEventModal(eventIndex) {
  const event = getEvents()[eventIndex];
  const answer = getAnsweredEvent(event.id);
  const stage = getEventStage(eventIndex);
  const pendingDecision =
    state.pendingDecision && state.pendingDecision.eventIndex === eventIndex ? state.pendingDecision : null;
  const isCurrentAnsweredEvent = Boolean(answer) && eventIndex === state.currentEventIndex && !isGameFinished();

  let bodyMarkup = "";
  let footerMarkup = `<div class="modal-actions"><button class="secondary-button" type="button" data-close-modal>Schliessen</button></div>`;

  if (stage === "decision") {
    bodyMarkup = buildDecisionStage(event);
  } else if (stage === "knowledge") {
    bodyMarkup = buildKnowledgeStage(event, pendingDecision);
    footerMarkup = `
      <div class="modal-actions">
        <button class="secondary-button" type="button" data-change-decision>Entscheidung ändern</button>
        <button class="secondary-button" type="button" data-close-modal>Zwischenschritt schliessen</button>
      </div>
    `;
  } else {
    bodyMarkup = buildResultStage(event, answer, isCurrentAnsweredEvent);
    footerMarkup = "";
  }

  showModal(`
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="event-title">
      <div class="modal-head">
        <div>
          <p>${event.phase} · ${event.category}</p>
          <h3 id="event-title">${event.title}</h3>
          <div class="modal-meta">
            <span class="mini-badge">${event.date}</span>
            <span class="mini-badge">${getRoleConfig().label}</span>
            <span class="mini-badge">${stage === "decision" ? "Schritt 1 von 3" : stage === "knowledge" ? "Schritt 2 von 3" : "Schritt 3 von 3"}</span>
          </div>
        </div>
        <button class="modal-close" type="button" data-close-modal>Schliessen</button>
      </div>
      <div class="modal-body">
        ${bodyMarkup}
      </div>
      ${footerMarkup}
    </div>
  `);

  elements.modalRoot.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  elements.modalRoot.querySelectorAll("[data-option-index]").forEach((button) => {
    button.addEventListener("click", () => {
      handleDecisionSelection(eventIndex, Number(button.dataset.optionIndex));
    });
  });

  elements.modalRoot.querySelectorAll("[data-knowledge-index]").forEach((button) => {
    button.addEventListener("click", () => {
      handleKnowledgeSelection(eventIndex, Number(button.dataset.knowledgeIndex));
    });
  });

  const changeDecisionButton = elements.modalRoot.querySelector("[data-change-decision]");
  if (changeDecisionButton) {
    changeDecisionButton.addEventListener("click", () => {
      state.pendingDecision = null;
      openEventModal(eventIndex);
    });
  }

  const advanceButton = elements.modalRoot.querySelector("[data-advance-event]");
  if (advanceButton) {
    advanceButton.addEventListener("click", () => {
      closeModal();
      advanceToNextEvent();
    });
  }
}

function handleDecisionSelection(eventIndex, optionIndex) {
  state.pendingDecision = { eventIndex, optionIndex };
  openEventModal(eventIndex);
}

function handleKnowledgeSelection(eventIndex, knowledgeIndex) {
  const event = getEvents()[eventIndex];
  const pendingDecision = state.pendingDecision;

  if (!pendingDecision || pendingDecision.eventIndex !== eventIndex) {
    return;
  }

  const option = event.options[pendingDecision.optionIndex];
  const knowledgeOption = event.knowledgeQuestion.options[knowledgeIndex];

  applyEffects(option.effects);
  state.answers.push({
    eventId: event.id,
    eventTitle: event.title,
    optionIndex: pendingDecision.optionIndex,
    option,
    knowledgeIndex,
    knowledgeCorrect: knowledgeOption.correct
  });
  state.pendingDecision = null;

  renderDashboard();
  openEventModal(eventIndex);
}

function advanceToNextEvent() {
  state.currentEventIndex += 1;
  renderDashboard();

  if (isGameFinished()) {
    renderEndScreen();
    return;
  }

  openEventModal(state.currentEventIndex);
}

function openOverviewModal() {
  const cardsMarkup = getEvents()
    .map((event, index) => {
      const answer = getAnsweredEvent(event.id);
      const answerText = answer
        ? `<p><strong>Deine Entscheidung:</strong> ${answer.option.label}</p><p><strong>Wissensfrage:</strong> ${answer.knowledgeCorrect ? "korrekt beantwortet" : "bearbeitet"}</p>`
        : `<p><strong>Status:</strong> ${index > state.currentEventIndex ? "Noch nicht erreicht" : "Noch offen"}</p>`;

      return `
        <article class="overview-card">
          <p>${event.phase} · ${event.date}</p>
          <h4>${event.title}</h4>
          <p>${event.context}</p>
          ${answerText}
          <p><strong>Wissensfokus:</strong> ${event.knowledgeQuestion.prompt}</p>
        </article>
      `;
    })
    .join("");

  showModal(`
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="overview-title">
      <div class="overview-header">
        <div>
          <p>Chronologischer Überblick mit Dilemmata und Wissensfokus</p>
          <h3 id="overview-title">Historische Übersicht 1945-1949</h3>
        </div>
        <button class="modal-close" type="button" data-close-modal>Schliessen</button>
      </div>
      <div class="overview-grid">${cardsMarkup}</div>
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
  return `
    <div class="teacher-grid">
      ${getEvents()
        .map((event) => {
          const correctKnowledge = event.knowledgeQuestion.options.find((option) => option.correct);
          return `
            <article class="teacher-card">
              <p>${event.date}</p>
              <h4>${event.title}</h4>
              <p><strong>Dilemma:</strong> ${event.question}</p>
              <p><strong>Wissensfrage:</strong> ${event.knowledgeQuestion.prompt}</p>
              <p><strong>Historisch korrekte Wissensantwort:</strong> ${correctKnowledge.text}</p>
              <p><strong>Fehlvorstellung:</strong> ${event.misconception.claim}</p>
            </article>
          `;
        })
        .join("")}
    </div>
  `;
}

function getInterpretationCards() {
  const { trust, europeStability, tension, germanySupply, influenceUSA, influenceUSSR } = state.stats;

  const postwarOrder =
    trust >= 60 && tension <= 45
      ? "Dein Verlauf zeigt, dass Kooperation nach 1945 politisch möglich blieb, wenn Sicherheitsinteressen eingehegt und gemeinsame Regeln ernst genommen wurden. Die Nachkriegsordnung wäre in dieser Lesart weniger von Frontbildung und stärker von abgestimmter Problemlösung geprägt."
      : trust <= 40 && tension >= 60
        ? "In deinem Spiel kippt die Nachkriegsordnung früh in ein Sicherheitsdilemma. Gerade der Versuch, sich abzusichern, verstärkt Misstrauen und beschleunigt die politische Trennung der Siegerkoalition."
        : "Dein Ergebnis liegt zwischen Zusammenarbeit und Konfrontation. Das passt gut zur historischen Übergangsphase, in der Kooperation noch vorhanden war, aber zunehmend von gegensätzlichen Interessen überlagert wurde.";

  const germanyQuestion =
    germanySupply >= 60
      ? "Die Deutschlandfrage wird in deinem Verlauf stark über Stabilisierung und Versorgung bearbeitet. Das deutet darauf hin, dass wirtschaftliche Ordnung und politische Legitimität eng zusammenhängen."
      : germanySupply <= 45
        ? "Die Deutschlandfrage bleibt bei dir krisenhaft. Gerade schlechte Versorgung und institutionelle Unsicherheit machen deutlich, warum Deutschland zwischen 1945 und 1949 nicht nur Objekt, sondern Motor des Konflikts wurde."
        : "Die Deutschlandfrage bleibt ambivalent: Weder gemeinsame Verwaltung noch vollständige Stabilisierung setzen sich klar durch. Genau diese Zwischenlage prägte viele Konflikte der Jahre 1945 bis 1949.";

  const blockFormation =
    influenceUSA >= 58 && influenceUSSR >= 58
      ? "Beide Grossmächte gewinnen in deinem Verlauf an Gewicht. Das spricht für eine frühe Blockbildung, in der Europa zunehmend entlang konkurrierender Machtzentren strukturiert wird."
      : influenceUSA > influenceUSSR
        ? "Westliche Integration und amerikanischer Einfluss prägen dein Ergebnis stärker. Das verweist auf die wachsende Bedeutung von Containment, Marshallplan und Westbindung."
        : influenceUSSR > influenceUSA
          ? "Sowjetische Sicherheitslogik und Einflussraumsicherung prägen dein Ergebnis stärker. Das macht nachvollziehbar, weshalb Osteuropa für Moskau zum Kern einer strategischen Pufferzone wurde."
          : "Keine Seite dominiert vollständig. Dadurch bleibt sichtbar, dass Blockbildung kein einziger Sprung, sondern ein Prozess konkurrierender Entscheidungen war.";

  return [
    { title: "Nachkriegsordnung", text: postwarOrder },
    { title: "Deutschlandfrage", text: germanyQuestion },
    { title: "Blockbildung", text: blockFormation }
  ];
}

// Leitet aus den Endwerten ein interpretierbares politisches Profil ab.
function evaluateEnding() {
  const { trust, europeStability, tension, influenceUSA, influenceUSSR, germanySupply } = state.stats;

  if (trust >= 60 && tension <= 42 && europeStability >= 58) {
    return {
      title: "Kooperationsorientierte Nachkriegsordnung",
      thesis:
        "Deine Entscheidungen halten die Idee einer gemeinsamen Friedensordnung vergleichsweise stark. Konflikte verschwinden nicht, werden aber häufiger über Abstimmung als über offene Frontbildung verarbeitet.",
      interpretation:
        "Das zeigt, dass der Übergang vom Kriegsende zum Kalten Krieg historisch nicht mechanisch verlief. In deinem Spiel blieb Raum für Kooperation, solange Sicherheitsinteressen nicht automatisch als Nullsummenspiel behandelt wurden. Die Deutschlandfrage wäre in diesem Verlauf eher ein gemeinsames Verwaltungsproblem als das Symbol einer unüberbrückbaren Teilung. Gerade dadurch wird sichtbar, wie bedeutsam politische Deutungen und wechselseitige Erwartungen zwischen 1945 und 1949 waren."
    };
  }

  if (tension >= 68 && trust <= 38) {
    return {
      title: "Eskalierende Ost-West-Spannung",
      thesis:
        "Dein Kurs beschleunigt die Konfrontation deutlich. Sicherheitsdenken, Prestigelogik und harte Reaktionen treiben Europa rasch in einen offenen Systemgegensatz.",
      interpretation:
        "Dein Ergebnis macht deutlich, wie leicht Schutzversprechen, Abschreckung und Einflussraumsicherung selbst zum Konflikttreiber werden können. Die Nachkriegsordnung verliert hier schnell ihren kooperativen Charakter und kippt in Blocklogik. Deutschland wird nicht mehr als gemeinsames Problem, sondern als Frontzone gelesen. Damit rückt deine Entwicklung nahe an jene Dynamik heran, die Berlin 1948/49 zum Brennpunkt des frühen Kalten Krieges machte."
    };
  }

  if (influenceUSA >= 58 && influenceUSSR >= 58) {
    return {
      title: "Frühe Blockbildung",
      thesis:
        "Beide Grossmächte gewinnen in deinem Verlauf deutlich an Gewicht. Europa stabilisiert sich teilweise, aber vor allem innerhalb konkurrierender Blöcke.",
      interpretation:
        "Das entspricht der historischen Entwicklung besonders stark: Die Allianz zerfiel nicht in einem einzigen Moment, sondern über mehrere Schritte von 1946 bis 1949. Wirtschaftspolitik, Sicherheitsvorstellungen und Deutschlandfragen verknüpften sich immer enger. In deinem Spiel wird sichtbar, dass Blockbildung nicht nur aus Ideologie bestand, sondern auch aus Versorgungspolitik, Währungsfragen und Prestigekonflikten. Gerade deshalb wurde aus dem Ende des Zweiten Weltkriegs nicht automatisch Frieden, sondern ein neuer Strukturkonflikt."
    };
  }

  if (europeStability <= 44 || germanySupply <= 44) {
    return {
      title: "Instabile Nachkriegsordnung",
      thesis:
        "Versorgungskrisen, institutionelle Unsicherheit und schwache Abstimmung prägen deinen Verlauf. Weder Kooperation noch klare Stabilisierung setzen sich überzeugend durch.",
      interpretation:
        "Diese Auswertung betont, dass der frühe Kalte Krieg nicht nur aus grossen Reden und Gipfeltreffen bestand, sondern auch aus sozialer Not, Verwaltungsproblemen und ökonomischer Unsicherheit. Gerade in Deutschland wirkten Mangel, Währungsfragen und Besatzungspolitik politisch hochbrisant. Wenn Stabilität ausbleibt, gewinnen harte Sicherheitslogiken leichter an Überzeugungskraft. So zeigt dein Ergebnis, wie eng materielle Krise und Blockbildung miteinander verbunden waren."
    };
  }

  return {
    title: "Angespannte, aber begrenzte Konkurrenz",
    thesis:
      "Rivalität bestimmt die Politik, doch an einigen Stellen gelingt es, die Konfliktspannung unterhalb direkter Eskalation zu halten.",
    interpretation:
      "Dein Verlauf liegt zwischen Kooperation und verhärteter Frontbildung. Das ist historisch plausibel, weil viele Akteure 1945 bis 1949 zugleich auf Zusammenarbeit hofften und auf Abschreckung setzten. Die Deutschlandfrage bleibt in dieser Lesart offen genug, um Konflikte zu schüren, aber nicht vollständig entgrenzt. Gerade das macht den beginnenden Kalten Krieg verständlich: Er war scharf und systemisch, blieb zunächst aber unterhalb eines direkten Grossmachtkriegs."
  };
}

function renderEndScreen() {
  const result = evaluateEnding();
  const interpretationCards = getInterpretationCards();
  const knowledgeScore = state.answers.filter((answer) => answer.knowledgeCorrect).length;
  const events = getEvents();

  elements.endScreen.classList.remove("hidden");
  elements.endScreen.innerHTML = `
    <p class="eyebrow">Endauswertung</p>
    <h3>Dein Profil zur Nachkriegsordnung</h3>
    <p>
      Das Spiel ist abgeschlossen. Du hast alle ${events.length} Ereignisse durchlaufen und dabei historische Dilemmata, Wissensfragen und Deutungen des Übergangs vom Kriegsende zur Blockbildung verbunden.
    </p>
    <div class="result-highlight">
      <h4>${result.title}</h4>
      <p>${result.thesis}</p>
      <p>${result.interpretation}</p>
    </div>
    <div class="summary-grid">
      ${interpretationCards
        .map(
          (card) => `
            <article class="result-card">
              <h4>${card.title}</h4>
              <p>${card.text}</p>
            </article>
          `
        )
        .join("")}
    </div>
    <div class="summary-grid">
      <article class="result-card">
        <h4>Wissensbilanz</h4>
        <p>Du hast ${knowledgeScore} von ${events.length} Wissensfragen historisch korrekt beantwortet.</p>
        <p>Die Wissensfragen sollten nicht nur Fakten prüfen, sondern deine Entscheidungen mit historischem Sachwissen rückkoppeln.</p>
      </article>
      <article class="result-card">
        <h4>Gewählte Rolle</h4>
        <p>${getRoleConfig().label}</p>
        <p>${getRoleConfig().description}</p>
      </article>
      <article class="result-card">
        <h4>Didaktische Leitidee</h4>
        <p>Der frühe Kalte Krieg erscheint hier als Prozess: aus Kooperation, Unsicherheit, Deutungen und Entscheidungen entsteht schrittweise eine neue Konfliktordnung.</p>
      </article>
    </div>
    <section class="perspective-box">
      <h4>Reflexionsfragen für die Auswertung</h4>
      <div class="reflection-list">
        <article class="reflection-item">
          <h5>Sicherheitsdenken</h5>
          <p>Wann wird Sicherheitsdenken selbst zum Konflikttreiber?</p>
        </article>
        <article class="reflection-item">
          <h5>Alternativen</h5>
          <p>An welcher Stelle deines Spielverlaufs wäre eine kooperativere Nachkriegsordnung noch am ehesten möglich gewesen?</p>
        </article>
        <article class="reflection-item">
          <h5>Wirtschaft und Macht</h5>
          <p>Wo zeigt sich in deinem Verlauf, dass Hilfsprogramme und Währungsfragen nie nur wirtschaftlich, sondern immer auch politisch waren?</p>
        </article>
      </div>
    </section>
    ${
      state.teacherMode
        ? `
          <div class="summary-grid">
            <article class="result-card">
              <h4>Lehrpersonenmodus</h4>
              <p>Alle Wissenslösungen, Fehlvorstellungen und Perspektivwechsel bleiben zur Auswertung sichtbar.</p>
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

  renderStatusGrid();
  renderProgressPanel();
  renderTimeline();

  const currentEvent = getCurrentEvent();
  elements.openCurrentEventButton.disabled = isGameFinished() || !currentEvent;
  elements.openCurrentEventButton.textContent = currentEvent
    ? `Aktuelles Ereignis öffnen: ${currentEvent.title}`
    : "Auswertung geöffnet";
  elements.endScreen.classList.toggle("hidden", !isGameFinished());
}

function startGame() {
  const selectedRoleKey = state.selectedRole;
  const role = ROLE_CONFIG[selectedRoleKey];

  resetProgress();
  state.selectedRole = selectedRoleKey;
  state.teacherMode = elements.teacherModeStart.checked;
  state.started = true;
  state.events = createSessionEvents();

  applyEffects(role.startEffects);

  elements.startScreen.classList.add("hidden");
  elements.gameScreen.classList.remove("hidden");

  renderDashboard();
  openEventModal(0);
}

function restartGame() {
  closeModal();
  resetProgress();
  state.selectedRole = null;
  state.teacherMode = false;
  elements.teacherModeStart.checked = false;
  elements.gameScreen.classList.add("hidden");
  elements.endScreen.classList.add("hidden");
  elements.startScreen.classList.remove("hidden");
  initializeRoleCards();
  renderSelectedRole();
}

function toggleTeacherMode() {
  state.teacherMode = !state.teacherMode;
  elements.teacherModeStart.checked = state.teacherMode;
  if (state.started) {
    renderDashboard();
  }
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
