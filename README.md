# Design system audit

Checks a coded design system against 39 audit points in seven areas, written for teams whose design system is built and kept mostly by coding assistants. It runs inside Claude Code and hands back a report anyone in the company can read: what it found, why it matters, and what to look at more closely.

## What you need

- Claude Code, a recent version, signed in with a claude.ai account on a paid plan.
- Opus allowed for your account. Every agent runs on Opus.
- Saved workflows switched on. They are on by default; an admin can switch them off.
- The design system's repository cloned on the same computer.

## Run it

1. Clone this repository, and open a terminal in it.
2. Start Claude Code with the design system's repository added, so the agents can read it without asking:

   ```bash
   claude --add-dir /path/to/your-repository
   ```

3. Type `/ds-audit`. It asks for the repository and the folder that holds the design system, writes a short profile of the system for you to check, then runs the audit.
4. Keep the session open and the computer awake until it finishes. Progress shows in `/workflows`.

A full run starts 156 agents (three check each point on their own, and a fourth combines their answers). Expect about an hour and roughly 8 to 9 million tokens. To run some points only, add them: `/ds-audit --points 4,10,19`.

## What you get

Each run has its own folder in `runs/`, kept out of git: the system profile, one answer per point, and `report.html`. Where your account allows it, the report is also published as a private page on claude.ai, which you can share from its Share menu with people in your organisation. Anyone else can be sent the HTML file.

If a run stops partway, run `/ds-audit` again in the same session, or after `claude --resume`, and it offers to pick up where it stopped.

## For your admin

- Saved workflows and claude.ai pages must be switched on for the organisation.
- Opus must be among the models the organisation allows.
- Publishing to claude.ai is unavailable under zero data retention, HIPAA or customer-managed encryption keys. The HTML report still works.

## What's inside

- `audit/brief.md`: what every checking agent is told, what it returns and how it writes it.
- `audit/points/`: the 39 points, one file each.
- `.claude/skills/ds-audit/`: the `/ds-audit` command.
- `.claude/workflows/ds-audit-run.js`: the run itself.
- `.claude/agents/`: the checking, web-checking and combining agents.
- `report/`: the report's page and the script that fills it.
