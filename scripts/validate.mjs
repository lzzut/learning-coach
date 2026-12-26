import { readFile, access, readdir } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const failures = []

function check(label, condition, detail = "") {
  if (condition) {
    console.log(`ok   ${label}`)
  } else {
    console.error(`FAIL ${label}${detail ? ` — ${detail}` : ""}`)
    failures.push(label)
  }
}

async function exists(relPath) {
  try {
    await access(path.join(root, relPath))
    return true
  } catch {
    return false
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const out = []
  for (const e of entries) {
    const full = path.join(dir, e.name)
    if (e.isDirectory()) {
      if (![".git", "node_modules", "learning", "dist"].includes(e.name)) out.push(...(await walk(full)))
    } else if (e.isFile() && !/\.(tgz|zip|png)$/i.test(e.name)) out.push(full)
  }
  return out
}

// 1. Package manifest & DSH bundle fields
const pkg = JSON.parse(await readFile(path.join(root, "package.json"), "utf8"))
check("package.json has name & semver version", Boolean(pkg.name) && /^\d+\.\d+\.\d+/.test(pkg.version))
check("package.json declares dsh.bundle.patch", pkg?.dsh?.bundle?.patch === "./cordis.patch.yml")
check("package.json includes dsh-plugin keyword", Array.isArray(pkg.keywords) && pkg.keywords.includes("dsh-plugin"))
check("package.json lists skills in files", Array.isArray(pkg.files) && pkg.files.includes("skills"))

// 2. Required bundle assets
for (const rel of ["cordis.patch.yml", "icon.svg", "icon.png", "locale/zh.json", "locale/en.json", "README.md", "README.en.md", "LICENSE", "CHANGELOG.md"]) {
  check(`exists ${rel}`, await exists(rel))
}

// 3. Cordis patch references package name & skill dir
const patch = await readFile(path.join(root, "cordis.patch.yml"), "utf8")
check("cordis.patch.yml uses @deepseek-ai/dsh-skill-filesystem", patch.includes("@deepseek-ai/dsh-skill-filesystem"))
check("cordis.patch.yml resolves own package.json", patch.includes(`'${pkg.name}/package.json'`) || patch.includes(`"${pkg.name}/package.json"`))

// 4. Locales & icon
for (const loc of ["locale/zh.json", "locale/en.json"]) {
  const data = JSON.parse(await readFile(path.join(root, loc), "utf8"))
  check(`${loc} has meta.title & meta.description`, Boolean(data?.meta?.title && data?.meta?.description))
}
const svg = await readFile(path.join(root, "icon.svg"), "utf8")
check("icon.svg looks like valid SVG", svg.includes("<svg") && svg.includes("</svg>"))

// 5. Skill frontmatter & feedback tone modes
const skillPath = path.join(root, "skills/learning-coach/SKILL.md")
const skillText = await readFile(skillPath, "utf8")
const fmMatch = skillText.match(/^---\r?\n([\s\S]*?)\r?\n---/)
check("SKILL.md has YAML frontmatter", Boolean(fmMatch))
if (fmMatch) {
  check("frontmatter name is learning-coach", /^name:\s*learning-coach\s*$/m.test(fmMatch[1]))
  check("frontmatter has description", /^description:/m.test(fmMatch[1]))
}
check("SKILL.md includes all 3 tone modes (calm/energetic/custom)", skillText.includes("冷静证据型") && skillText.includes("热血鼓励型") && skillText.includes("自定义语气"))

const fbText = await readFile(path.join(root, "skills/learning-coach/references/feedback-and-interaction.md"), "utf8")
check("feedback guide documents calm/energetic/custom", fbText.includes("`calm`") && fbText.includes("`energetic`") && fbText.includes("`custom`"))

const purposePath = path.join(root, "skills/learning-coach/references/purpose-and-scope.md")
check("exists references/purpose-and-scope.md", await exists("skills/learning-coach/references/purpose-and-scope.md"))
check("exists references/examples.md", await exists("skills/learning-coach/references/examples.md"))
const purposeText = await readFile(purposePath, "utf8")
check("purpose guide covers all 5 categories", ["`pass`", "`tool`", "`career`", "`explore`", "`craft`"].every(k => purposeText.includes(k)))
check("purpose guide covers dual boundaries", purposeText.includes("本次必须学会") && purposeText.includes("本次明确不学"))
check("SKILL.md enforces purpose gate and dual boundaries", skillText.includes("过量学习") && skillText.includes("学不到位") && skillText.includes("本次明确不学"))

// 6. Verify relative Markdown links across skills/ & READMEs
const skillRoot = path.dirname(skillPath)
const mdFiles = (await walk(skillRoot)).filter(file => file.endsWith(".md"))
const linked = new Set()
mdFiles.push(path.join(root, "README.md"), path.join(root, "README.en.md"))
let brokenLinks = 0
for (const file of mdFiles) {
  const text = await readFile(file, "utf8")
  for (const match of text.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
    const href = match[1]
    if (/^https?:\/\//.test(href)) continue
    const target = path.resolve(path.dirname(file), href)
    const base = file.startsWith(skillRoot + path.sep) ? skillRoot : root
    const local = path.relative(base, target)
    try {
      if (local.startsWith(".." + path.sep) || local === ".." || path.isAbsolute(local)) throw new Error()
      await access(target)
      if (file === skillPath) linked.add(target)
    } catch {
      brokenLinks++
      check(`link in ${path.relative(root, file)} -> ${href}`, false, "missing or outside bundle")
    }
  }
}
for (const file of mdFiles.filter(file => file.startsWith(skillRoot + path.sep) && file !== skillPath)) {
  check(`standalone skill links to ${path.relative(skillRoot, file)}`, linked.has(file))
}
if (brokenLinks === 0) check("all relative markdown links valid", true)

// 7. Quick scan for accidental private/personal leakage
const forbidden = [
  { label: "no API key / secret literals", re: /\bsk-[\w-]{16,}|\bAIza[\w-]{20,}|\bgh[pousr]_[\w]{20,}|-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { label: "no local absolute user paths", re: /\b[A-Z]:[\\/]|\/(Users|home)\/[^\s/]+\//i },
]
const allFiles = (await walk(root)).filter(file => file !== fileURLToPath(import.meta.url))
for (const rule of forbidden) {
  let hit = null
  for (const f of allFiles) {
    const content = await readFile(f, "utf8")
    if (rule.re.test(content)) {
      hit = path.relative(root, f)
      break
    }
  }
  check(rule.label, !hit, hit ? `matched in ${hit}` : "")
}

if (failures.length > 0) {
  console.error(`\n${failures.length} check(s) failed.`)
  process.exit(1)
}
console.log(`\nAll checks passed (${allFiles.length} repository files checked).`)
