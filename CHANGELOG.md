# Changelog

## 0.1.0

Initial open-source framework release.

- Universal `learning-coach` Agent Skill (`skills/learning-coach/`) compatible with DeepSeek Harness (DSH) and other `SKILL.md` hosts.
- Bilingual discovery, materials-first coaching, offline practice, and permission-aware progress tracking.
- Standalone chat export, portable skill archive and a DSH bundle.
- Needs alignment + learning blueprint confirmation before starting Step 1.
- Selectable evidence-backed positive feedback tones:
  - `calm`（冷静证据型）
  - `energetic`（热血鼓励型）
  - `custom`（用户自定义语气，含安全与诚实底线）
- 4-beat feedback loop, 7 micro-interaction formats, anti-frustration downgrade ladder, and immediate `[x]` checklist confirmation.
- Purpose & Scope Gate (`references/purpose-and-scope.md` and `references/examples.md`): classifies learners into `pass` / `tool` / `career` / `explore` / `craft`, enforces `✅ Must Learn` vs. `⛔ Out of Scope` dual boundaries to prevent both over-learning and under-learning, adds scope-check pull-back prompts, and adds mixed-purpose prioritization.
- Three domain playbooks: exams/coding tests, projects/web development, and creative/general skills (including explicit low-barrier, experience-heavy honest expectation framing for writing: concepts alone yield limited gains without frequent writing and revision, ~20% concept / ~80% hands-on output + volume tracking).
- GitHub Actions CI workflow (`.github/workflows/validate.yml`).
- Five-tier honest mastery tracking (`⬜` / `🔄` / `👀` / `🛠️` / `✅`), flexible pacing, Markdown progress board template, and chat handoff card.
- DSH bundle configuration (`package.json`, `cordis.patch.yml`, `locale/`, `icon.svg`) and zero-dependency validator (`scripts/validate.mjs`).
