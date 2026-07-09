/* CEDS Quest — quiz engine, gamification, and simple local login. */

// ---------- utilities ----------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const sample = (arr, n) => shuffle(arr).slice(0, n);
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const todayStr = () => new Date().toISOString().slice(0, 10);

function escapeHtml(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

// ---------- persistence ----------
const STORE_KEY = "cedsQuestState_v1";

function loadStore() {
  try {
    return JSON.parse(localStorage.getItem(STORE_KEY)) || { users: {}, currentUser: null };
  } catch {
    return { users: {}, currentUser: null };
  }
}
let store = loadStore();
const saveStore = () => localStorage.setItem(STORE_KEY, JSON.stringify(store));
const me = () => store.users[store.currentUser];

// ---------- gamification config ----------
const LEVELS = [
  { xp: 0, title: "Data Novice" },
  { xp: 100, title: "Element Explorer" },
  { xp: 250, title: "Option Set Officer" },
  { xp: 500, title: "Entity Engineer" },
  { xp: 900, title: "Crosswalk Captain" },
  { xp: 1400, title: "Ontology Oracle" },
  { xp: 2100, title: "P-20W Pathfinder" },
  { xp: 3000, title: "Interoperability Legend" },
];

const CATEGORIES = {
  definitions: { label: "Definitions", icon: "📖", blurb: "Match CEDS elements and entities to their official definitions." },
  optionsets: { label: "Option Sets", icon: "🎯", blurb: "Know your controlled vocabularies — valid values and odd ones out." },
  structure: { label: "Data Model", icon: "🧱", blurb: "Which properties belong to which CEDS classes?" },
  crosswalks: { label: "Crosswalks & Facts", icon: "🌉", blurb: "CEDS trivia and mappings to SIF, CTDL, CASE, and more." },
  mixed: { label: "Mixed Round", icon: "🎲", blurb: "A little bit of everything. Highest XP potential." },
};

const BADGES = [
  { id: "first-quiz", icon: "🐣", name: "First Steps", desc: "Complete your first quiz round.", test: (u) => u.rounds >= 1 },
  { id: "perfect", icon: "💯", name: "Perfect Round", desc: "Answer every question in a round correctly.", test: (u) => u.perfectRounds >= 1 },
  { id: "combo5", icon: "🔥", name: "On Fire", desc: "Hit a 5-answer combo.", test: (u) => u.bestCombo >= 5 },
  { id: "xp250", icon: "⭐", name: "Rising Star", desc: "Earn 250 total XP.", test: (u) => u.xp >= 250 },
  { id: "xp1000", icon: "🌟", name: "Data Star", desc: "Earn 1,000 total XP.", test: (u) => u.xp >= 1000 },
  { id: "streak3", icon: "📅", name: "Habit Forming", desc: "Play 3 days in a row.", test: (u) => u.daily.streak >= 3 },
  { id: "streak7", icon: "🗓️", name: "Week of Wisdom", desc: "Play 7 days in a row.", test: (u) => u.daily.streak >= 7 },
  { id: "rounds10", icon: "🏃", name: "Marathoner", desc: "Complete 10 quiz rounds.", test: (u) => u.rounds >= 10 },
  { id: "q100", icon: "💪", name: "Century Club", desc: "Answer 100 questions.", test: (u) => totalAnswered(u) >= 100 },
  {
    id: "specialist", icon: "🎓", name: "Category Specialist",
    desc: "Reach 80% accuracy in any category (10+ answers).",
    test: (u) => Object.values(u.catStats).some((s) => s.total >= 10 && s.correct / s.total >= 0.8),
  },
  {
    id: "polymath", icon: "🧠", name: "Standards Polymath",
    desc: "Answer questions in all four categories.",
    test: (u) => ["definitions", "optionsets", "structure", "crosswalks"].every((c) => (u.catStats[c] || { total: 0 }).total > 0),
  },
  { id: "speedster", icon: "⚡", name: "Speedster", desc: "Finish a round with 8+ seconds average time left.", test: (u) => u.fastRounds >= 1 },
];

function totalAnswered(u) {
  return Object.values(u.catStats).reduce((s, c) => s + c.total, 0);
}
function levelFor(xp) {
  let idx = 0;
  LEVELS.forEach((l, i) => { if (xp >= l.xp) idx = i; });
  return { idx, ...LEVELS[idx], next: LEVELS[idx + 1] || null };
}

// ---------- question generation ----------
function distinctOptions(correct, pool, n = 3) {
  const wrong = sample([...new Set(pool.filter((x) => x !== correct))], n);
  const options = shuffle([correct, ...wrong]);
  return { options, answer: options.indexOf(correct) };
}

const GENERATORS = {
  definitions() {
    if (Math.random() < 0.5) {
      // definition -> name  (properties or classes)
      const useClass = Math.random() < 0.4;
      const poolObjs = useClass ? CLASSES : PROPERTIES;
      const item = pick(poolObjs);
      const names = poolObjs.map((p) => p.name);
      const { options, answer } = distinctOptions(item.name, names);
      return {
        category: "definitions",
        q: `Which CEDS ${useClass ? "entity" : "element"} is defined as:\n“${item.definition}”`,
        options, answer,
        explanation: `“${item.name}” — ${item.definition}`,
      };
    }
    // name -> definition
    const item = pick(PROPERTIES);
    const defs = PROPERTIES.map((p) => p.definition);
    const { options, answer } = distinctOptions(item.definition, defs);
    return {
      category: "definitions",
      q: `What is the official CEDS definition of “${item.name}”?`,
      options, answer,
      explanation: `“${item.name}” — ${item.definition}`,
    };
  },

  optionsets() {
    const set = pick(OPTION_SETS);
    // distractors must not also be valid members of the target set
    const foreignValues = OPTION_SETS.filter((s) => s !== set)
      .flatMap((s) => s.values)
      .filter((v) => !set.values.includes(v));
    if (Math.random() < 0.5) {
      // which value IS in the set
      const correct = pick(set.values);
      const { options, answer } = distinctOptions(correct, foreignValues.concat(correct));
      return {
        category: "optionsets",
        q: `Which of these is a valid value in the CEDS option set “${set.set}”?`,
        options, answer,
        explanation: `The “${set.set}” option set (used by “${set.property}”) includes: ${set.values.slice(0, 5).join(", ")}…`,
      };
    }
    // odd one out
    const intruderSet = pick(
      OPTION_SETS.filter((s) => s !== set && s.values.some((v) => !set.values.includes(v)))
    );
    const intruder = pick(intruderSet.values.filter((v) => !set.values.includes(v)));
    const options = shuffle([...sample(set.values, 3), intruder]);
    return {
      category: "optionsets",
      q: `Three of these values belong to the CEDS option set “${set.set}”. Which one does NOT?`,
      options,
      answer: options.indexOf(intruder),
      explanation: `“${intruder}” belongs to the “${intruderSet.set}” option set. ${set.definition}`,
    };
  },

  structure() {
    const entry = pick(CLASS_PROPS);
    if (Math.random() < 0.5) {
      // which property belongs to class X
      const correct = pick(entry.properties);
      const otherProps = CLASS_PROPS.filter((c) => c !== entry)
        .flatMap((c) => c.properties)
        .filter((p) => !entry.properties.includes(p));
      const { options, answer } = distinctOptions(correct, otherProps.concat(correct));
      return {
        category: "structure",
        q: `Which property belongs to the CEDS class “${entry.class}”?`,
        options, answer,
        explanation: `“${entry.class}” includes: ${entry.properties.slice(0, 5).join(", ")}.`,
      };
    }
    // which class owns property Y
    const prop = pick(entry.properties);
    const classNames = CLASS_PROPS.filter((c) => !c.properties.includes(prop)).map((c) => c.class);
    const { options, answer } = distinctOptions(entry.class, classNames.concat(entry.class));
    return {
      category: "structure",
      q: `The property “${prop}” belongs to which CEDS class?`,
      options, answer,
      explanation: `“${prop}” is a property of “${entry.class}”.`,
    };
  },

  crosswalks() {
    if (Math.random() < 0.45) {
      const f = pick(FACT_QUESTIONS);
      // reshuffle stored fact options
      const correct = f.options[f.answer];
      const options = shuffle([...f.options]);
      return { category: "crosswalks", q: f.q, options, answer: options.indexOf(correct), explanation: f.explanation };
    }
    const m = pick(MAPPINGS);
    if (Math.random() < 0.5) {
      // which standard
      const { options, answer } = distinctOptions(m.standard, ALL_STANDARDS);
      return {
        category: "crosswalks",
        q: `The CEDS property “${m.ceds}” has an authoritative crosswalk (MAPS_TO) to the field “${m.field}” in which standard?`,
        options, answer,
        explanation: `CEDS “${m.ceds}” maps to ${m.standard}'s “${m.field}”.`,
      };
    }
    // which field
    const fieldPool = MAPPINGS.map((x) => x.field);
    const { options, answer } = distinctOptions(m.field, fieldPool);
    return {
      category: "crosswalks",
      q: `In ${m.standard}, which field does the CEDS property “${m.ceds}” map to?`,
      options, answer,
      explanation: `CEDS “${m.ceds}” maps to ${m.standard}'s “${m.field}”.`,
    };
  },
};

function generateRound(category, count = 8) {
  const cats = category === "mixed"
    ? shuffle(["definitions", "optionsets", "structure", "crosswalks", "definitions", "optionsets", "structure", "crosswalks"])
    : Array(count).fill(category);
  const questions = [];
  const seen = new Set();
  let guard = 0;
  while (questions.length < count && guard < 200) {
    guard++;
    const q = GENERATORS[cats[questions.length % cats.length]]();
    if (seen.has(q.q)) continue;
    seen.add(q.q);
    questions.push(q);
  }
  return questions;
}

// ---------- screens ----------
function show(screenId) {
  $$(".screen").forEach((s) => s.classList.remove("active"));
  $(screenId).classList.add("active");
}

// ---------- login ----------
const AVATARS = ["🦉", "🦊", "🐙", "🦄", "🐝", "🐢", "🦁", "🐧", "🐸", "🦋", "🚀", "🌵"];
let chosenAvatar = AVATARS[0];

function renderLogin() {
  const grid = $("#avatarGrid");
  grid.innerHTML = AVATARS.map(
    (a) => `<button type="button" class="avatar ${a === chosenAvatar ? "sel" : ""}" data-a="${a}">${a}</button>`
  ).join("");
  grid.querySelectorAll(".avatar").forEach((b) =>
    b.addEventListener("click", () => { chosenAvatar = b.dataset.a; renderLogin(); })
  );

  const names = Object.keys(store.users);
  $("#existingUsers").innerHTML = names.length
    ? `<p class="muted small">Or jump back in:</p>` +
      names.map((n) => {
        const u = store.users[n];
        return `<button class="chip" data-user="${escapeHtml(n)}">${u.avatar} ${escapeHtml(n)} · Lv ${levelFor(u.xp).idx + 1}</button>`;
      }).join("")
    : "";
  $("#existingUsers").querySelectorAll(".chip").forEach((b) =>
    b.addEventListener("click", () => login(b.dataset.user))
  );
}

function login(name, avatar) {
  name = name.trim();
  if (!name) return;
  if (!store.users[name]) {
    store.users[name] = {
      name, avatar: avatar || chosenAvatar,
      xp: 0, rounds: 0, perfectRounds: 0, fastRounds: 0, bestCombo: 0,
      badges: [], catStats: {}, history: [],
      daily: { lastDate: null, streak: 0 },
    };
  }
  store.currentUser = name;
  touchDailyStreak();
  saveStore();
  renderDashboard();
  show("#dashboard");
}

function touchDailyStreak() {
  const u = me();
  const today = todayStr();
  if (u.daily.lastDate === today) return;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  u.daily.streak = u.daily.lastDate === yesterday ? u.daily.streak + 1 : 1;
  u.daily.lastDate = today;
}

// ---------- dashboard ----------
function renderDashboard() {
  const u = me();
  const lvl = levelFor(u.xp);
  $("#dashAvatar").textContent = u.avatar;
  $("#dashName").textContent = u.name;
  $("#dashLevel").textContent = `Level ${lvl.idx + 1} · ${lvl.title}`;

  const span = lvl.next ? lvl.next.xp - lvl.xp : 1;
  const into = lvl.next ? u.xp - lvl.xp : 1;
  $("#xpFill").style.width = `${Math.min(100, (into / span) * 100)}%`;
  $("#xpLabel").textContent = lvl.next ? `${u.xp} XP · ${lvl.next.xp - u.xp} to “${lvl.next.title}”` : `${u.xp} XP · max level!`;

  const answered = totalAnswered(u);
  const correct = Object.values(u.catStats).reduce((s, c) => s + c.correct, 0);
  $("#statXp").textContent = u.xp;
  $("#statStreak").textContent = `${u.daily.streak}🔥`;
  $("#statCombo").textContent = u.bestCombo;
  $("#statAccuracy").textContent = answered ? `${Math.round((correct / answered) * 100)}%` : "—";

  // category mastery
  $("#mastery").innerHTML = ["definitions", "optionsets", "structure", "crosswalks"].map((c) => {
    const s = u.catStats[c] || { correct: 0, total: 0 };
    const pct = s.total ? Math.round((s.correct / s.total) * 100) : 0;
    return `
      <div class="mastery-row">
        <span class="mastery-name">${CATEGORIES[c].icon} ${CATEGORIES[c].label}</span>
        <div class="bar"><div class="bar-fill" style="width:${pct}%"></div></div>
        <span class="mastery-pct">${s.total ? pct + "%" : "—"}</span>
      </div>`;
  }).join("");

  // play cards
  $("#playCards").innerHTML = Object.entries(CATEGORIES).map(
    ([key, c]) => `
      <button class="play-card" data-cat="${key}">
        <span class="play-icon">${c.icon}</span>
        <span class="play-label">${c.label}</span>
        <span class="play-blurb">${c.blurb}</span>
      </button>`
  ).join("");
  $("#playCards").querySelectorAll(".play-card").forEach((b) =>
    b.addEventListener("click", () => startQuiz(b.dataset.cat))
  );

  // badges
  $("#badges").innerHTML = BADGES.map((b) => {
    const got = u.badges.includes(b.id);
    return `<div class="badge ${got ? "earned" : "locked"}" title="${escapeHtml(b.desc)}">
      <span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span></div>`;
  }).join("");

  // leaderboard
  const ranked = Object.values(store.users).sort((a, b) => b.xp - a.xp).slice(0, 8);
  $("#leaderboard").innerHTML = ranked.map((p, i) => `
    <li class="${p.name === u.name ? "you" : ""}">
      <span class="rank">${["🥇", "🥈", "🥉"][i] || i + 1}</span>
      <span>${p.avatar} ${escapeHtml(p.name)}</span>
      <span class="lb-xp">${p.xp} XP</span>
    </li>`).join("");

  // recent activity
  $("#recent").innerHTML = u.history.slice(-5).reverse().map((h) =>
    `<li>${CATEGORIES[h.category].icon} ${CATEGORIES[h.category].label} — ${h.correct}/${h.total} · +${h.xp} XP</li>`
  ).join("") || `<li class="muted">No rounds yet. Pick a category above!</li>`;
}

// ---------- quiz ----------
const QUESTION_TIME = 20;
let quiz = null;

function startQuiz(category) {
  quiz = {
    category,
    questions: generateRound(category, 8),
    index: 0, correct: 0, combo: 0, bestCombo: 0,
    xp: 0, timeLeftSum: 0, timer: null, timeLeft: QUESTION_TIME,
    answered: false,
  };
  show("#quizScreen");
  renderQuestion();
}

function renderQuestion() {
  const q = quiz.questions[quiz.index];
  quiz.answered = false;
  quiz.timeLeft = QUESTION_TIME;

  $("#quizCategory").textContent = `${CATEGORIES[quiz.category].icon} ${CATEGORIES[quiz.category].label}`;
  $("#quizProgress").textContent = `Question ${quiz.index + 1} / ${quiz.questions.length}`;
  $("#quizCombo").textContent = quiz.combo >= 2 ? `🔥 x${quiz.combo}` : "";
  $("#progressFill").style.width = `${(quiz.index / quiz.questions.length) * 100}%`;
  $("#questionText").textContent = q.q;
  $("#feedback").className = "feedback hidden";
  $("#nextBtn").classList.add("hidden");

  $("#options").innerHTML = q.options.map(
    (o, i) => `<button class="option" data-i="${i}">${escapeHtml(o)}</button>`
  ).join("");
  $("#options").querySelectorAll(".option").forEach((b) =>
    b.addEventListener("click", () => answer(parseInt(b.dataset.i, 10)))
  );

  clearInterval(quiz.timer);
  updateTimerUi();
  quiz.timer = setInterval(() => {
    quiz.timeLeft--;
    updateTimerUi();
    if (quiz.timeLeft <= 0) answer(-1); // time out
  }, 1000);
}

function updateTimerUi() {
  $("#timerText").textContent = `${quiz.timeLeft}s`;
  const pct = (quiz.timeLeft / QUESTION_TIME) * 100;
  $("#timerFill").style.width = `${pct}%`;
  $("#timerFill").classList.toggle("danger", quiz.timeLeft <= 5);
}

function answer(choice) {
  if (quiz.answered) return;
  quiz.answered = true;
  clearInterval(quiz.timer);

  const q = quiz.questions[quiz.index];
  const right = choice === q.answer;
  const u = me();

  $("#options").querySelectorAll(".option").forEach((b, i) => {
    b.disabled = true;
    if (i === q.answer) b.classList.add("correct");
    if (i === choice && !right) b.classList.add("wrong");
  });

  let gained = 0;
  if (right) {
    quiz.correct++;
    quiz.combo++;
    quiz.bestCombo = Math.max(quiz.bestCombo, quiz.combo);
    quiz.timeLeftSum += quiz.timeLeft;
    const timeBonus = Math.floor(quiz.timeLeft / 4);
    const comboBonus = Math.min(quiz.combo - 1, 5) * 2;
    gained = 10 + timeBonus + comboBonus;
    quiz.xp += gained;
  } else {
    quiz.combo = 0;
  }

  // record per-category stats
  const cs = (u.catStats[q.category] ||= { correct: 0, total: 0 });
  cs.total++;
  if (right) cs.correct++;

  const fb = $("#feedback");
  fb.className = `feedback ${right ? "good" : "bad"}`;
  fb.innerHTML = right
    ? `<strong>✅ Correct! +${gained} XP</strong>${quiz.combo >= 2 ? ` <span class="combo-tag">🔥 combo x${quiz.combo}</span>` : ""}<p>${escapeHtml(q.explanation)}</p>`
    : `<strong>${choice === -1 ? "⏰ Time's up!" : "❌ Not quite."}</strong><p>${escapeHtml(q.explanation)}</p>`;

  $("#nextBtn").classList.remove("hidden");
  $("#nextBtn").textContent = quiz.index + 1 < quiz.questions.length ? "Next →" : "See results 🏁";
  saveStore();
}

function nextQuestion() {
  if (quiz.index + 1 < quiz.questions.length) {
    quiz.index++;
    renderQuestion();
  } else {
    finishRound();
  }
}

function finishRound() {
  const u = me();
  const total = quiz.questions.length;
  const perfect = quiz.correct === total;
  const avgTimeLeft = quiz.correct ? quiz.timeLeftSum / quiz.correct : 0;
  if (perfect) { quiz.xp += 20; u.perfectRounds++; }
  if (avgTimeLeft >= 8 && quiz.correct >= total / 2) u.fastRounds++;

  u.xp += quiz.xp;
  u.rounds++;
  u.bestCombo = Math.max(u.bestCombo, quiz.bestCombo);
  u.history.push({ category: quiz.category, correct: quiz.correct, total, xp: quiz.xp, date: todayStr() });
  touchDailyStreak();

  const newBadges = BADGES.filter((b) => !u.badges.includes(b.id) && b.test(u));
  newBadges.forEach((b) => u.badges.push(b.id));
  saveStore();

  const lvl = levelFor(u.xp);
  $("#resultEmoji").textContent = perfect ? "🏆" : quiz.correct >= total * 0.6 ? "🎉" : "📚";
  $("#resultHeadline").textContent = perfect
    ? "Perfect round!"
    : quiz.correct >= total * 0.6 ? "Nice work!" : "Keep studying!";
  $("#resultScore").textContent = `${quiz.correct} / ${total} correct`;
  $("#resultXp").textContent = `+${quiz.xp} XP${perfect ? " (includes +20 perfect bonus)" : ""}`;
  $("#resultLevel").textContent = `Level ${lvl.idx + 1} · ${lvl.title}`;
  $("#resultBadges").innerHTML = newBadges.length
    ? `<h3>New badges unlocked!</h3>` + newBadges.map((b) =>
        `<div class="badge earned pop"><span class="badge-icon">${b.icon}</span><span class="badge-name">${b.name}</span></div>`
      ).join("")
    : "";
  show("#resultsScreen");
}

// ---------- wire up ----------
document.addEventListener("DOMContentLoaded", () => {
  renderLogin();

  $("#loginForm").addEventListener("submit", (e) => {
    e.preventDefault();
    login($("#nameInput").value);
  });
  $("#nextBtn").addEventListener("click", nextQuestion);
  $("#quitQuiz").addEventListener("click", () => {
    clearInterval(quiz?.timer);
    renderDashboard();
    show("#dashboard");
  });
  $("#playAgain").addEventListener("click", () => startQuiz(quiz.category));
  $("#backToDash").addEventListener("click", () => { renderDashboard(); show("#dashboard"); });
  $("#logoutBtn").addEventListener("click", () => {
    store.currentUser = null;
    saveStore();
    renderLogin();
    show("#loginScreen");
  });

  if (store.currentUser && store.users[store.currentUser]) {
    touchDailyStreak();
    saveStore();
    renderDashboard();
    show("#dashboard");
  } else {
    show("#loginScreen");
  }
});
