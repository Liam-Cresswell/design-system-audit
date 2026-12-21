export const meta = {
  name: 'ds-audit-run',
  description: 'Check a design system against the audit points: three agents check each point on their own, and a fourth combines their answers and writes it to the run folder',
  whenToUse: 'Started by the /ds-audit command with the run folder, the repository, the design system folder, this repository and the points to check. Not for running on its own.',
  phases: [
    { title: 'Infrastructure', detail: 'points 1 to 5' },
    { title: 'Documentation', detail: 'points 6 to 14' },
    { title: 'Foundations', detail: 'points 15 to 19' },
    { title: 'Components', detail: 'points 20 to 28' },
    { title: 'Accessibility', detail: 'points 29 to 34' },
    { title: 'Assets', detail: 'points 35 to 37' },
    { title: 'Code quality', detail: 'points 38 and 39' },
  ],
}

const AREAS = ['Infrastructure', 'Documentation', 'Foundations', 'Components', 'Accessibility', 'Assets', 'Code quality']

// Every point: its number, title, file in audit/points/, area, kind of answer, and whether it reads the web.
const POINTS = [
  [1, 'One home', '01-one-home.md', 'Infrastructure', 'list'],
  [2, 'Each kind of thing has its own place', '02-each-kind-of-thing-has-its-own-place.md', 'Infrastructure', 'breakdown'],
  [3, 'One package', '03-one-package.md', 'Infrastructure', 'facts'],
  [4, 'One install record', '04-one-install-record.md', 'Infrastructure', 'facts'],
  [5, 'One way to do each thing', '05-one-way-to-do-each-thing.md', 'Infrastructure', 'breakdown'],
  [6, 'Every component opens with its doc comment', '06-every-component-opens-with-its-doc-comment.md', 'Documentation', 'list'],
  [7, 'Comments in the code give reasons only', '07-comments-in-the-code-give-reasons-only.md', 'Documentation', 'list'],
  [8, 'A map of the design system is generated from the code', '08-a-map-of-the-design-system-is-generated-from-the-code.md', 'Documentation', 'facts'],
  [9, 'The structure is written down and checked', '09-the-structure-is-written-down-and-checked.md', 'Documentation', 'checklist'],
  [10, 'The token source is written down and checked', '10-the-token-source-is-written-down-and-checked.md', 'Documentation', 'checklist'],
  [11, 'The way to build a component is written down and checked', '11-the-way-to-build-a-component-is-written-down-and-checked.md', 'Documentation', 'checklist'],
  [12, 'Accessibility is written down and checked', '12-accessibility-is-written-down-and-checked.md', 'Documentation', 'checklist'],
  [13, 'The assets are written down and checked', '13-the-assets-are-written-down-and-checked.md', 'Documentation', 'checklist'],
  [14, 'Code quality is written down and checked', '14-code-quality-is-written-down-and-checked.md', 'Documentation', 'checklist'],
  [15, 'One source for tokens', '15-one-source-for-tokens.md', 'Foundations', 'list'],
  [16, 'Base values, and the tokens components use', '16-base-values-and-the-tokens-components-use.md', 'Foundations', 'list'],
  [17, 'Each kind of token is one set, named for its jobs', '17-each-kind-of-token-is-one-set-named-for-its-jobs.md', 'Foundations', 'breakdown'],
  [18, 'Every colour token says when to use it', '18-every-colour-token-says-when-to-use-it.md', 'Foundations', 'list'],
  [19, 'One way to write each state', '19-one-way-to-write-each-state.md', 'Foundations', 'breakdown'],
  [20, 'Components are grouped by the job they do', '20-components-are-grouped-by-the-job-they-do.md', 'Components', 'list'],
  [21, 'Every component says its level', '21-every-component-says-its-level.md', 'Components', 'list'],
  [22, 'Components that do the same job are built on one base', '22-components-that-do-the-same-job-are-built-on-one-base.md', 'Components', 'breakdown'],
  [23, "Components use the system's tokens, never typed-in values", '23-components-use-the-systems-tokens-never-typed-in-values.md', 'Components', 'list'],
  [24, "Components never copy another component's styles", '24-components-never-copy-another-components-styles.md', 'Components', 'list'],
  [25, 'Nothing restyles a component from outside', '25-nothing-restyles-a-component-from-outside.md', 'Components', 'list'],
  [26, 'Props are typed exactly', '26-props-are-typed-exactly.md', 'Components', 'list'],
  [27, 'One name for each job', '27-one-name-for-each-job.md', 'Components', 'breakdown'],
  [28, 'Each choice is one prop', '28-each-choice-is-one-prop.md', 'Components', 'list'],
  [29, 'Controls take their behaviour from a library', '29-controls-take-their-behaviour-from-a-library.md', 'Accessibility', 'breakdown', true],
  [30, 'Everything works from the keyboard', '30-everything-works-from-the-keyboard.md', 'Accessibility', 'list'],
  [31, 'Every control, picture and mark has a name', '31-every-control-picture-and-mark-has-a-name.md', 'Accessibility', 'list'],
  [32, 'A switched-off control says why', '32-a-switched-off-control-says-why.md', 'Accessibility', 'list'],
  [33, 'Truncated text can be read in full', '33-truncated-text-can-be-read-in-full.md', 'Accessibility', 'list'],
  [34, 'Page layouts say what each page is', '34-page-layouts-say-what-each-page-is.md', 'Accessibility', 'list'],
  [35, 'Icons and assets sit in one assets folder', '35-icons-and-assets-sit-in-one-assets-folder.md', 'Assets', 'list'],
  [36, 'One index names every asset', '36-one-index-names-every-asset.md', 'Assets', 'list'],
  [37, 'Each kind of asset is placed through its own component', '37-each-kind-of-asset-is-placed-through-its-own-component.md', 'Assets', 'list'],
  [38, 'Each thing is written once', '38-each-thing-is-written-once.md', 'Code quality', 'list'],
  [39, 'The tools do their own jobs', '39-the-tools-do-their-own-jobs.md', 'Code quality', 'list'],
].map(([n, title, file, area, kind, web]) => ({ n, title, file, area, kind, web: web === true }))

