import { readFile } from "node:fs/promises"

const source = new URL("../skills/learning-coach/SKILL.md", import.meta.url)
const skill = await readFile(source, "utf8")
const license = await readFile(new URL("../LICENSE", import.meta.url), "utf8")
const body = skill
  .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
  .split(/^## 延伸参考/m)[0]
  .replace(/\[([^\]]+)\]\(\.\.?\/[^)]+\)/g, "$1")
  .trim()

if (!body.includes("learning-coach") && !body.includes("Learning Coach")) {
  throw new Error("No coaching instructions found")
}

console.log(`# Learning Coach · Chat

Use the instructions below for tutoring in this chat. Reply in the learner's language. No external files, browsing or persistent memory are required. If the goal is missing, ask what the learner wants to do. On pause, return a copyable progress card with the goal, scope, evidence, next exercise and tone.

本文件可独立使用。忽略对外部手册的引用。暂停时用可复制的续学卡记录目标与范围、已验证的进度、卡点、下一步和语气。

${body}

---
https://github.com/lzzut/learning-coach

${license.trim()}
`)
