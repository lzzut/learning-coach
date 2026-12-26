# Learning Coach

[中文](./README.md) · [Downloads](https://github.com/lzzut/learning-coach/releases/latest) · [MIT](./LICENSE)

A portable Agent Skill for learning by doing. “Learn Python” might mean combining two spreadsheets on Fridays or preparing for an exam. The coach starts with the outcome, sets a boundary, then gives you one short exercise.

> **Learner**: I want to combine two weekly reports with the same headers. I can already read both files. Keep feedback to three lines.
>
> **Coach**: We'll stack the rows and check the totals, leaving classes and web frameworks out.<br>
> One file has 5 rows of data and the other has 8.<br>
> Excluding the header, how many rows should the result have?

## Choose your setup

| Host | How to use it |
| --- | --- |
| DeepSeek Harness | Download the `.tgz` from [Releases](https://github.com/lzzut/learning-coach/releases/latest) and add it in the plugin manager, or use the CLI below. |
| Codex or Antigravity | Extract [learning-coach.zip](https://github.com/lzzut/learning-coach/releases/latest/download/learning-coach.zip) under `.agents/skills/`. Check that the result is `.agents/skills/learning-coach/SKILL.md`. |
| Claude Code | Put the extracted folder under `.claude/skills/` and invoke `/learning-coach`. |
| Other Agent Skills hosts | Copy the [entire skill folder](./skills/learning-coach/) into your host's skill directory. Keep its subdirectories intact. |
| Plain chat | Paste [the standalone instructions](https://github.com/lzzut/learning-coach/releases/latest/download/learning-coach-chat.md) into a new chat and add your goal. No plugin required. |

Open a fresh session. In Codex try `$learning-coach`. The entry point includes English and Chinese triggers and asks the assistant to respond in your language. The reference manuals are in Chinese. The skill uses your existing host and model; it requires no additional account, service or API key. Host capabilities vary.

### DSH CLI

From the folder containing the package, replace `web` with the profile you use:

```bash
dsh plugin --profile web add ./learning-coach-dsh-0.1.0.tgz
```

Or install from GitHub: `dsh plugin --profile web add github:lzzut/learning-coach`. The [bundle patch](./cordis.patch.yml) registers the skill directory with the built-in DSH skill provider.

## What to try

- **Practical tool**: “Show me how to merge the reports, then let me add a third file on my own.”
- **Exam**: “I have a syllabus and two weeks. Find my weakest topic first.”
- **Career**: “Help me build a backend project whose design I can defend in an interview.”
- **Exploration**: “Give me a 15-minute trial of street photography with my phone.”
- **Creative practice**: “Help me improve dialogue by revising my own draft. Don't write the scene for me.”

Choose calm, energetic or custom feedback. Seeing an example, succeeding with hints and passing a fresh exercise independently count as different outcomes. Ask for a handoff card when you pause. Paste it into the next chat to resume. File-based progress is opt-in; a [template](./skills/learning-coach/resources/progress-template.md) is included.

## Development

Use Node.js 22.3+ for local packaging. No npm installation is required.

```bash
npm test
npm run pack:dry
npm pack
node scripts/export-chat.mjs
```

The last command prints the standalone chat prompt. Check actual model responses against the [behavior scenarios](./tests/scenarios.md) separately from the structural checks.
