# 05 · Tooling setup and model split

## A. Install (about 45 min, do it first)
1. **Lens Studio:** install the newest version from ar.snap.com/download. Snap's Claude Code CLAD page asks for **5.25+**. If you can't sign in to the developer platform, Devpost says to use **5.23.2** (ar.snap.com/download/v5-23-2). Sign in inside Lens Studio, because `build-mesh` needs the sign-in.
2. **Node.js LTS** and **Git**. The skill pack's `npx` needs Node, and so do CLAD's `build-sfx` and `build-music`. **ffmpeg** is optional but useful for `build-music` and for video editing.
3. **Claude Code in a terminal, not the desktop app** (Snap's instruction):
   - macOS: `curl -fsSL https://claude.ai/install.sh | bash`
   - Windows PowerShell: `irm https://claude.ai/install.ps1 | iex`
4. **Create the project:** Lens Studio home → **SPECS** → **Base Template** → **File › Save As** → `CookLens`.
5. **Git first:** run `git init` in the project folder, add a `.gitignore` (see 03 §7), then `git commit -m "init: SPECS base template"`.
6. **Start Claude Code from the project:** with Lens Studio open, choose **File › Show Project in Terminal**, then run `claude`. Pick "Yes, I trust this folder", then "Use this and all future MCP servers in this project" when it finds `lens-studio`.
7. **Install CLAD**, at the `>` prompt:
   ```
   /plugin marketplace add https://github.com/lens-studio-devs/ls-extensions.git
   /plugin install ls-clad@ls-extensions
   /reload-plugins
   ```
   Check: `/plugin` should show `ls-clad` under **Installed**, and `/mcp` should show `lens-studio` **connected**.
   - If Lens Studio restarts, reconnect with `/mcp` → `lens-studio` → reconnect.
   - With no `.mcp.json`, use Lens Studio **Copy MCP Config**, then run `claude mcp add --transport http lens-studio http://127.0.0.1:<port>/mcp --header "Authorization: Bearer <token>"`
8. **Skill pack.** In the project folder (in a normal terminal, not inside Claude):
   ```
   npx skills add challengepost/learn-specs --all -y
   ```
9. **Planning docs:** copy files `00`–`07` from this package into `CookLens/devpost/planning/`.
10. **Smoke test.** Ask Claude: `Use lens-studio-router to check readiness for a SPECS build and run specs-project-init.` It should confirm the camera, world tracking, packages and Preview device.
11. **Packages:** CLAD installs these on demand through `ensure-package-installed` and `update-lens-packages`, so don't add them by hand unless it fails:
    - Spectacles Interaction Kit (SIK)
    - SPECS UI Kit
    - LEAF
    - ASR module
    - World Query module

**Troubleshooting:** CLAD's "Troubleshoot MCP" page covers an agent that can't see Lens Studio, and "Troubleshoot Plugin" covers CLAD not showing up. Both are under developers.specs.com/docs/clad/troubleshooting/. For anything else, ask in Discord `#specs-general`.

**Recording tools:** OBS Studio (record the Preview panel at 1080p/60), plus DaVinci Resolve or CapCut for editing.

## B. MCPs and plugins: what you actually need
| Tool | Need? | Why |
|---|---|---|
| `lens-studio` MCP (built into Lens Studio) | **Required** | It's how CLAD edits the scene. Each LS window has its own server. |
| `ls-clad` plugin | **Required** | Provides the agents and skills (see 03 §1). |
| `challengepost/learn-specs` skill pack | **Required** | Provides `plan-lens` → `devpost/design-brief.md`. |
| GitHub CLI `gh` | Helpful | Lets you `gh repo create` and push. |
| Anything else (Figma MCP, browser MCPs, etc.) | Skip | More tools means more context noise for the agent. |

## C. Splitting work across your models
**Rule:** one writer. Only **Claude Code + CLAD** touches the Lens Studio project. Other models work on text, data and reviews in a separate chat or folder.

| Work | Model | Notes |
|---|---|---|
| `plan-lens`, Builds 1–3, polish review (Prompt 7) | **Opus 5.5** in Claude Code | Big, multi-skill jobs where reasoning quality matters. Use `/model` to pick it. |
| Small fix-it prompts, Builds 4–6 if Opus credits run low | **Sonnet 5.5** in Claude Code | Cheaper. These are well-scoped tasks. |
| Backup builder if Claude Code is down or out of credits | **Codex CLI + CLAD** (Snap has a Codex setup guide) | Never run it at the same time as Claude Code on the same project. |
| Recipe data sanity check (timings, steps), alternative recipes | GLM / DeepSeek | Paste `01` §5 and ask for a culinary review. Copy the results back by hand. |
| Video script polish, Devpost description, README copy | Your GPT model | Give it `06` and `07`. Ask for an under-150-word pitch and captions. |
| Read-only code review of the generated TS (`git diff`) | Any second model | Have it look for timer drift, null refs and event leaks. Then paste its findings into Claude as a fix-it prompt. |
| "Cairo" / "Astra" | **Unclear** | I couldn't tell which tools you meant. If "Cairo" is the **Kiro** IDE, it has no CLAD setup guide from Snap (GUESS), so use it only for reviews and docs. |

**Credit tips:**
- Run `/clear` between build prompts. Long contexts burn credits, and CLAD reloads what it needs.
- Keep each prompt to one feature with a test gate, which avoids expensive redo loops.
- Snap says a full build can take 30+ min. Don't interrupt it unless it clearly loops. If it does, interrupt and send the fix-it template.
- Watch `/cost`, or your usage page, after each build to calibrate.
