# 🎓 CEDS Quest

A gamified quiz app for learning the **Common Education Data Standards (CEDS)**, with a
simple local login and a progress dashboard.

All quiz content was sourced from the **EDUcore Education Standards Knowledge Graph**
(via the educore-standards MCP server), querying the CEDS Ontology **v14.0.0.0**:
option sets and their values, element definitions, class/property structure, and
authoritative `MAPS_TO` crosswalks to SIF, CTDL, CASE, CLR, Edu-API, and SOC.
Names and definitions are kept verbatim from the graph.

## Run it

No build step — it's a static site:

```bash
python3 -m http.server 4173
# then open http://localhost:4173
```

(or open `index.html` directly in a browser).

## Features

- **Simple login** — pick a name + avatar; profiles persist in `localStorage`.
  Multiple players on the same machine feed a shared leaderboard.
- **Four question categories** (plus a mixed round), generated fresh each play from
  the embedded CEDS dataset:
  - 📖 **Definitions** — match CEDS elements/entities to their official definitions
  - 🎯 **Option Sets** — valid-value and odd-one-out questions over controlled vocabularies
  - 🧱 **Data Model** — which properties belong to which CEDS classes
  - 🌉 **Crosswalks & Facts** — CEDS trivia and cross-standard mappings
- **Gamification**
  - XP with time bonuses and combo multipliers (🔥)
  - 8 levels, from *Data Novice* to *Interoperability Legend*
  - 12 unlockable badges (perfect rounds, daily streaks, category mastery, …)
  - 20-second question timer, per-category mastery bars, daily streak tracking
  - Local leaderboard and recent-round history

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell: login, dashboard, quiz, and results screens |
| `data.js` | CEDS content pulled from the EDUcore knowledge graph |
| `app.js` | Quiz engine, question generators, gamification, persistence |
| `styles.css` | Dark, game-style theme |
