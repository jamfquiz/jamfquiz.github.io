(() => {
  const LETTERS = ["A", "B", "C", "D"];
  const STORAGE_KEY = "jamf170_quiz_progress_v1";
  const THEME_KEY = "jamf170_dark_mode_v1";
  const MOCK_DURATION_SEC = 45 * 60;
  const MOCK_PASS_PCT = 80;
  const ALL_DOMAINS = [
    "Apple Platform Security",
    "Security Standards & MITRE",
    "Jamf Protect (macOS Security)",
    "Jamf Security Cloud",
  ];

  const state = {
    view: "quiz", // "guide" | "quiz" | "mock"
    stage: 1,
    filteredIndices: [],
    currentPos: 0,
    topic: "ALL",
    missedOnly: false,
    progress: loadProgress(),
    streak: 0,
    guideSearch: "",
    guideLevel: "all",
    mock: {
      phase: "intro", // "intro" | "active" | "result"
      questions: [],
      answers: {}, // idx -> selectedIndex
      flagged: {}, // idx -> bool
      pos: 0,
      remainingSec: MOCK_DURATION_SEC,
      elapsedSec: 0,
      timerId: null,
      showMissedOnly: false,
    },
  };

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return { 1: {}, 2: {}, 3: {}, 4: {} };
  }

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
    } catch (_) {}
  }

  const els = {
    stepperBar: document.getElementById("stepperBar"),
    stageTabs: document.querySelectorAll(".stage-tab"),
    practiceStats: document.getElementById("practiceStats"),
    openMockBtn: document.getElementById("openMockBtn"),
    studyGuideView: document.getElementById("studyGuideView"),
    studyGuideContent: document.getElementById("studyGuideContent"),
    chapterJumpBar: document.getElementById("chapterJumpBar"),
    guideSearchInput: document.getElementById("guideSearchInput"),
    guideLevelBtns: document.querySelectorAll(".pill-btn[data-level]"),
    guideEmptyMsg: document.getElementById("guideEmptyMsg"),
    clearGuideFilterBtn: document.getElementById("clearGuideFilterBtn"),
    guideMockBtn: document.getElementById("guideMockBtn"),
    startStage1Btn: document.getElementById("startStage1Btn"),
    quizView: document.getElementById("quizView"),
    quizActionStrip: document.getElementById("quizActionStrip"),
    topicFilter: document.getElementById("topicFilter"),
    missedOnlyToggle: document.getElementById("missedOnlyToggle"),
    toggleMapBtn: document.getElementById("toggleMapBtn"),
    resetStageBtn: document.getElementById("resetStageBtn"),
    questionMapPanel: document.getElementById("questionMapPanel"),
    mapGrid: document.getElementById("mapGrid"),
    progressFill: document.getElementById("progressFill"),
    streakCount: document.getElementById("streakCount"),
    stageScore: document.getElementById("stageScore"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    toggleFiltersBtn: document.getElementById("toggleFiltersBtn"),
    toggleMapMobileBtn: document.getElementById("toggleMapMobileBtn"),
    resetStageMobileBtn: document.getElementById("resetStageMobileBtn"),
    controlsBar: document.getElementById("controlsBar"),
    qNumber: document.getElementById("qNumber"),
    qTopic: document.getElementById("qTopic"),
    qGrade: document.getElementById("qGrade"),
    qStatusBadge: document.getElementById("qStatusBadge"),
    questionBody: document.getElementById("questionBody"),
    optionsList: document.getElementById("optionsList"),
    feedbackBanner: document.getElementById("feedbackBanner"),
    retryBtn: document.getElementById("retryBtn"),
    showAnswerBtn: document.getElementById("showAnswerBtn"),
    showExplanationBtn: document.getElementById("showExplanationBtn"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    explanationBox: document.getElementById("explanationBox"),
    explanationContent: document.getElementById("explanationContent"),
    // Mock exam elements
    mockView: document.getElementById("mockView"),
    mockIntroPanel: document.getElementById("mockIntroPanel"),
    mockActivePanel: document.getElementById("mockActivePanel"),
    mockResultPanel: document.getElementById("mockResultPanel"),
    mockActionStrip: document.getElementById("mockActionStrip"),
    exitMockIntroBtn: document.getElementById("exitMockIntroBtn"),
    startMockNowBtn: document.getElementById("startMockNowBtn"),
    mockAnsweredCount: document.getElementById("mockAnsweredCount"),
    mockTimer: document.getElementById("mockTimer"),
    quitMockBtn: document.getElementById("quitMockBtn"),
    submitMockBtn: document.getElementById("submitMockBtn"),
    mockNavMap: document.getElementById("mockNavMap"),
    mockQNumber: document.getElementById("mockQNumber"),
    mockQTopic: document.getElementById("mockQTopic"),
    mockQGrade: document.getElementById("mockQGrade"),
    mockFlagBtn: document.getElementById("mockFlagBtn"),
    mockFlagStripBtn: document.getElementById("mockFlagStripBtn"),
    mockQuestionBody: document.getElementById("mockQuestionBody"),
    mockOptionsList: document.getElementById("mockOptionsList"),
    mockPrevBtn: document.getElementById("mockPrevBtn"),
    mockNextBtn: document.getElementById("mockNextBtn"),
    mockResultHero: document.getElementById("mockResultHero"),
    mockResultBadge: document.getElementById("mockResultBadge"),
    mockResultHeadline: document.getElementById("mockResultHeadline"),
    mockResultSub: document.getElementById("mockResultSub"),
    mockDomainBars: document.getElementById("mockDomainBars"),
    retakeMockBtn: document.getElementById("retakeMockBtn"),
    resultBackPracticeBtn: document.getElementById("resultBackPracticeBtn"),
    toggleWrongReviewBtn: document.getElementById("toggleWrongReviewBtn"),
    mockReviewList: document.getElementById("mockReviewList"),
  };

  // ── Study Guide ──
  const CHAPTER_NAMES = {
    1: "Apple Security: Boot & Encryption",
    2: "Runtime Defenses & MDM (TCC/PPPC)",
    3: "Standards, CIS & mSCP",
    4: "MITRE ATT&CK® for macOS",
    5: "Jamf Protect Architecture & Deployment",
    6: "Detection, Prevent Lists & Telemetry",
    7: "Jamf Security Cloud & Jamf Trust",
    8: "Exam Cram Sheet, CLI & Strategy",
  };

  const LEVEL_META = {
    beginner: { label: "Beginner", cls: "level-beginner" },
    intermediate: { label: "Intermediate", cls: "level-intermediate" },
    advanced: { label: "Advanced", cls: "level-advanced" },
  };

  function renderStudyGuide() {
    const sections = window.JAMF_STUDY_GUIDE || [];
    const term = state.guideSearch.trim().toLowerCase();

    const filtered = sections.filter((sec) => {
      const levelOk = state.guideLevel === "all" || sec.level === state.guideLevel;
      if (!levelOk) return false;
      if (!term) return true;
      const hay = `${sec.title} ${sec.body} ${sec.tip || ""} ${(sec.selfCheck || []).map((c) => c.q + " " + c.a).join(" ")}`
        .replace(/<[^>]+>/g, " ")
        .toLowerCase();
      return hay.includes(term);
    });

    const chapters = {};
    const chapterOrder = [];
    filtered.forEach((sec) => {
      const ch = sec.chapter || 0;
      if (!chapters[ch]) {
        chapters[ch] = [];
        chapterOrder.push(ch);
      }
      chapters[ch].push(sec);
    });

    // Jump bar (always lists all 8 chapters)
    const allChapters = [...new Set(sections.map((s) => s.chapter))];
    els.chapterJumpBar.innerHTML = allChapters
      .map(
        (ch) =>
          `<button class="chapter-jump-btn" data-jump-ch="${ch}">Ch. ${ch}: ${CHAPTER_NAMES[ch]?.split(":")[0] || "Topic"}</button>`
      )
      .join("");
    els.chapterJumpBar.querySelectorAll("[data-jump-ch]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chNum = btn.dataset.jumpCh;
        const target = document.getElementById(`guide-chapter-${chNum}`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          state.guideSearch = "";
          state.guideLevel = "all";
          els.guideSearchInput.value = "";
          els.guideLevelBtns.forEach((b) => b.classList.toggle("active", b.dataset.level === "all"));
          renderStudyGuide();
          setTimeout(() => {
            document.getElementById(`guide-chapter-${chNum}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
          }, 20);
        }
      });
    });

    if (filtered.length === 0) {
      els.studyGuideContent.innerHTML = "";
      els.guideEmptyMsg.classList.remove("hidden");
      return;
    }
    els.guideEmptyMsg.classList.add("hidden");

    const renderSelfCheck = (checks) => {
      if (!checks || !checks.length) return "";
      return `<div class="self-check">
        <div class="self-check-title">Quick Self-Check (${checks.length} Questions — click to reveal)</div>
        ${checks
          .map(
            (c, i) => `
          <div class="self-check-item">
            <div class="sc-question" role="button" tabindex="0">
              <span class="sc-num">${i + 1}.</span>
              <span>${c.q}</span>
              <span class="sc-hint">▼ Answer</span>
            </div>
            <div class="sc-answer">${c.a}</div>
          </div>`
          )
          .join("")}
      </div>`;
    };

    els.studyGuideContent.innerHTML = chapterOrder
      .map((ch) => {
        const cards = chapters[ch];
        return `
        <div class="chapter-block" id="guide-chapter-${ch}">
          <div class="chapter-heading">
            <span class="chapter-num">Chapter ${ch}</span>
            <span class="chapter-name">${CHAPTER_NAMES[ch] || `Chapter ${ch}`}</span>
          </div>
          <div class="chapter-cards">
            ${cards
              .map((sec) => {
                const lm = LEVEL_META[sec.level] || { label: sec.level, cls: "" };
                return `
              <article class="guide-card">
                <div class="card-header-row">
                  <h3>${sec.title}</h3>
                  <span class="level-badge ${lm.cls}">${lm.label}</span>
                </div>
                ${sec.body}
                ${sec.tip ? `<div class="guide-tip"><strong>Exam Pro-Tip:</strong> ${sec.tip}</div>` : ""}
                ${renderSelfCheck(sec.selfCheck)}
              </article>`;
              })
              .join("")}
          </div>
        </div>`;
      })
      .join("");

    els.studyGuideContent.querySelectorAll(".sc-question").forEach((el) => {
      const toggle = () => el.nextElementSibling.classList.toggle("visible");
      el.addEventListener("click", toggle);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });
    });
  }

  // ── Practice Quiz Engine ──
  function getStageQuestions(stage = state.stage) {
    return (window.JAMF_STAGES && window.JAMF_STAGES[stage]) || [];
  }

  function getQuestionState(qId) {
    if (!state.progress[state.stage]) state.progress[state.stage] = {};
    return state.progress[state.stage][qId] || null;
  }

  function setQuestionState(qId, patch) {
    if (!state.progress[state.stage]) state.progress[state.stage] = {};
    const prev = state.progress[state.stage][qId] || {};
    state.progress[state.stage][qId] = { ...prev, ...patch };
    saveProgress();
  }

  function rebuildFilter() {
    const questions = getStageQuestions();
    const stageProg = state.progress[state.stage] || {};
    state.filteredIndices = [];
    questions.forEach((q, idx) => {
      const topicOk = state.topic === "ALL" || q.topic === state.topic;
      const qState = stageProg[q.id];
      const missedOk = !state.missedOnly || (qState && qState.status === "wrong");
      if (topicOk && missedOk) state.filteredIndices.push(idx);
    });
    state.currentPos = 0;
  }

  function updateStageMiniStats() {
    for (let s = 1; s <= 4; s++) {
      const qs = getStageQuestions(s);
      const prog = state.progress[s] || {};
      const correctCount = qs.filter((q) => prog[q.id]?.status === "correct").length;
      const el = document.getElementById(`miniProg${s}`);
      if (el) el.textContent = `${correctCount}/${qs.length}`;
    }
  }

  function renderMap() {
    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    const activeOriginalIdx = state.filteredIndices[state.currentPos];
    els.mapGrid.innerHTML = "";
    questions.forEach((q, idx) => {
      const btn = document.createElement("button");
      btn.className = "map-cell";
      btn.textContent = idx + 1;
      const st = prog[q.id]?.status;
      if (st === "correct") btn.classList.add("correct");
      else if (st === "wrong") btn.classList.add("wrong");
      else if (st === "revealed") btn.classList.add("revealed");
      if (idx === activeOriginalIdx) btn.classList.add("current");
      btn.addEventListener("click", () => {
        const pos = state.filteredIndices.indexOf(idx);
        if (pos >= 0) {
          state.currentPos = pos;
        } else {
          state.topic = "ALL";
          state.missedOnly = false;
          els.topicFilter.value = "ALL";
          els.missedOnlyToggle.checked = false;
          rebuildFilter();
          state.currentPos = idx;
        }
        render();
      });
      els.mapGrid.appendChild(btn);
    });
  }

  function render() {
    updateStageMiniStats();

    const isMock = state.view === "mock";
    els.stepperBar.classList.toggle("hidden", isMock && state.mock.phase === "active");
    els.practiceStats.classList.toggle("hidden", isMock);
    document.body.classList.toggle("mobile-hide-footer", state.view === "quiz" || (isMock && state.mock.phase === "active"));

    els.stageTabs.forEach((tab) => {
      if (tab.dataset.view === "guide") {
        tab.classList.toggle("active", state.view === "guide");
      } else {
        tab.classList.toggle("active", state.view === "quiz" && Number(tab.dataset.stage) === state.stage);
      }
    });

    els.studyGuideView.classList.toggle("hidden", state.view !== "guide");
    els.quizView.classList.toggle("hidden", state.view !== "quiz");
    els.quizActionStrip.classList.toggle("hidden", state.view !== "quiz");
    els.mockView.classList.toggle("hidden", state.view !== "mock");
    els.mockActionStrip.classList.toggle("hidden", !(isMock && state.mock.phase === "active"));

    if (state.view === "guide") return;
    if (state.view === "mock") {
      renderMock();
      return;
    }

    const questions = getStageQuestions();
    const prog = state.progress[state.stage] || {};
    const total = questions.length;
    const correctTotal = questions.filter((q) => prog[q.id]?.status === "correct").length;

    els.stageScore.textContent = `${correctTotal} / ${total}`;
    els.streakCount.textContent = state.streak;
    els.progressFill.style.width = total ? `${(correctTotal / total) * 100}%` : "0%";

    if (state.filteredIndices.length === 0) {
      els.qNumber.textContent = "No matching questions";
      els.qTopic.textContent = state.topic === "ALL" ? "All Domains" : state.topic;
      els.qGrade.textContent = `Stage ${state.stage}`;
      els.qStatusBadge.textContent = "";
      els.questionBody.innerHTML = state.missedOnly
        ? "<p>Great work! You have no missed questions under this filter.</p>"
        : "<p>No questions found for this filter.</p>";
      els.optionsList.innerHTML = "";
      els.feedbackBanner.classList.add("hidden");
      els.retryBtn.classList.add("hidden");
      els.explanationBox.classList.add("hidden");
      els.prevBtn.disabled = true;
      els.nextBtn.disabled = true;
      renderMap();
      return;
    }

    const qIdx = state.filteredIndices[state.currentPos];
    const q = questions[qIdx];
    const qState = getQuestionState(q.id) || {};

    els.qNumber.textContent = `Question ${qIdx + 1} of ${total}`;
    els.qTopic.textContent = q.topic;
    els.qGrade.textContent = q.grade || `Stage ${state.stage}`;

    if (qState.status === "correct") {
      els.qStatusBadge.textContent = "✓ Solved";
      els.qStatusBadge.style.color = "var(--success)";
    } else if (qState.status === "wrong") {
      els.qStatusBadge.textContent = "✕ Try Again";
      els.qStatusBadge.style.color = "var(--danger)";
    } else if (qState.status === "revealed") {
      els.qStatusBadge.textContent = "Answer Shown";
      els.qStatusBadge.style.color = "var(--warning)";
    } else {
      els.qStatusBadge.textContent = "";
    }

    els.questionBody.innerHTML = q.question;
    els.optionsList.innerHTML = "";
    const locked = qState.status === "correct" || qState.status === "revealed" || qState.status === "wrong";
    q.options.forEach((optHtml, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.disabled = locked;
      if (qState.selectedIndex === idx) {
        if (idx === q.answerIndex) btn.classList.add("selected-correct");
        else btn.classList.add("selected-wrong");
      } else if (qState.status === "revealed" && idx === q.answerIndex) {
        btn.classList.add("revealed-answer");
      }
      btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${optHtml}</span>`;
      btn.addEventListener("click", () => handleSelect(q, idx));
      els.optionsList.appendChild(btn);
    });

    els.feedbackBanner.className = "feedback-banner";
    if (qState.status === "correct") {
      els.feedbackBanner.classList.add("correct");
      els.feedbackBanner.textContent = `Correct! (${LETTERS[q.answerIndex]}) — Nice work!`;
      els.retryBtn.classList.add("hidden");
    } else if (qState.status === "wrong") {
      els.feedbackBanner.classList.add("wrong");
      els.feedbackBanner.textContent = `Not quite (${LETTERS[qState.selectedIndex]}). Click "Retry" to try again, or inspect the answer & explanation.`;
      els.retryBtn.classList.remove("hidden");
    } else if (qState.status === "revealed") {
      els.feedbackBanner.classList.add("info");
      els.feedbackBanner.textContent = `Answer revealed: (${LETTERS[q.answerIndex]}). Read the reasoning below or click Retry to solve it yourself.`;
      els.retryBtn.classList.remove("hidden");
    } else {
      els.feedbackBanner.classList.add("hidden");
      els.retryBtn.classList.add("hidden");
    }

    if (qState.showExplanation) {
      els.explanationContent.innerHTML = q.explanation;
      els.explanationBox.classList.remove("hidden");
      els.showExplanationBtn.innerHTML = `<span class="desk-only">Hide Explanation</span><span class="mob-only">Hide</span>`;
    } else {
      els.explanationBox.classList.add("hidden");
      els.showExplanationBtn.innerHTML = `<span class="desk-only">Show Explanation</span><span class="mob-only">Explain</span>`;
    }

    els.prevBtn.disabled = state.currentPos <= 0;
    els.nextBtn.disabled = state.currentPos >= state.filteredIndices.length - 1;
    renderMap();
  }

  function handleSelect(q, idx) {
    if (idx === q.answerIndex) {
      state.streak += 1;
      setQuestionState(q.id, { selectedIndex: idx, status: "correct" });
    } else {
      state.streak = 0;
      setQuestionState(q.id, { selectedIndex: idx, status: "wrong" });
    }
    render();
  }

  // ── Timed Mock Exam Engine (30 Q / 45 min / 80% pass) ──
  function stopMockTimer() {
    if (state.mock.timerId) {
      clearInterval(state.mock.timerId);
      state.mock.timerId = null;
    }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function sampleMockQuestions() {
    // Pool all 400 questions, sample 8 + 7 + 8 + 7 = 30 across all 4 official domains
    const all = [1, 2, 3, 4].flatMap((s) =>
      getStageQuestions(s).map((q) => ({ ...q, stage: s }))
    );
    const quotas = {
      "Apple Platform Security": 8,
      "Security Standards & MITRE": 7,
      "Jamf Protect (macOS Security)": 8,
      "Jamf Security Cloud": 7,
    };
    const picked = [];
    for (const [domain, count] of Object.entries(quotas)) {
      const pool = shuffle(all.filter((q) => q.topic === domain));
      picked.push(...pool.slice(0, count));
    }
    return shuffle(picked);
  }

  function startMockExam() {
    stopMockTimer();
    state.mock.questions = sampleMockQuestions();
    state.mock.answers = {};
    state.mock.flagged = {};
    state.mock.pos = 0;
    state.mock.remainingSec = MOCK_DURATION_SEC;
    state.mock.elapsedSec = 0;
    state.mock.showMissedOnly = false;
    state.mock.phase = "active";

    state.mock.timerId = setInterval(() => {
      state.mock.remainingSec -= 1;
      state.mock.elapsedSec += 1;
      updateMockTimerDisplay();
      if (state.mock.remainingSec <= 0) {
        submitMockExam(true);
      }
    }, 1000);
    render();
  }

  function updateMockTimerDisplay() {
    els.mockTimer.textContent = formatMMSS(state.mock.remainingSec);
    els.mockTimer.classList.remove("timer-warn", "timer-danger");
    if (state.mock.remainingSec <= 180) els.mockTimer.classList.add("timer-danger");
    else if (state.mock.remainingSec <= 600) els.mockTimer.classList.add("timer-warn");
  }

  function submitMockExam(timedOut = false) {
    if (!timedOut) {
      const unanswered = state.mock.questions.length - Object.keys(state.mock.answers).length;
      if (unanswered > 0 && !confirm(`You still have ${unanswered} unanswered question(s). Submit exam now?`)) {
        return;
      }
    }
    stopMockTimer();
    state.mock.phase = "result";
    render();
  }

  function renderMock() {
    const p = state.mock.phase;
    els.mockIntroPanel.classList.toggle("hidden", p !== "intro");
    els.mockActivePanel.classList.toggle("hidden", p !== "active");
    els.mockResultPanel.classList.toggle("hidden", p !== "result");

    if (p === "intro") return;

    if (p === "active") {
      const qs = state.mock.questions;
      const pos = state.mock.pos;
      const q = qs[pos];
      const answeredCount = Object.keys(state.mock.answers).length;
      els.mockAnsweredCount.textContent = `${answeredCount} / ${qs.length} answered`;
      updateMockTimerDisplay();

      els.mockNavMap.innerHTML = "";
      qs.forEach((_, idx) => {
        const btn = document.createElement("button");
        btn.className = "map-cell";
        btn.textContent = idx + 1;
        if (state.mock.flagged[idx]) btn.classList.add("flagged");
        else if (state.mock.answers[idx] !== undefined) btn.classList.add("answered");
        if (idx === pos) btn.classList.add("current");
        btn.addEventListener("click", () => {
          state.mock.pos = idx;
          renderMock();
        });
        els.mockNavMap.appendChild(btn);
      });

      els.mockQNumber.textContent = `Exam Question ${pos + 1} of ${qs.length}`;
      els.mockQTopic.textContent = q.topic;
      els.mockQGrade.textContent = q.grade;

      const isFlagged = !!state.mock.flagged[pos];
      const flagTxt = isFlagged ? "★ Flagged" : "☆ Flag for Review";
      els.mockFlagBtn.textContent = flagTxt;
      els.mockFlagStripBtn.textContent = flagTxt;
      els.mockFlagBtn.classList.toggle("flagged", isFlagged);

      els.mockQuestionBody.innerHTML = q.question;
      els.mockOptionsList.innerHTML = "";
      q.options.forEach((optHtml, idx) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        if (state.mock.answers[pos] === idx) btn.classList.add("selected-neutral");
        btn.innerHTML = `<span class="option-letter">${LETTERS[idx]}</span><span>${optHtml}</span>`;
        btn.addEventListener("click", () => {
          state.mock.answers[pos] = idx;
          renderMock();
        });
        els.mockOptionsList.appendChild(btn);
      });

      els.mockPrevBtn.disabled = pos <= 0;
      els.mockNextBtn.disabled = pos >= qs.length - 1;
      return;
    }

    // Results view
    const qs = state.mock.questions;
    let correct = 0;
    const domStats = {};
    ALL_DOMAINS.forEach((d) => (domStats[d] = { total: 0, correct: 0 }));

    qs.forEach((q, idx) => {
      const ok = state.mock.answers[idx] === q.answerIndex;
      if (ok) correct += 1;
      if (!domStats[q.topic]) domStats[q.topic] = { total: 0, correct: 0 };
      domStats[q.topic].total += 1;
      if (ok) domStats[q.topic].correct += 1;
    });

    const pct = Math.round((correct / qs.length) * 100);
    const passed = pct >= MOCK_PASS_PCT;
    els.mockResultHero.className = `result-hero ${passed ? "pass" : "fail"}`;
    els.mockResultBadge.textContent = passed ? "PASS — EXAM READY" : "KEEP PRACTICING";
    els.mockResultHeadline.textContent = `${correct} / ${qs.length} (${pct}%)`;
    els.mockResultSub.textContent = `Time used: ${formatMMSS(state.mock.elapsedSec)} · Passing mark: ${MOCK_PASS_PCT}% (24 / 30)`;

    els.mockDomainBars.innerHTML = ALL_DOMAINS.map((d) => {
      const st = domStats[d] || { total: 0, correct: 0 };
      const dpct = st.total ? Math.round((st.correct / st.total) * 100) : 0;
      return `<div class="domain-bar-row">
        <span><strong>${d}</strong></span>
        <div class="domain-bar-track">
          <div class="domain-bar-fill ${dpct >= 80 ? "fill-pass" : "fill-fail"}" style="width: ${dpct}%"></div>
        </div>
        <span>${st.correct}/${st.total} (${dpct}%)</span>
      </div>`;
    }).join("");

    els.toggleWrongReviewBtn.textContent = state.mock.showMissedOnly ? "Show All 30 Questions" : "Show Missed Only";

    const reviewHtml = qs
      .map((q, idx) => {
        const picked = state.mock.answers[idx];
        const ok = picked === q.answerIndex;
        if (state.mock.showMissedOnly && ok) return "";
        const pickedTxt = picked === undefined ? "Unanswered" : `${LETTERS[picked]} — ${q.options[picked]}`;
        const rightTxt = `${LETTERS[q.answerIndex]} — ${q.options[q.answerIndex]}`;
        return `<article class="review-item ${ok ? "r-correct" : "r-wrong"}">
          <div class="review-head">
            <span><strong>Q${idx + 1}</strong> &middot; ${q.topic}</span>
            <span style="font-weight:700;color:${ok ? "var(--success)" : "var(--danger)"}">${ok ? "✓ Correct" : "✕ Missed"}</span>
          </div>
          <div class="review-q">${q.question}</div>
          <div class="review-ans">
            <div><strong>Your answer:</strong> ${pickedTxt}</div>
            ${ok ? "" : `<div><strong>Correct answer:</strong> ${rightTxt}</div>`}
          </div>
          <div class="explanation-box" style="margin-top:8px">
            <div class="explanation-content">${q.explanation}</div>
          </div>
        </article>`;
      })
      .join("");

    els.mockReviewList.innerHTML = reviewHtml || `<div class="guide-empty">Perfect 30/30 — no missed questions!</div>`;
  }

  // ── Event Wiring ──
  els.stageTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      stopMockTimer();
      if (tab.dataset.view === "guide") {
        state.view = "guide";
      } else {
        state.view = "quiz";
        state.stage = Number(tab.dataset.stage);
        rebuildFilter();
      }
      render();
      window.scrollTo(0, 0);
    });
  });

  els.openMockBtn.addEventListener("click", () => {
    stopMockTimer();
    state.view = "mock";
    state.mock.phase = "intro";
    render();
  });

  els.guideMockBtn.addEventListener("click", () => {
    state.view = "mock";
    state.mock.phase = "intro";
    render();
  });

  els.startStage1Btn.addEventListener("click", () => {
    state.view = "quiz";
    state.stage = 1;
    rebuildFilter();
    render();
  });

  els.guideSearchInput.addEventListener("input", (e) => {
    state.guideSearch = e.target.value;
    renderStudyGuide();
  });

  els.guideLevelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.guideLevel = btn.dataset.level;
      els.guideLevelBtns.forEach((b) => b.classList.toggle("active", b === btn));
      renderStudyGuide();
    });
  });

  els.clearGuideFilterBtn.addEventListener("click", () => {
    state.guideSearch = "";
    state.guideLevel = "all";
    els.guideSearchInput.value = "";
    els.guideLevelBtns.forEach((b) => b.classList.toggle("active", b.dataset.level === "all"));
    renderStudyGuide();
  });

  els.topicFilter.addEventListener("change", (e) => {
    state.topic = e.target.value;
    rebuildFilter();
    render();
  });

  els.missedOnlyToggle.addEventListener("change", (e) => {
    state.missedOnly = e.target.checked;
    rebuildFilter();
    render();
  });

  els.toggleMapBtn.addEventListener("click", () => {
    els.questionMapPanel.classList.toggle("hidden");
  });

  els.toggleMapMobileBtn.addEventListener("click", () => {
    els.questionMapPanel.classList.toggle("hidden");
  });

  els.toggleFiltersBtn.addEventListener("click", () => {
    const open = els.controlsBar.classList.toggle("open");
    els.toggleFiltersBtn.setAttribute("aria-expanded", String(open));
    els.toggleFiltersBtn.textContent = open ? "Filters ▴" : "Filters ▾";
  });

  const doResetStage = () => {
    if (!confirm(`Reset all saved progress for Stage ${state.stage}?`)) return;
    state.progress[state.stage] = {};
    state.streak = 0;
    saveProgress();
    rebuildFilter();
    render();
  };

  els.resetStageBtn.addEventListener("click", doResetStage);
  els.resetStageMobileBtn.addEventListener("click", doResetStage);

  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    els.themeToggleBtn.textContent = dark ? "☀️" : "🌙";
    els.themeToggleBtn.title = dark ? "Switch to light mode" : "Switch to bedtime dark mode";
  }

  let isDark = false;
  try {
    isDark = localStorage.getItem(THEME_KEY) === "1";
  } catch (_) {}
  applyTheme(isDark);

  els.themeToggleBtn.addEventListener("click", () => {
    isDark = !isDark;
    try {
      localStorage.setItem(THEME_KEY, isDark ? "1" : "0");
    } catch (_) {}
    applyTheme(isDark);
  });

  els.retryBtn.addEventListener("click", () => {
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    setQuestionState(q.id, { selectedIndex: null, status: null });
    render();
  });

  els.showAnswerBtn.addEventListener("click", () => {
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    setQuestionState(q.id, { status: "revealed", selectedIndex: q.answerIndex });
    render();
  });

  els.showExplanationBtn.addEventListener("click", () => {
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    const prev = getQuestionState(q.id);
    setQuestionState(q.id, { showExplanation: !(prev && prev.showExplanation) });
    render();
  });

  els.prevBtn.addEventListener("click", () => {
    if (state.currentPos > 0) {
      state.currentPos -= 1;
      render();
    }
  });

  els.nextBtn.addEventListener("click", () => {
    if (state.currentPos < state.filteredIndices.length - 1) {
      state.currentPos += 1;
      render();
    }
  });

  // Mock Exam events
  els.exitMockIntroBtn.addEventListener("click", () => {
    state.view = "quiz";
    render();
  });
  els.startMockNowBtn.addEventListener("click", startMockExam);
  els.quitMockBtn.addEventListener("click", () => {
    if (!confirm("Exit the mock exam? Your current attempt will not be saved.")) return;
    stopMockTimer();
    state.view = "quiz";
    render();
  });
  els.submitMockBtn.addEventListener("click", () => submitMockExam(false));
  const toggleFlag = () => {
    state.mock.flagged[state.mock.pos] = !state.mock.flagged[state.mock.pos];
    renderMock();
  };
  els.mockFlagBtn.addEventListener("click", toggleFlag);
  els.mockFlagStripBtn.addEventListener("click", toggleFlag);
  els.mockPrevBtn.addEventListener("click", () => {
    if (state.mock.pos > 0) {
      state.mock.pos -= 1;
      renderMock();
    }
  });
  els.mockNextBtn.addEventListener("click", () => {
    if (state.mock.pos < state.mock.questions.length - 1) {
      state.mock.pos += 1;
      renderMock();
    }
  });
  els.retakeMockBtn.addEventListener("click", startMockExam);
  els.resultBackPracticeBtn.addEventListener("click", () => {
    state.view = "quiz";
    render();
  });
  els.toggleWrongReviewBtn.addEventListener("click", () => {
    state.mock.showMissedOnly = !state.mock.showMissedOnly;
    renderMock();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    const key = e.key.toUpperCase();

    if (state.view === "mock" && state.mock.phase === "active") {
      if (LETTERS.includes(key)) {
        state.mock.answers[state.mock.pos] = LETTERS.indexOf(key);
        renderMock();
      } else if (key === "N" && state.mock.pos < state.mock.questions.length - 1) {
        state.mock.pos += 1;
        renderMock();
      } else if (key === "P" && state.mock.pos > 0) {
        state.mock.pos -= 1;
        renderMock();
      }
      return;
    }

    if (state.view !== "quiz") return;
    const qIdx = state.filteredIndices[state.currentPos];
    const q = getStageQuestions()[qIdx];
    if (!q) return;
    const qState = getQuestionState(q.id) || {};
    const locked = qState.status === "correct" || qState.status === "revealed" || qState.status === "wrong";

    if (LETTERS.includes(key) && !locked) {
      handleSelect(q, LETTERS.indexOf(key));
    } else if (key === "N" && state.currentPos < state.filteredIndices.length - 1) {
      state.currentPos += 1;
      render();
    } else if (key === "P" && state.currentPos > 0) {
      state.currentPos -= 1;
      render();
    }
  });

  // Init
  renderStudyGuide();
  rebuildFilter();
  render();
})();
