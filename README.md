# Learning Coach · 通用学习教练

[English](./README.en.md) · [下载](https://github.com/lzzut/learning-coach/releases/latest) · [MIT](./LICENSE)

同样是「学 Python」，每周合并两份表格和准备一场考试，需要练的东西很不一样。Learning Coach 先问你要做成什么，再带你动手，每轮只练一个关键点。

> **你**：我只想每周合并两份同列的销售表，会打开 Excel，不会写代码。每次反馈最多三行。
>
> **教练**：先学读表、拼行、核对总数；这次不学类和框架。目标是下周你能独立加第三份表。<br>
> 第一份有 5 行数据，第二份有 8 行，表头相同。<br>
> 合并后不算表头，应该有几行数据？

## 选一种用法

| 你用的工具 | 从哪里开始 |
| --- | --- |
| DeepSeek Harness | 从 [发布页](https://github.com/lzzut/learning-coach/releases/latest) 下载 `.tgz`，在插件管理中添加本地包；也可按下方命令安装。 |
| Codex / Antigravity | 下载 [技能压缩包](https://github.com/lzzut/learning-coach/releases/latest/download/learning-coach.zip)，解压到项目的 `.agents/skills/`。最终路径应为 `.agents/skills/learning-coach/SKILL.md`。 |
| Claude Code | 将压缩包内的 `learning-coach/` 放到 `.claude/skills/`，再在项目中调用 `/learning-coach`。 |
| 其他支持 Agent Skills 的工具 | 将完整的 [learning-coach 文件夹](./skills/learning-coach/) 放进工具的技能目录，保留子目录。 |
| 普通聊天模型 | 把 [单文件提示词](https://github.com/lzzut/learning-coach/releases/latest/download/learning-coach-chat.md) 的内容粘贴到新对话，接着说出学习目标。无需装插件。 |

安装后重新打开会话。Codex 可以输入 `$learning-coach`，也可以直接说「带我练习……」。技能使用当前宿主的模型，没有独立账号或 API 密钥要求。不同宿主的自动触发、文件、联网能力各有差异。

### DSH 命令行

在下载包所在目录执行，按需把 `web` 改为实际使用的 profile：

```bash
dsh plugin --profile web add ./learning-coach-dsh-0.1.0.tgz
```

也可以从 GitHub 安装：`dsh plugin --profile web add github:lzzut/learning-coach`。包内的 [挂载配置](./cordis.patch.yml) 只把技能目录交给 DSH 内置的技能提供器。

## 试试这几种开场

| 目的 | 你可以这样说 | 怎么算学会 |
| --- | --- | --- |
| 够用 | 带我学会合并报表，暂时不学编程体系。 | 能独立换一批输入并核对结果。 |
| 考试 | 考纲在附件里，两周后考试，先找我最薄弱的一项。 | 限时做没见过的题，按实得分。 |
| 求职 | 我想做一个自己能讲清取舍的后端项目。 | 能独立完成变更，并解释边界。 |
| 试水 | 用手机带我体验 15 分钟街拍。 | 拍一组对照，判断是否继续。 |
| 创作 | 我想练小说对白，别代写，帮我改自己的初稿。 | 多写多改，能自己指出并改好问题。 |

可以随时换成冷静、热血或自定义反馈，例如「三行以内，直接指出一个错误」。看过讲解、在提示下做对、独立完成新任务分别记录。

说「暂停，给我续学卡」，把卡片带到下一次对话即可。默认不写盘；授权保存时可以用[进度模板](./skills/learning-coach/resources/progress-template.md)。不要把个人学习记录提交到公共仓库。

## 验证与开发

从源码目录运行以下命令（建议 Node.js 22.3+，无需安装 npm 依赖）：

```bash
npm test
npm run pack:dry
npm pack
node scripts/export-chat.mjs
```

最后一条将独立提示词输出到标准输出。行为复测用例见[验收场景](./tests/scenarios.md)。静态检查不能代替模型实测。
