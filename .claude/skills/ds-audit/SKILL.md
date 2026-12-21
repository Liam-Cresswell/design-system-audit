---
name: ds-audit
description: Audit a coded design system against the audit points in this repository, then report what was found. Asks for the repository and the design system's folder, describes the system in a profile, and runs the ds-audit-run workflow.
argument-hint: "[repository] [folder] [--points 4,10] [--yes]"
disable-model-invocation: true
---

# Audit a design system

You run the audit: you ask the questions, write the system profile, start the checking and show what came back. You never check an audit point yourself; the ds-audit-run workflow's agents do that.

Two rules for the whole run:

- Stay in this repository's folder. Never change the working folder, with `cd` or anything else: Claude Code finds the ds-audit-run workflow from the working folder. Reach the design system's repository by full paths instead.
- Read and search the design system with Read, and with Glob and Grep where this session has them. Where it doesn't, list and search with read-only shell commands only, such as `ls`, `find`, `grep`, `rg`, `wc` and `head`. Never run anything that changes a file, installs or builds. Write and Edit only the run's own files.
- Write every run's profile afresh from the code. Never copy an earlier run's profile, even for the same commit.

The arguments given were: $ARGUMENTS

## 1. Read the arguments

- The first argument that isn't an option is the repository's path, and the second is the design system's folder inside it. Either may be missing.
- `--points` followed by point numbers separated by commas, such as `--points 4,10,19`, limits the run to those points. Without it, the run covers every point from 1 to 39.
- `--yes` means don't stop to confirm: take the answers as given.

## 2. The repository

If no repository was given, ask the person for the path to the repository their design system lives in, as a folder on this computer. If it isn't on this computer yet, tell them to clone it first.

Check you can read it by listing its top level with Glob. If Claude Code asks for permission to read it, or refuses, the folder wasn't added when Claude Code started. Tell the person to quit, start Claude Code again from this folder with `claude --add-dir <the repository's path>`, and run `/ds-audit` again. Then stop. Without this, every checking agent would stop at a permission prompt.

## 3. The design system's folder

If no folder was given, ask for the folder that holds the design system inside the repository. Make both paths absolute, and check the folder exists.

Unless `--yes` was given, say both back and ask the person to confirm before going on.

## 4. The run's folder

Name the run `<today's date as YYYY-MM-DD>-<the folder's name>-<the repository's short commit>`. Read the short commit from the repository's `.git/HEAD`: when it names a branch, read the commit from that branch's file under `.git/refs/heads/`, or from `.git/packed-refs`, and take its first seven characters. If the repository has no `.git`, use `no-commit`.

The run's folder is `runs/<run name>/` in this repository. If a folder of that name already exists, add `-2`, `-3` and so on to the name, so a run never writes over another. Answers go in its `answers/` folder, and writing a file there creates the folders.

## 5. The system profile

Read the design system and write `runs/<run name>/profile.md`, with one heading for each of these, each holding what you found and the files that show it. Any of them can be more than one, or none:

- the system's name, from its package file;
- the repository and the design system's folder;
- the framework, such as React or Vue, and its version from the lockfile;
- the way of styling, such as Tailwind, Sass or CSS Modules;
- the behaviour library, such as React Aria, Radix, Reka UI or Ark UI, or none;
- the class helper, such as `cn` or `clsx`, or none;
- the package manager and its lockfile;
- where the tokens are defined;
- where the assets sit;
- every component, by name, with its file, using the brief's meaning of a component in `audit/brief.md`.

The profile is where the checking agents start, not where they stop, so write what you found and don't guess. Where you're unsure, say so.

Unless `--yes` was given, show the person the profile and ask them to correct anything wrong. Make their corrections before going on.

## 6. The run's details

Write `runs/<run name>/run.json` holding the run name, the repository, the design system's folder, its commit, the date, this repository's own commit (from its `.git/HEAD`, the same way), and the points to check.

## 7. Start the checking

Tell the person what happens next:
- Three agents check each point on their own, and a fourth combines their answers, so each point takes four agents.
- They run one area at a time, and the progress shows in `/workflows`.
- Keep this session open and the computer awake until it finishes.

Then call the Workflow tool with the name `ds-audit-run` and these args, every path absolute:

```json
{
  "runDir": "<this repository>/runs/<run name>",
  "repo": "<the repository>",
  "dsFolder": "<the design system's folder>",
  "auditDir": "<this repository>",
  "points": [4, 10, 19, 23, 29]
}
```

`points` is the list from `--points`, or every number from 1 to 39.

Add the workflow's run ID from the tool result to `run.json` as `workflowRunId`.

## 8. Show what came back

When the workflow returns, read each answer in `runs/<run name>/answers/`. For each point, in number order, show its number, title, result and the `found` sentence. A point with no answer file shows as Couldn't check.

Then build the report: run `bash report/build.sh runs/<run name>`, which writes `runs/<run name>/report.html` and prints its path. Where this session has the Artifact tool, publish that file with it, titled "Design system audit" and the system's name, and give the person the link. The page stays private to them until they share it. Where it doesn't, say where `report.html` is, to open in a browser or send on.

Say where the answers are. If any point shows as Couldn't check, offer to run just those points again, with the same args and only those numbers in `points`. If the workflow stopped before it finished, offer to resume it by calling the Workflow tool with the same name and args and `resumeFromRunId` set to the run ID in `run.json`.