// The shape every checking agent returns. The brief's "What you return" says what each field holds.
const STR = { type: 'string' }
const INT = { type: 'integer' }
const ANSWER = {
  type: 'object',
  required: ['point', 'result', 'kind', 'found', 'counted', 'items', 'recommendation'],
  properties: {
    point: INT,
    result: { enum: ['Met', 'Needs attention', 'Not in place', "Doesn't apply", "Couldn't check"] },
    kind: { enum: ['list', 'breakdown', 'facts', 'checklist'] },
    found: STR,
    counted: { type: 'object', required: ['what', 'checked', 'meeting'], properties: { what: STR, checked: INT, meeting: INT } },
    breakdown: { type: 'array', items: { type: 'object', required: ['group', 'found', 'meets'], properties: { group: STR, found: STR, meets: { type: 'boolean' } } } },
    facts: { type: 'array', items: { type: 'object', required: ['fact'], properties: { fact: STR, where: STR } } },
    checklist: { type: 'array', items: { type: 'object', required: ['what', 'there'], properties: { what: STR, check: { type: 'boolean' }, there: { type: 'boolean' }, canFail: { type: 'boolean' }, runsOnItsOwn: { type: 'boolean' }, where: STR } } },
    items: { type: 'array', items: { type: 'object', required: ['name', 'note'], properties: { name: STR, note: STR, count: INT, where: { type: 'array', items: STR, maxItems: 10 } } } },
    shows: { type: 'array', items: STR, maxItems: 5 },
    looked: { type: 'array', items: STR },
    unread: { type: 'array', items: STR },
    recommendation: STR,
    model: STR,
  },
}
// The combining agent's shape: the same, plus what the checking agents disagreed on.
const COMBINED = {
  ...ANSWER,
  required: [...ANSWER.required, 'disagreed'],
  properties: { ...ANSWER.properties, disagreed: STR },
}

