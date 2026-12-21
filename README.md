# Design system audit

This repository checks a coded design system against 39 audit points, each one about what a coding assistant needs to build well with the system. It runs inside Claude Code and hands back what it found, point by point, in words someone outside engineering can read.

## Running it

Start Claude Code in this folder with the design system's repository added, so the audit can read it without asking at every file:

```bash
claude --add-dir /path/to/your/design-system-repository
```

Then type `/ds-audit`. It asks for the repository and the design system's folder inside it, describes the system, and checks it.

This is the trial version: only points 4, 10, 19, 23 and 29 are written so far. The full guide comes with the finished audit.