const a = args || {}
for (const key of ['runDir', 'repo', 'dsFolder', 'auditDir', 'points']) {
  if (a[key] === undefined || a[key] === null || a[key] === '') {
    throw new Error(`ds-audit-run needs args: runDir, repo, dsFolder, auditDir and points. "${key}" is missing.`)
  }
}
if (!Array.isArray(a.points) || a.points.length === 0) {
  throw new Error('ds-audit-run needs "points" as a list of point numbers, such as [4, 10, 19].')
}
const unknown = a.points.filter(n => !POINTS.some(p => p.n === n))
if (unknown.length) {
  throw new Error(`ds-audit-run has no point numbered ${unknown.join(', ')}. Points run from 1 to 39.`)
}

const brief = `${a.auditDir}/audit/brief.md`
const profile = `${a.runDir}/profile.md`
const pad = n => String(n).padStart(2, '0')

const checkerPrompt = (p, i) => `You are checking agent ${i} of 3 for audit point ${p.n}, "${p.title}". The other two check the same point on their own, and you won't see their answers.

Read these in full before you start:
- the brief: ${brief}
- the point: ${a.auditDir}/audit/points/${p.file}
- the system profile: ${profile}

The design system's repository is ${a.repo}, and the design system's folder is ${a.dsFolder}. These are where to start, not where to stop.${p.web ? ' This point asks you to read the web: do so only as the point says.' : ''}

Check the point as the brief and the point say. Return your answer in the given shape, with point ${p.n} and kind "${p.kind}". Leave recommendation empty when the result is Met or Doesn't apply. Put the model you are running on in model.`

const combinerPrompt = (p, answers) => `You combine the checking agents' answers to audit point ${p.n}, "${p.title}". ${answers.length} of 3 checking agents returned an answer.

Read the brief at ${brief}, above all its section "Combining three answers", and the point at ${a.auditDir}/audit/points/${p.file}. Where the answers differ, read the evidence in the repository at ${a.repo} yourself before you decide.

The answers:
${JSON.stringify(answers, null, 2)}

Write the combined answer as JSON to ${a.runDir}/answers/${pad(p.n)}.json, and write no other file. Then return the same answer in the given shape, with point ${p.n} and kind "${p.kind}". Put the model you are running on in model.`

const chosen = POINTS.filter(p => a.points.includes(p.n))
const results = []

for (const area of AREAS) {
  const inArea = chosen.filter(p => p.area === area)
  if (!inArea.length) continue
  phase(area)
  const done = await pipeline(
    inArea,
    p => parallel([1, 2, 3].map(i => () => agent(checkerPrompt(p, i), {
      label: `${p.n} · checker ${i}`,
      phase: area,
      agentType: p.web ? 'ds-audit-web-checker' : 'ds-audit-checker',
      schema: ANSWER,
    }))),
    async (answers, p) => {
      const got = (answers || []).filter(Boolean)
      if (!got.length) {
        log(`Point ${p.n}: no checking agent returned an answer, so it shows as Couldn't check.`)
        return { point: p.n, result: "Couldn't check" }
      }
      if (got.length < 3) log(`Point ${p.n}: combining ${got.length} of 3 answers.`)
      const combined = await agent(combinerPrompt(p, got), {
        label: `${p.n} · combiner`,
        phase: area,
        agentType: 'ds-audit-combiner',
        schema: COMBINED,
      })
      if (!combined) {
        log(`Point ${p.n}: the combining agent returned nothing, so it shows as Couldn't check.`)
        return { point: p.n, result: "Couldn't check" }
      }
      log(`Point ${p.n}: ${combined.result}.`)
      return { point: p.n, result: combined.result }
    },
  )
  done.forEach((r, i) => results.push(r || { point: inArea[i].n, result: "Couldn't check" }))
}

return results
