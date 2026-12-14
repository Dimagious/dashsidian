# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and the versions
follow [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

For this plugin a MAJOR version means one of: a settings key removed or
renamed, a block key removed or renamed, a command id removed or renamed (it
breaks the user's hotkey), a raised `minAppVersion`, or a removed public
export.

## [Unreleased]

## [2.4.0] - 2026-12-14

### Added

- **Simplified Chinese.** Dashy's interface is now translated into Simplified Chinese, all 382 messages, and turns on by itself when Obsidian's language is Chinese; it can also be picked in the settings. Thanks to @wocwang for the translation (#103).

### Changed

- The dev kit is `obsidian-plugin-dev-kit` 0.7.0 (was 0.6.0), with the workflow pins moved by `opdk kit upgrade`. The release `main.js` is now wrapped at about 1000 characters per line (same code, about 0.1% larger), so this release's `main.js` differs from the last one in line breaks. `opdk build` now also loads `main.js` as a phone would and rejects a dynamic `import()` of a Node builtin; this plugin passes both.

## [2.3.0] - 2026-11-26

### Added

- **A "Week starts on" setting (B-231).** The week used to start where the language starts it, so a Monday habit tracker under an English interface drew Sunday first. The settings tab now has Auto (from language, the default and today's behaviour), Monday, Sunday and Saturday. The choice moves the heatmap grid and its weekday labels, `period: week` and `range: week`, `compare` against the previous week, chart week buckets, and the first day the vault profile reports. Weekly note names are not touched: `period: note`, a literal like `2026-W40`, and the `today` links still follow Obsidian's language, because Periodic Notes names the files that way. Changing it redraws open blocks. A value in `data.json` that is not 0, 1 or 6 means Auto.

### Fixed

- **The e2e helpers stay off the community scorecard.** The scanner lints every file a `tsconfig.json` covers, and `e2e/tsconfig.json` made it cover `e2e/fixtures.ts` and the other helpers (Garmy's 1.1.1 scorecard lists 22 warnings from the same setup: Obsidian runtime rules such as `window.setTimeout` and `globalThis`, which do not apply to Playwright code running in Node). Dashy's last release predates that file, so the scorecard has not shown them yet. The config is now `tsconfig.e2e.json` in the root, with the same options, and `npm run typecheck` checks `e2e/` through it; the scanner finds only files named `tsconfig.json`. Nothing in `main.js` changes.

### Changed

- **The dev kit is obsidian-plugin-dev-kit 0.5.0.** The tag in `package.json`,
  the lockfile and the two kit workflow lines name v0.5.0, moved with
  `opdk kit upgrade v0.5.0`. Its `opdk scan` runs `eslint-plugin-obsidianmd`
  0.6.0, which adds `no-await-chainable` and `check-callback-uses-checking`;
  the scan reports nothing new here. The kit's rules for Claude Code are linked
  into `.claude/rules/opdk`. Nothing in `main.js` changes.
- **The dev kit is obsidian-plugin-dev-kit 0.3.1.** The tag in `package.json`,
  the lockfile and the two kit workflow lines name v0.3.1, moved with
  `opdk kit upgrade v0.3.1`. Its `opdk scan` now also lints `e2e/` files that
  a `tsconfig.json` covers. Dashy keeps its e2e type-checking in the root
  `tsconfig.e2e.json` (there is no `e2e/tsconfig.json`), so the scan reports
  nothing new here.
- **The dev kit is obsidian-plugin-dev-kit 0.3.0, and `opdk scan` reports what the community scanner reports.**
  Dashy now builds with TypeScript 6 (`typescript@^6.0.3`), which the scan
  needs because the scanner type-checks with it; the code compiled without
  changes. The lint config is `eslint.config.mjs` (was `.js`): the scanner
  installs the kit without building it, so the `.js` file that imports the kit
  had two `no-unsafe-*` warnings on the scorecard, and it ignores `.mjs` files.
  `npm run lint` lints the same files as before. `opdk scan` reports 0 findings
  (it reported those 2).
- **The dev kit is [obsidian-plugin-dev-kit](https://github.com/Dimagious/obsidian-plugin-dev-kit) 0.2.0** (was 0.1.0),
  moved with its new `opdk kit upgrade` command: the tag in `package.json`, the
  lockfile and the two kit workflow lines name commit `32a1860`, and
  `opdk release check` now fails when they disagree. Its lint preset reports a
  bare `window.<member>`; Dashy has none. Typecheck, lint, unit tests, build,
  `opdk scan`, `opdk release check`, `build:skill --check`,
  `build:reference --check`, `readme:check`, `site:check` and the e2e pass on
  it.
- **The e2e suite launches Obsidian less often and measures the heatmap one way.**
  The 16 read-only tests of `e2e/blocks.spec.ts` are three tests with the old
  names as `test.step`s (blocks render, broken config is reported, stylesheet
  is applied), so a run starts Obsidian 3 times for that file instead of 16.
  Every assertion is kept and a failure still names its step; a failing step
  stops the steps after it in its group. The "painted heatmap cells" count,
  written six times in `blocks`, `checkboxes` and `dated-names`, is one
  `paintedCells`/`expectPainted` pair in `e2e/fixtures.ts` that always polls:
  one read in `checkboxes.spec.ts` took the count once, right after a stat
  changed, and relied on the heatmap redrawing in the same pass.
- **`npm run firstrun` no longer writes into the tracked `docs/screens/firstrun/`.**
  Its measurement shots go to `test-results/firstrun/` (gitignored), so a run
  does not dirty the working tree with screenshots at the display's density.
  The committed pictures stay as they are (the site publishes `1-picker.png`);
  retaking them is a separate item.
- **Build, scanner, e2e, films and release come from [obsidian-plugin-dev-kit](https://github.com/Dimagious/obsidian-plugin-dev-kit) 0.1.0.**
  The `opdk` command is installed from the kit's `v0.1.0` tag, and Dashy's own
  settings are in `opdk.config.mjs`. The scripts and the harness it replaces
  are deleted: `build-css.cjs`, `assert-bundle.cjs`, `build-vault.cjs`,
  `scorecard-check.cjs`, `scanner.eslint.config.mjs`, `e2e-setup.sh` (and the
  `e2e:setup` script that ran it),
  `capture.cjs`, `film-phone.cjs`, `version-sync.cjs`, `assert-versions.cjs`,
  `make-zip.cjs`, `release-audit.cjs` and `src/test/setup-dom.ts`.
- **`npm run build` is `opdk build`.** `main.js` and `styles.css` come out
  byte for byte as before (856959 and 31334 bytes): the old command was
  already minified, for the browser platform, with the same externals and
  footer, so the move itself does not change the bundle size. (`main.js` is
  857131 bytes with the skill version stamp below, 172 more.) The Node-only check of the
  bundle (the 1.0.0 mobile failure) is the kit's now. `build:css`,
  `build:vault` and `dev:vault` call `opdk build-css` and `opdk build --vault`;
  the vault build refuses a plugin folder that belongs to another plugin
  (`--force` overrides it) and rebuilds `styles.css` on every sync, as the
  old script did. `npm run preview` takes its stylesheet from `opdk build-css`
  and keeps `esbuild` (pinned to the kit's 0.28.2) for the stand.
- **`npm run scorecard:check` is `opdk scan`, and `npm run lint` runs with
  `--max-warnings=0`.** The scan runs the community scanner's own ESLint
  configuration, a CSS check and the source and manifest checks over the files
  git tracks, `site/` and `design/` included, as the old script did: 0
  findings in 424 tracked files. The old script's own check for bare `window.*`
  members (other than timers) is gone, and nothing replaces it yet: the
  upstream rules flag only timers and `document`. Dashy has no such use today
  (`window.open` in settings was allowed by the old check too). It also reads `src/preview/`, which the old
  source checks skipped. `eslint.config.js` is `obsidianPlugin()` from the kit
  with Dashy's ignores (`.preview`, `.capture`, `site`, `_site`, `src/test/stubs`);
  `eslint-plugin-obsidianmd`, `typescript-eslint`, `@eslint/js`, `postcss`
  and `doiuse` are no longer devDependencies, the kit pins them.
  `package.json` overrides `eslint` to the root one, because npm nests an
  ESLint 9 under `eslint-plugin-obsidianmd`, which lacks
  `preserve-caught-error`, `no-useless-assignment` and `no-unassigned-vars`;
  the `js.configs.recommended` block that worked around it is gone.
- **Unit tests run in jsdom only where they need a DOM.** `vitest.config.ts`
  is `defineUnitConfig()`: 32 test files run in jsdom with the kit's Obsidian
  DOM helpers (20 under `src/blocks`, `src/ui` and `src/preview`, and twelve
  single files that fail without a DOM), the other 54 run in node (every file
  started jsdom before). The same 3271 tests as before plus four for the version stamp (86 files, 3275 tests), same coverage (99.13
  percent statements, 99.69 lines, 96.32 branches), same 90/80 gate and reports; the run takes
  about 14 s where it took 26 s. `vite` is a devDependency now.
- **More of the plugin is under the unit gate, and the tests are type-checked.**
  `src/app/plugin.ts` (the `onload` wiring: commands, fences, the vault
  watcher, the day-rollover timer, `onunload`) has a test on
  obsidian-test-mocks 8.0.0, and `src/ui/insert-block.ts` is counted now; only
  `src/ui/settings.ts` stays out of the gate, as its declarative setting rows
  cannot be rendered by the mocks. The tests with a DOM run on
  obsidian-test-mocks (a new devDependency, pinned exactly, major updates
  ignored by Dependabot), the node ones keep `src/test/stubs/obsidian.ts`.
  `npm run typecheck` also checks the test files, with `tsconfig.test.json`
  (ES2022 library, because the tests use `Array#at` and `replaceAll`; the plugin
  code stays on ES2020): 17 type errors in 8 test files are fixed. The unit
  config sets `isolate: false`, so test files share a worker: 3301 tests (26
  more) in about 8 s where the run took about 21 s, same gate (statements 99.09
  percent, branches 96.33, functions 98.72, lines 99.65). Sharing a worker
  exposed state that tests left behind (a German moment locale, a `vi.mock` of
  `obsidian` that a file loaded earlier never saw); those are fixed, and the
  check is `vitest run --maxWorkers=1 --sequence.shuffle --sequence.seed=N`
  (one worker, because with many each gets a few files and a leak hides). The
  `coverage` script is gone (it was `npm test`, which already writes
  `coverage/index.html`), and the lint
  ignore for `src/test` is narrowed to `src/test/stubs`, so the fake vault is
  linted.
- **The e2e harness is the kit's.** `e2e/fixtures.ts` is one
  `createObsidianTest` call and `playwright.config.ts` is
  `defineObsidianConfig()`. Each test still has its own Obsidian process, vault
  copy and user-data folder; the kit installs the build, trusts it and waits for
  the plugin to load, where the old fixture pressed Escape on the trust dialog,
  called `plugins.setEnable` and slept 1500 ms. The specs use
  `obsidian.openFile`, `openSettings` (Settings stay in the main window),
  `runCommand`, `collapseSidebars`, `evaluate`, `reload`, `settle` and
  `waitForMetadataCache` in place of the `globalThis` casts and fixed waits.
  `release-2-1` writes its extra notes and reloads Obsidian, so they are indexed
  like notes already in a vault. `npm run e2e` builds first, `npm run typecheck`
  also checks `e2e/` through `e2e/tsconfig.json`, and `@playwright/test` and
  `electron` are pinned to the versions the kit documents (1.65.0 and 44.10.2).
  `DASHY_VAULT` is `OPDK_E2E_VAULT` (`npm run firstrun`), the seed vault no
  longer needs the symlinks of `e2e-setup.sh`, and `firstrun`, `film-phone`,
  `capture` and `listing-mobile` are switched on with `FIRSTRUN=1`, `FILM=1`,
  `CAPTURE=1` and `LISTING=1` (exactly `1`). The `DASHY_VIDEO` switch for
  recording the whole run, which nothing used, is gone.
- **Pictures and films are shot with the kit's `demo` fixture and encoded by
  `opdk demo`.** `npm run capture` is the build, the demo vault, the capture
  spec, `opdk demo` and the agent hero; `npm run film:phone` makes the phone
  film. The stills are 2x on any display, so each picture in `docs/screens`
  changed size when it was retaken (see the next entry). The reels keep 256 colours, 4 fps
  and 760 px (the wide one 1000), but the kit dithers them with `bayer_scale=5`
  and `diff_mode=rectangle` where `capture.cjs` used `bayer_scale=3`, so a
  retaken GIF looks slightly different. The phone film is composed by the kit:
  the phone is 540 px tall (it was 580), the poster is the film's first frame,
  and the dark film gets a GIF as well as an MP4. A failed ffmpeg fails the
  capture run, where `capture.cjs` only warned (`film-phone.cjs` already
  threw). The four listing pictures of the phone are taken to `.opdk/listing`
  and moved to `design/listing` by `listing-pictures.cjs`.
- **Every picture and film is retaken on the kit.** One `npm run capture`, one
  `npm run film:phone` and one `node scripts/listing-pictures.cjs` replaced the
  pictures of 2026-10-30. The demo vault and the window's clock are fixed on
  2026-10-30 (`e2e/demo-day.json`, `demo.freezeTime`), so a later retake changes
  only what the code changed. The block stills are 2x with an 8 px margin, so
  `chart-weekly` is 1432 x 478 (was 700 x 223) and `stats` 1432 x 576 (was
  700 x 272). `dashboard-light` and `-dark` are the note alone, without tab bar,
  status bar, ribbon or side panels, ending on a whole block: 2512 x 1476 (was
  1280 x 900). `settings-dark` is 1696 x 1528 (was 1350 x 1340) and the agent
  hero 2560 x 1600 (was 1280 x 800, composed at 2x now). The reels are
  1000 x 623 and 760 x 295, the phone film and its posters 2000 x 1240 as before,
  the listing pictures 1200 x 800 and 900 x 1600 as before: the composer lays a
  2x still out at half its pixel size, so the layout is the one the 1x stills
  gave. The `width` and `height` of the pictures on the site follow the new
  aspect ratios and keep their display widths. The two dataviewjs comparison
  pictures are not retaken (they need Dataview and Obsidian Charts in
  `.capture/livecheck`). `film-phone-dark` no longer makes a GIF nobody used.
  Thirteen media files that nothing referenced are deleted: ten portrait
  stageshow leftovers (`film-agent-block` GIF, MP4 and poster, `film-error-message`
  MP4 and poster, `film-one-tick` MP4 and poster, `film-review-week` GIF, MP4 and
  poster) and three first-run shots (`firstrun/2-first-block.png`,
  `3-all-blocks.png`, `4-settings.png`). `firstrun/1-picker.png`, which the site
  uses, is kept as it was.
- **Releases are cut with `npx opdk release`** (`patch`, `minor`, `major` or an
  exact `X.Y.Z`; `--dry-run` first) in place of `version-sync.cjs`, a hand-pushed
  tag and the zip. It bumps the version in `package.json`, `package-lock.json`,
  `manifest.json` and `versions.json` (an existing `versions.json` entry is never
  rewritten), moves the `[Unreleased]` entries under the new version, commits,
  pushes the annotated tag, waits for `release.yml`, verifies the draft against a
  build of the tag, publishes it and only then pushes `master`. The release notes
  are the CHANGELOG section. The release never attached a zip; the one that
  `make-zip.cjs` built went into the CI artifact and was for local use, and it
  is gone with `npm run release` and `release:zip`. `release:audit` is gone too
  (the audit exited 0 on problems). `npm run release:check` runs `opdk release check`
  (versions, `versions.json`, the manifest rules, a CHANGELOG section for the
  version, the build, a rebuild of the committed tree byte for byte, the API
  against `minAppVersion`), then the scanner, lint, typecheck, the unit tests
  and the skill, block reference, site and README checks.
- **The generated skill files no longer carry the plugin version.** Their
  headers held the version at build time, so a release (which commits only the
  version files) left `build:skill -- --check` red on the tag. The headers now
  hold `{{pluginVersion}}` and the install (the Install buttons and the palette
  commands) fills in the running plugin's version, so the installed files still
  name the plugin that wrote them (B-192) and a version bump leaves the
  committed output unchanged. The block reference does the same with
  `{{version}}` at deploy time. Nothing needs rebuilding after a release.
- **`release.yml` calls the kit's reusable workflow**, pinned to the full commit
  of `v0.1.0`: it builds with a read-only token, attests `main.js`,
  `manifest.json` and `styles.css` and makes a draft. A `test` job of Dashy's own
  runs the unit tests first, because the kit's workflow runs none.
- **`ci.yml` calls the kit's `plugin-ci.yml`** (pinned to the same commit) for
  lint, typecheck, unit tests, `opdk scan`, `opdk release check`, the build and the
  `dashsidian-bundle` artifact, and keeps the skill, block reference, site and
  README checks as a job of its own. Runners are `ubuntu-24.04` and actions are
  pinned to commits (they were `ubuntu-latest` and major tags). The artifact no
  longer holds a zip. Dependabot leaves the kit pin and Electron majors alone,
  and TypeScript at `<6.1.0`, the kit's peer range.
- **`pages.yml` deploys when a release is published**, not when the tag is
  pushed, so a release that fails verification never reaches the site; it can
  also be started by hand. Its actions are pinned to commits and it runs on
  `ubuntu-24.04`.
- **The `/release-bump` skill is the call to `opdk release`** and what to look
  at before it. The MAJOR table and the three confirmation gates are gone from
  it; the schema version policy, the command-id MAJOR rule and "run `npm run e2e`
  before a release" moved to `CLAUDE.md`, and the instructions review is a
  habit, not a gate.

### Fixed

- The settings specs "typing a folder is saved to disk" and "the new-day hour
  persists to disk" read the plugin's settings in memory, so they did not test
  what their names say; they now also poll `data.json` on disk.
- Four `blocks` specs (the heatmap colours, the stylesheet checks) read the page at
  once and passed only because of the 1500 ms sleep of the old fixture; they poll
  for what they assert.
- `listing-mobile` opened `Reviews/2026-W44`, a note that exists only in that week,
  and tapped the day 2026-10-06; it finds the review in the demo vault and taps the
  day three weeks back.

## [2.2.0] - 2026-11-09

### Added

- **`today` in a daily note shows that note's day.** `date: note` reads
  the day from the name of the note the block sits in, the way `period:
  note` does (the day format from Periodic Notes or Daily notes, then
  `YYYY-MM-DD`, a name going on after the day included), and the block
  shows that day instead of today: its date as the heading, chips for its
  weekly and monthly notes named the same way today's are, and links to
  the day before and after, named and filed like the daily note, which
  `nav: false` hides. Put once in the daily note template, it replaces a
  line of week and month links typed into every note. The chips read
  Day, Week and Month, and the daily chip of the note itself is drawn
  without a link. A note named for a week, a month or anything but a
  day is an error listing the day formats; in the template folder of
  Templates or Templater, a name that is no period at all shows a line
  saying the note is a template instead.
  `clock` with `date: note` warns and is not shown, `nav` without it
  warns and is ignored, and any `date` other than `note` warns and shows
  today.
- **`stats` counts notes per value of a property.** `group_by: platform`
  on a card draws one card with a row per platform, its name and its number,
  the largest first: `{ label: Games by platform, source: Games, group_by:
  platform }`. `agg` and `field` work per value, so `field: rating` with
  `agg: max` is the best rating in each genre and `agg: min` ranks the
  smallest first, the best time per course; durations read as `5h 58m` and
  `unit` and `precision` apply to every row. `limit` (10 by default) keeps
  the best rows and folds the rest into `+3 more values`. A note whose
  property is a list counts in each of its values, and a line under the card
  then says the rows can add up to more than the notes. Values group
  regardless of case, shown in the spelling most notes use, and a link
  `[[Switch]]` shows as the note's name. The notes with no value form one
  muted `no value` row, always last and outside `limit`; `where: "platform
  not empty"` leaves them out. The selection at the block root reaches the
  card as it reaches any other. `compare`, `better`, `trend` and `origin`
  are ignored on such a card with a warning, and it is not drawn with
  `layout: inline`. The agent skill has two recipes for it.

- **An API for other plugins.** A plugin that writes Dashy blocks reads
  `app.plugins.plugins.dashsidian.api` and gets `apiVersion` (1, raised only
  by a breaking change), the plugin `version`, the block `schemaVersion`,
  `fences()` (the code block names Dashy draws in this vault: no `chart`
  when Obsidian Charts draws it) and `check(text, sourcePath)`, which checks
  every Dashy block in a note's text the way **Dashy: Check blocks in this
  note** does and resolves to each block's errors, warnings and notices, in
  the words the user sees and at their line when the block names one. `check` waits for Obsidian to
  finish indexing first, so notes written just before the call are read,
  and writes nothing. See
  [`docs/API.md`](https://github.com/Dimagious/dashsidian/blob/master/docs/API.md).
- **A goal that follows your own history.** `goal: usual` on a `progress`
  bar sets the goal from the bar's own past instead of a number written
  once: the average of the same `agg`, `field` and selection over the 4
  periods before its window, so `period: month` measures this month against
  the 4 months before it, `week` against the 4 weeks before this one
  (starting on the first day of the week), `30d` against the 4 stretches of
  30 days before the current one, and `period: note` or a named period like
  `2026-Q4` against the 4 of its kind before it. `goal: { usual: 2 }` takes
  another number of periods. The bar reads `30 / usual 183 km` and its
  tooltip names how many periods the average took; the goal is rounded the
  way the value is, so a mean of whole sums stays whole, and a duration
  field gets a duration goal. A period that ends before the selection's
  first dated note is left out; after that, an empty period counts as 0 for
  `count`, `sum` and the streaks and is left out for `avg`, `min`, `max`
  and `latest`. With no period to average, or an average of 0, the bar
  shows its value alone and a notice says why. `goal: usual` without a
  `period` (its own or the block root's) is an error that names the fix;
  with `{ from, to }`, which does not repeat, it warns and shows the value
  without a goal. `target: usual` works the same.
- **ISO 8601 durations count as minutes.** A property written the way some
  apps and exports store time, `focus: PT1H45M`, now reads as 105 minutes,
  like `1h 45m` or `1:45`, everywhere a duration is read: `stats`,
  `progress`, `chart` and `heatmap` fields, and `goal`, `at_least`,
  `at_most` and `bands` thresholds. Any non-empty subset of `PnWnDTnHnMnS` in that
  order works, in either case: `PT90S`, `PT0.5H`, `P1DT2H`, `P2W`, with a
  decimal only on the last unit written. Years and months (`P1Y`, `P1M`)
  still read as text, since their length varies; `PT1M` is a minute. A
  value with seconds (`PT2H16M32S`) counts as written to the second, so
  when every value of a field has them the card reads as a clock,
  `2:16:32`, as it already does for `2h 16m 32s`.

### Changed

- **The community scorecard's CSS warnings are gone.** The plugin's styles
  set a link's underline with `text-decoration` instead of `text-decoration-line`,
  which caniuse lists as only partly supported by Obsidian's Chromium;
  with the default theme nothing looks different. The scanner also reads the website in `site/`,
  so its styles lost `!important`, `:has()`, multi-column layout and
  `ui-monospace`, and its scripts build their markup from DOM nodes instead
  of `innerHTML`, with the same layout and behaviour (link underlines
  take the font's own thickness).

### Fixed

- **The vault profile names template code that never ran.** A note made from
  a template while Templater was off keeps `created: <% tp.file.title %>` (or
  `{{date}}` from core Templates) as its value. `.dashy/vault-profile.md` read
  that as text, so `created` showed up as text, or as `date; also text`,
  with the template among its samples. Now such values are counted apart: the table's kinds, counts and
  samples hold only real values, a line under it says how many notes of each
  property hold unexpanded template syntax, with a short sample, and a date
  property that holds it in more of a folder's notes than dates is no longer
  listed as that folder's `date_field` candidate. The agent skill says such
  properties are not data.

## [2.1.0] - 2026-10-30

### Added

- **Two commands give an agent eyes on the vault.** **Dashy: Check blocks
  in this note** draws every Dashy block of the open note the way the note
  does and writes `.dashy/block-check.md`: each block by the line of its
  fence, `ok` or each error, warning and notice it shows, word for word and
  in the plugin's language, at its line in the note, then a summary of
  blocks, errors and warnings. A `dashy-` fence Dashy does not have counts
  as an error; a `chart` left to Obsidian Charts is listed and not checked.
  **Dashy: Write vault profile** writes `.dashy/vault-profile.md`: the 60
  properties in the most notes with their kind as the blocks read it
  (number, duration, checkbox, date, text, list), how many notes hold each
  or leave it empty, a sample cut at 40 characters and the folders holding
  it; the 40 largest folders and how their notes are dated (ISO names, the
  daily note format, week or month names, date properties, and the
  `date_format` a name in another format fits); the 30 most used tags; the
  periodic note folders and formats, the template folders, the languages,
  the first day of the week and the versions. No note text goes into it,
  and a property named like a password, a token, a secret or a key shows no
  value. Both files are overwritten on each run and written only when the
  command runs. The agent skill now starts by reading the profile and ends
  by running the check until it reports 0 errors.
- **A `stats` card says where its value came from.** `origin: note` on a
  card with `agg: latest`, `min` or `max` shows the name of the note the
  value was taken from under the label, as a link: a best 10k names its
  race. `origin: date` shows that note's date instead, in the interface
  language, read by the card's own `date_field`, `date_format` or note name:
  a lab value shows when it was taken. No more typing either into `sub` by
  hand; a `sub` written as well comes first, `personal best · City 10k`.
  When several notes share the best value, the newest of them is named. The
  origin describes the card's current window, not the previous one `compare`
  reads. With another `agg` the key is ignored with a warning, and a note
  with no readable date under `origin: date` shows no caption and a warning
  naming it. `layout: inline` does not show it and says so.
- **`compare: true` shows the previous period's value next to the delta.**
  A card reads `▲ +1 (was 3)`, so a review table no longer loses last
  week's or last month's number. The value is formatted like the card's own:
  its `precision`, its `unit`, `6h 29m` for a duration and `2:17:55` for a
  race time. For a window still running it is the same days of the
  previous period to date. With no note in the previous window there is still no delta
  and no value. On a narrow card or in `layout: inline` the `(was 3)` part
  moves to the next line whole instead of overflowing. `compare: usual` is
  unchanged: its tooltip names the usual level.
- **`stats` and `progress` sum several properties in one card.** `field:
  [run_min, bike_min, swim_min]` adds up the listed properties each note
  holds, so one card shows the minutes of all workouts without DataviewJS. A
  note holding none of them is left out, not counted as 0, and `agg` then
  works on the per-note totals: `avg` is the average of those totals, not of
  the single values. Durations add up as minutes and show as `2h 30m`, the
  same as one field; `period`, `compare` and `trend` work as before. For
  `streak` and `current_streak` a day counts when any listed property is
  filled, and `at_least`/`at_most` compare the day's total. A listed
  property missing from the selection or holding only text warns by name; an
  empty list or an item that is not a name is an error; a name listed twice
  counts once and warns. A list of one reads exactly as that one field.
  Without a `label` the card is named `run_min + bike_min + swim_min`. The
  agent skill has a recipe for it.
- **A weekly note named with the calendar year warns at New Year.** A
  Periodic Notes weekly format with `YYYY` and `ww` or `WW` names a week
  that spans New Year by the year of the day the note was made, so a note
  made in late December can be read as a week a year away. When
  `period: note`, `range: note` or a written name like `2026-W01` reads such
  a week in such a format, the block draws as before and shows a warning
  with the format to use: `gggg-[W]ww` for a locale week, `GGGG-[W]WW` for
  the ISO one. The agent skill explains `ww`/`gggg` against `WW`/`GGGG`.
- **`period: note` reads a note named with words after the period.** A
  weekly review named `2026-W41 Weekly`, `2026-W41_notes` or `2026-W41-notes`
  now counts week 41, `2026-10 Monthly Review` counts October and
  `2026-Q4 review` the fourth quarter, the same way a daily note named
  `2026-10-05 Monday` already had its date. The words go after a space, `_`
  or `-`, and not straight into a digit. A year stays bare: `2026 goals` is
  still no period, so a note that only starts with a year is not read as a
  year review. The same goes for `range: note` on `heatmap` and `chart`. A
  period written in the block, `period: 2026-W41`, still takes nothing after
  it.
- **`where` finds notes that lack a property.** `where: "date empty"` keeps
  the notes where `date` is missing, `null` (left empty in Obsidian), blank
  text, or a list with nothing but blank items in it; `where: "date not
  empty"` keeps the rest, a `0` and an unticked checkbox included. Before, a
  missing property failed every condition, `!=` too, so notes without a
  `date` could not be counted. Both combine with `and` like any other
  condition. Every `where` that read before reads the same:
  `status = empty` still compares with the text `empty`. The agent skill
  has a recipe counting the notes with and without a property.

### Fixed

- **A review template no longer shows an error.** A block with
  `period: note` or `range: note` in a template, such as
  `Templates/Weekly review.md`, drew an error because the template's name is
  no period, so everyone who opened the template saw it. In a note inside the
  template folder of the core Templates plugin or of Templater, the block now
  draws no numbers and shows one line: the note is a template, and a note
  made from it and named for a period counts that period. Every other
  problem in the block, such as a folder that does not exist or a missing
  `field`, is still shown above that line. Anywhere else a
  note name that is no period is still an error. The agent skill has a
  weekly review template recipe that keeps the review notes out of the
  block's `source`.
- **On a phone a block with `columns: 1` keeps one column.** The phone layout
  forced two columns whatever `columns` said, so a single card took half the
  screen. A phone now shows at most two columns, and never more than
  `columns` asks for.
- **Insert block opened while Obsidian is still indexing says so.** The
  examples were fitted to a vault whose fields were not read yet. The window
  now shows a line that they may use default folders and fields, and fits
  them to the vault once indexing is done.

### Changed

- **The agent skill says which version it shows.** The version in settings
  and in the agent files is the block schema's, not the plugin's, and it read
  as an outdated plugin. The settings rows now say "schema version", and the
  header comment of `SKILL.md`, `reference.md` and the `AGENTS.md` section
  names the schema version and the plugin version that generated the file.
  The `version` key in `SKILL.md` is unchanged.

## [2.0.0] - 2026-10-07

### Added

- **Two commands install the agent files from the command palette.**
  `Dashy: Install agent skill` writes `.claude/skills/dashy/` and
  `Dashy: Add agent section to AGENTS.md` adds the section to your
  `AGENTS.md`. They do exactly what the Install buttons in settings do, and
  write only when you run them.
- **A countdown can count to the next of many dates: `pick: next`.** A
  `countdown` card with `field` used to read only the newest note by the
  date in its name. With `pick: next` it reads the field in every note it
  selects and counts to the soonest date from today on, today included:
  `{ label: Next race, field: date, source: Races, pick: next }` is the
  next race in a folder of races. The card shows that note's name under
  the date unless you write your own `sub`, and the label opens the note.
  With `repeat: yearly` each note's date moves to its next anniversary
  first, so the same card over a `People` folder counts to the next
  birthday, with the age. A note whose value is not a date is skipped with
  a warning; when every date has passed, the card shows an error naming
  the latest one. `pick: latest` is the default and works as before.

### Fixed

- **`today` links to the note Periodic Notes would name, whatever language
  Dashy speaks.** With Dashy set to one language and Obsidian to another, a
  weekly note named `gggg-[W]ww` could link to last week on a Sunday, and a
  note named by `dddd` or `MMMM` was spelled in Dashy's language. Names are
  now written in Obsidian's own language, the way Periodic Notes writes
  them. The date line and everything else still follow Dashy's language.
- **A streak of one day reads "1 day", not "1 days".** In `stats` and
  `progress`, a `unit` that is one of the count nouns day, week, month,
  year, night or time now agrees with the number drawn: `1 day`, `2 days`,
  `1 night`. Any other unit (`km`, `steps`, `дн.`) is shown as written.

### Changed

- **The agent skill is a way of working, not only a list of keys.** The
  skill now tells an agent to look before writing (the vault's property
  types, the Daily notes, Periodic Notes and Dashy settings, the frontmatter
  of a few recent notes, how a note's date is known), which block answers
  which request, how to write one, recipes for what the site guides build,
  and how to check its work without seeing the note: then ask you to open it
  in Reading view and paste any error a block shows. The Claude Code skill is now two files
  in `.claude/skills/dashy/`: `SKILL.md` with these steps and `reference.md`
  next to it with the key tables, which the agent reads for the block it is
  writing. **Install** or **Update** in the settings writes both; an older
  install updates in place. The `AGENTS.md` section and **Copy markdown**
  stay one text holding both parts.
- **The agent asks before writing a block your vault has no data for.** With
  no note for the coming race or no property for the habit, the skill now
  has the agent say so and ask for the date or offer the property to add,
  rather than leave a block that shows an error. For something Dashy does
  not draw, it names what does and writes DataviewJS only if you then ask.
  New recipes cover habits kept as numbers (a weekly sum, a streak that
  counts a day from `at_least` up, `compare` on a `count`) and a streak over
  two conditions, like 10 000 steps and a sleep score of 80 or more. The
  key reference prints the `where`, `date_field` and `date_format` text
  shared by several blocks once, at the top.

## [1.8.0] - 2026-10-06

### Fixed

- **`chart` labels every day of a week and no longer writes its goal over
  the last bar.** The x labels stopped at six whatever the width, so a week
  of daily bars left one day, like "1 Oct", without a label. How many labels
  a chart gets now depends on its width and on how long its labels are: a
  week at 700px labels all seven days, a phone keeps fewer, and labels with
  a year, like "28 Sep 2025", thin out sooner. Labels are still spaced so
  they do not run into each other, and the first and the last are always
  there. The goal's value, written at the right end of its dashed line, sat
  on top of the last bar and repeated the legend under the chart; it is now
  named in the legend only.
- **A block opened while Obsidian is still indexing no longer warns about
  fields that are there.** On a cold start (a vault opened for the first
  time, or after its cache was cleared) Obsidian lists every note before it
  has read their frontmatter, and a block drawn in that gap said, for
  example, that no note in the selection has `sleep_duration` in a vault
  full of it, until indexing finished and the block redrew. Until Obsidian
  has parsed every note it found at startup, a block that reads notes now
  shows "Obsidian is still indexing the vault" instead of numbers and
  warnings, and draws itself once indexing is done. `today` needs no
  frontmatter and draws at once. A warm start, with nothing left to parse,
  draws every block at once as before.
- **`chart` no longer warns about a single bucket on the first day of the
  week or month.** `range: week` or `range: month` by day warned "The window
  holds a single bucket" whenever only one day of it had passed, though the
  window itself is seven or thirty-odd days. The warning now looks at the
  whole window: it stays for a window that is one bucket as a whole, like
  `range: week` with `bucket: week`, and for one shorter than its bucket,
  like `range: 7d` with `bucket: month`, which now warns every day, not only
  while its days fit in one month.
- **A `source` or `tag` of only spaces no longer counts nothing in silence.**
  `source: " "` matched no folder and `tag: " "` no tag, so the card showed
  0 with no warning. Such a value now means the same as an empty one in
  every block: `source` reads the whole vault and `tag` drops the tag
  filter. On a `stats` card or `progress` bar, and at their block root, it
  warns the way an empty `source:` or `tag:` already does. A real name with
  spaces around it, like `source: " Diary "` or `tag: " #read "`, now reads
  as that folder or tag instead of selecting nothing.
- **`chart` labels its first and last points where they are.** The first
  label under the chart started at the left edge of the plot and the last one
  ended at its right edge, so with few points, like six years of races on
  `bucket: year`, "2021" sat left of its point and "2026" right of its own,
  as if the axis were shifted. Every label is now centred under its point,
  or under the middle of its bars on `type: bar`. Only a label too long to fit
  centred, like a dated first day on a long `range`, is pinned to the edge of
  the chart.
- **A `source` or `tag` that is not text is an error instead of a silent
  whole vault.** YAML reads `source: 2024` as a number and `source: [A, B]`
  as a list, and the key was dropped without a word, so the block counted
  every note. Now `stats` and `progress` (on a card and at the block root),
  `chart`, `heatmap`, `countdown` with `field` and a `tiles` count badge's
  `tag` show an error naming the value. For a number it says to quote the
  name as written, `source: "2024"`; for a list, a map or a boolean it asks
  for one name. The key is still ignored, and the message says so: the whole
  vault is read, or the tag filter is dropped. An empty `source:` is
  unchanged: on `stats` and `progress` it keeps its warning. A quoted
  `source: "2024"` reads that folder as before. Insert
  block now quotes such a folder when it fits an example to the vault, so a
  vault whose biggest folder is `2024` gets `source: "2024"`.
- **A tile whose `path` is only spaces is treated as one without a `path`.**
  Without a `label` it is skipped, the same as a tile with neither; with one,
  it is drawn without a link instead of linking to the spaces. Spaces around
  a real path, like `path: " Tasks "`, are trimmed.
- **`today` links the same daily note Periodic Notes and the Calendar
  plugin open.** With the day switched on in Periodic Notes and no format saved
  there, the link took the format of the core Daily notes plugin, say
  `DD.MM.YYYY`, while Periodic Notes names the note `YYYY-MM-DD`. And with
  the day switched off in Periodic Notes, its leftover folder was used and
  the core Daily notes settings were never read. The day now follows the
  rule those plugins share: Periodic Notes when the day is switched on
  there, a blank format being `YYYY-MM-DD`, otherwise the core Daily notes
  folder and format.
- **Periodic Notes 1.0 beta settings are read.** It keeps them in calendar
  sets instead of under `daily`, `weekly` and `monthly`, and `today` found
  none of them. Now the active set is read, or the first one when none is
  marked active. A settings file can hold both shapes after an upgrade or a
  downgrade; then the installed version decides, the sets for 1.0 and the
  old keys for 0.0.x. The same settings reach the day format and the period
  names that blocks read dates and `period: note` with.
- **A tile whose `path` is not text is an error instead of a count of the
  whole vault.** YAML reads `path: 2024` as a number, and the tile dropped it
  without a word: it linked nowhere, and a `badge: count` on it counted every
  note in the vault. Now the tile shows an error naming the value: for a
  number it says to quote it as written, `path: "2024"`; for a list, a map
  or a boolean it asks for one note or folder. A tile with a `label` is still
  drawn, without a link, and a `badge: count` on it shows no number rather
  than a wrong one; a badge given as text is printed as before. A quoted
  `path: "2024"` links and counts that folder.

### Added

- **`compare: usual` on a `stats` card.** The delta compares the window with
  your usual level instead of the previous period: "sleep this week 82,
  usually 85" draws 82 with `▼ −3` and the tooltip `vs usual: 85`. The usual
  level is the average of the same field over every note in the card's
  selection dated before the window starts, however old; the window itself
  is left out, and so is anything dated after a closed window, so a weekly
  review with `period: note` keeps reading the same history. It works with
  `agg: avg` only: any other aggregate warns and draws no delta. It needs a
  `period`, on the card or at the block root, like `compare: true`. With no
  note before the window the card shows "no history before this period" in
  muted text where the delta would be; on `layout: inline` that hint is a
  tooltip on the number instead. `better`, durations, the card's `precision`
  and the inline delta work as they do for `compare: true`, which is
  unchanged.
- **`pick: max` on a `heatmap` with `layers`.** On a day several layers
  painted, the layer with the largest value that day colours the cell, links
  to its note and sets the value that the shading and `bands` read, instead of
  the first layer in the list: the sport that took the most minutes, say. Each
  layer is compared after its own `per_day`, a ticked checkbox counts as 1 and
  a duration as minutes; a tie goes to the layer listed first. The tooltip
  still lists every layer. This only makes sense for fields in the same unit.
  `pick: first`, the default, keeps the old behaviour. Any other value warns
  and falls back to `first`, and `pick` on a heatmap without `layers` warns
  that it is ignored.
- **`layout: calendar` on a `heatmap`** draws `range: month` as a month
  calendar of the habit inside the note: the month name and year on top,
  weekday columns starting on the locale's first day of the week, and every
  day of the month, from the 1st to the last, with its number and dots under
  it. One dot per note that painted the day, at most three; with `layers`,
  one dot per layer painted that day in its colour, at most four, whatever
  `pick` says. Days after today are dimmed and get no dots. `range: week`
  draws the current week as one such row, headed by both months when it
  crosses into the next. Tooltips, links, today's ring,
  `skip_field` hatching and the caption stay as on the grid. `bands` has
  nothing to shade there and warns that it is ignored. With any other
  `range`, or none, `layout: calendar` warns and the grid is drawn, and so
  does an unknown `layout` value.
- **Dates not written as `YYYY-MM-DD`.** A note named `05.10.2026` or
  `20261005` is now dated by the day format set in the Daily notes or
  Periodic Notes settings (the one `today` links the daily note with), with
  no key at all, and a block can name its own
  with `date_format: DD.MM.YYYY` (moment notation, matched strictly). It reads
  note names and `date_field` values alike, on `stats` and `progress` (at the
  root for every card, or on one card), `heatmap`, `chart`, `countdown`
  and a `tiles` count badge with `period` (on the tile). `YYYY-MM-DD` is still
  tried first, then `date_format`, then the settings format. A name or a
  value only has to start with the date (`05.10.2026 Monday` and
  `05.10.2026 14:30` count). Month and weekday names are read in Obsidian's
  language, or in the Plugin language setting, and moment's locale day
  formats `L`, `l`, `LL` and `ll` work too. An order that could be
  read two ways, like `05-10-2026`, is never guessed without a format, and a
  day that does not exist, like `31.02.2026`, is no date. A `date_format`
  with no year, month and day warns and is ignored, and one that none of the
  selected notes fits (a note already dated as `YYYY-MM-DD` counts as
  fitting) warns, naming the format and one name or value that does not fit
  it. The warnings for notes without a usable date on `stats`, `progress`,
  `tiles`, `heatmap`, `chart` and a `countdown` `field` now name
  `date_format` next to `date_field`. A `date_field` value with a time after a hyphen,
  `2026-10-05-14:30`, now reads as its day, the way a name already did.
- **A window taken from the note, for reviews of a past week, month or
  year.** `period: note` on `stats` and `progress` (on a card, or at the
  block root for every card) and on a `tiles` count badge, and `range: note`
  on `heatmap` and `chart`, count the day, week, month, quarter or year the
  name of the note the block sits in stands for: in a note named `2026-W40`
  that week and no other, however late the note is opened. The name is read
  in the formats set in Periodic Notes for each period (one switched on there
  with no format saved, in the plugin's own default, `gggg-[W]ww` for a
  week), the day falling back to Daily notes, then as `YYYY-MM-DD`,
  `GGGG-[W]WW`, `YYYY-MM`, `YYYY-[Q]Q` or `YYYY`, strictly and the day
  first, so `2026` never takes `2026-10`. A
  locale week like `gggg-[W]ww` is the seven days Periodic Notes named, even
  when the interface language starts its weeks on another day. A note named
  otherwise is an error listing those formats, and its cards and bars show a
  dash. The same keys also take a period written out, `period: 2026-Q4`, and
  two dates, `period: { from: 2026-09-01, to: 2026-09-30 }`, both days
  included; `from` alone runs to today, while `to` alone or `from` after `to`
  is an error. Inside such a window, notes dated after its end are left out,
  and one already over compares (`compare: true`) against the whole period
  before it, June against all of May, while `from`/`to` compares against as
  many days right before `from`; a window still running behaves as `week` or
  `month` does. `current_streak` counts back from the window's last day and
  `trend` ends there; in a window already over that day is not forgiven the
  way today is, so a closed week with its last day unticked reads `0`. A window that has not started yet draws no numbers,
  only the day it starts, and is not an error. A `chart` without `bucket`
  picks one by the window's length (`day` up to 31 days, `week` up to 182,
  `month` beyond), names the window in its heading, `October 2026`, draws no
  `so far` bucket once the window is over, and counts only the window's own
  days, even in a first week that starts before it. A `heatmap` with
  `layout: calendar` draws a window of one month or one week as that month
  or week, `range: 2026-10` or `range: note` in a weekly note, with nothing
  dimmed once it is over; a named week starts its row on its own first day,
  and a `from`/`to` counts as a week only when it starts on the locale's
  first day. A heatmap grid over a fixed window names it in its caption,
  `Sep 28, 2026 to Oct 4, 2026, gym: 3 of 7 days`.
  The agent skill and the block reference show a weekly review to copy.

### Changed

- **`period: 2026` and `range: 2026` are the year 2026.** They used to be a
  rolling 2026 days; a bare four-digit number is now a year, and `2026d`
  still counts days.

- **The `progress` example (Insert block, the agent skill and the block
  reference) sets its folder once, at the block root,** as the `stats`
  example does, instead of repeating it on every bar.

- **The agent skill names weekly and monthly reviews among what it is for,**
  so an agent asked for a review note reaches for Dashy and its
  `period: note` recipe.

## [1.6.0] - 2026-10-05

### Added

- **`countdown` reads its date from a note.** Write `field: valid_until`
  instead of `date:`, and the card counts to that property, so a certificate
  renewed in its note moves the countdown with it. `source`, `tag` and `where`
  pick the note the way they do on a `stats` card. The newest note named for a
  day wins, as with `agg: latest`; a note without a date in its name, like
  `Passport.md`, is read when no dated note has the property. The label links
  to the note the date came from. A card with both `date` and `field`, or
  neither, shows an error. So does a property no note has filled in, named in
  the message, or a value that is not a date, named with the note it sits in.
  The other cards still draw.
- **`repeat: yearly` on `countdown`** counts to the next birthday or
  anniversary instead of up from a date long gone, and shows how many years
  it will be, like `37 years`, under the date. A date that falls today reads
  Today, 29 February falls on the 28th in other years, and a date still ahead
  counts to itself with no years shown. Your own `sub` stays and comes first.
- **`stats` and `progress` take the selection once, at the block root.**
  `source`, `tag`, `where`, `period` and `date_field` written next to
  `items:` apply to every card or bar, so a folder shared by the whole block
  no longer has to be repeated on each card. A card's own `source`, `tag`,
  `period` or `date_field` replaces the root's for that card. `where` adds
  up instead: the root's conditions and the card's own must all hold. A
  folder that does not exist, a `where` or `period` that cannot be read, an
  empty `source` or `tag`, or a `date_field` that no note selected under
  `period` has a date in is reported once for the block when it sits at the root, not
  once per card; the `date_field` warning names the cards it affects. An
  empty `source:` or `tag:` on a card still replaces the root's, so that card
  reads the whole vault or drops the tag filter, and warns, naming the
  card: remove the key to inherit the root's value. A single card written
  without `items:` reads as before. The `stats` example in **Insert block**
  now sets its folder at the root.
- **Race times keep their seconds.** When every value of the field in the card's
  notes (all of them, not only this period's) was written down to the second, like `time: 2:16:32` or `2h 16m 32s`, `stats` and
  `progress` show the result as a clock: `2:16:32` instead of `2h 17m`,
  `0:18:51`, `12:13:30`. Averages round to the nearest second, and a `compare`
  delta reads the same way, `+0:14:38`. Chart and heatmap tooltips and the
  heatmap's average follow; axis and legend labels stay `2h 15m`. One value
  without seconds, like `7:30`, and the card reads hours and minutes as
  before. `H:MM` is always hours and minutes, so a 5 km time written `18:51`
  counts as 18 hours: write it `0:18:51`.
- **`stats` in one line**: `layout: inline` draws the same `items` as a line
  of text instead of cards, like `1001 notes · 188 journal entries · 14 open tasks`,
  for the top of a home page. Each number keeps its `icon` and `unit`, a
  `compare` delta follows its label in the same colours a card uses, and a
  narrow pane wraps the line between items, never inside one. A card whose
  number cannot be computed shows a dash and the rest of the line still draws.
  The line has no room for `trend` or `sub`: each gets one warning naming the
  cards that set it, and `columns`, with no grid to size, gets one of its own.
  `layout: cards`, the default, keeps today's look.
- **`bucket: year` in `chart`**: one bar or point per calendar year, from
  1 January, for long histories like books read or races run, where bars
  per month over several years are too thin to read. Without a `range` the
  window is the last ten years (`3650d`), its start moved back to 1 January
  of the year it falls in: the current year and the ten before it (only in
  the last days of December the nine before it), the current one drawn
  lighter until 31 December. The axis and the tooltip show the year alone,
  like `2024`. Everything else works per year as it does per month: `agg`,
  `series`, `goal`, and a gap for a year without data (`count` shows 0).
- **A live clock in `today`.** `clock: true` (or `clock: minutes`) puts the
  time in large digits above the date, `clock: seconds` adds the seconds. It
  turns over on the minute itself, not up to a minute late, and a tick
  changes only the digits: nothing is redrawn and the vault is not read
  again. A 12 or 24 hour clock follows the language, the same as the date:
  `9:05 AM` in English, `09:05` in German. The date under it changes when the
  day does, at the hour "New day starts at" names. Screen readers are not
  told about every tick. Any other value warns and shows no clock. The
  example `today` block that **Insert block** pastes now has `clock: true`.

### Changed

- **Documentation in the settings opens the block reference** on the website:
  one page per block with a picture, a block to paste, and every key with its
  type, default and synonyms, generated from the same schema the plugin checks
  your config against. The README is now a short introduction with one
  complete example and no longer lists every key.

### Fixed

- **A `tiles` tile that points at a folder no longer creates an empty note.**
  A tile with `path: 00-Inbox` was drawn as a link Obsidian could not
  resolve, and clicking it created an empty `00-Inbox/00-Inbox.md`. Such a
  tile now opens the folder note when there is one, `00-Inbox/00-Inbox.md`
  first and then `00-Inbox.md` next to the folder, and otherwise shows the
  folder in the file explorer. With the file explorer turned off, the click
  does nothing. The `count` badge is unchanged.
- **Every tile label is plain text.** A tile that points at a note took
  Obsidian's link colour and underline, which the tile's own style meant to
  remove; now it reads like every other tile. A tile whose note does not
  exist yet is still dimmed.
- **A tile's cover image reaches the tile's right edge.** Obsidian limits
  images to the width of their container, which cut the cover 24px short and
  left a strip of tile background on the right. The cover now spans the whole
  tile, in reading view and in live preview.
- **A heatmap over several checkboxes shows how many were ticked.**
  `field: [gym, read]` used to paint a day with one habit done exactly like a
  day with both. Now a day is as dark as its count: with two checkboxes, both
  ticked is full colour and one is paler, even before any day has both. A box
  missing from a note counts as unticked. The legend reads `2` and `1`, the
  tooltip shows the count, and the caption shows the average count per day.
  `per_day: avg` shades the share of the listed boxes ticked instead,
  `per_day: max` and a single checkbox field stay one flat colour, and your
  own `bands` still win. A number in one of the listed fields keeps the old
  flat colour for ticks and now says so in a warning naming the note.
- **A block taken off the page lets go of what it held.** The cleanup a
  heatmap or a chart hands back after drawing never reached the block's
  unload, so their resize observers were not disconnected when the note was
  closed. They are now, and the same path stops the `today` clock.

## [1.5.2] - 2026-10-01

### Fixed

- **Obsidian Charts loads next to Dashy again.** 1.5.1 kept Dashy running when
  Charts held the `chart` code block first, but the other way round broke
  Charts: when Dashy loaded first, Charts failed to load with "Failed to load
  plugin", and its `chart` blocks were drawn by Dashy with unknown-key
  warnings. With Charts enabled, Dashy now leaves `chart` to it and answers to
  `dashy-chart` only, and **Insert block** pastes a `dashy-chart` block. If
  you switch Charts on while Obsidian is open, restart Obsidian once.

## [1.5.1] - 2026-10-01

### Fixed

- **Dashy loads next to Obsidian Charts.** Both plugins register the `chart`
  code block, and Obsidian refuses a second processor for a language. In 1.5.0
  that refusal stopped Dashy's start-up halfway: every block still drew, but
  without its stylesheet, and the **Insert block** command, the settings tab,
  live redraws and the day rollover were missing. A name another plugin already
  holds now costs only that name, with a console warning, and the rest of the
  plugin loads.

### Added

- **`dashy-chart`**, a second name for the `chart` block that no other plugin
  claims. Use it when Obsidian Charts is installed; the keys are the same.

## [1.5.0] - 2026-09-30

### Added

- **`agg: current_streak`, the run going on now, on `stats` and `progress`.**
  `streak` stays the longest run on record; `current_streak` counts back from
  today by the same rules: the same filled days, `at_least`/`at_most`,
  `days: weekdays` and `skip_field`, which all apply to it too. Today never
  breaks it: a day with no note yet, or one not meeting the threshold yet
  (under `at_least`, or already over `at_most`), leaves the run counted up to
  yesterday, and only a missed yesterday or earlier day
  resets it to `0`. "Today" follows the **New day starts at** setting, notes
  dated after it are ignored, and the run is counted within the card's
  selection, so `period: month` stops it at the first of the month. Like
  `streak`, it refuses `compare`, and a `field` no note carries shows a dash.
- **`where` takes more than one condition.** Every condition must hold, and
  they can be written as a list, `where: [year = 2026, "rating >= 4"]`, or
  joined by `and` in one string, `where: "year = 2026 and rating >= 4"`; a
  list item may hold `and` too. `and` counts in any case, as a whole word
  outside quotes, so `status = "waiting and ready"` is still one condition.
  This works on `tiles`, `stats`, `progress`, `heatmap` and `chart`,
  wherever `where` already did. `or` is still not supported: it warns, now saying that `and`
  and a list are, and the block draws unfiltered. One unreadable condition,
  an empty list, or a list item that is not a condition drops the whole
  filter with a warning, never just the bad part; the warning quotes the
  bad condition or item.
- **Durations count as numbers.** `sleep: 5h 58min`, `7:30` or `0:51:20`
  used to read as text, so a card over them showed a dash. `stats`,
  `progress` and `heatmap` now read them as minutes: `H:MM` and `H:MM:SS`,
  or `h`, `m`/`min`, `s`/`sec`, largest first, each at most once, spaces
  optional (`1h30m`, `45m`, `90 min`, `1.5h`). The whole value must be the
  duration, so `10 km · 51min` stays text; localized units, ISO `PT1H30M`
  and negatives are not read, and `H:MM` is always a duration, not a time
  of day. When every value of the field in the selection is a duration,
  `sum`, `avg`, `min`, `max` and `latest`, a bar's value and goal, a
  `compare` delta, and a heatmap's tooltips, caption average and legend
  read as `5h 58m`, `45m`, `8h` or `51m 20s`; `count`, `streak` and
  `current_streak` still count. `precision` has no effect there, and a `unit` is dropped with a
  warning. `goal`, `at_least`, `at_most` and `bands` take the same formats
  (`goal: 8h`, `bands: [8h, 7h]` or `{min: 7h}`); a plain number there
  means minutes. A duration threshold against a field of plain numbers, a
  duration goal on `count`, `streak` or `current_streak`, and a field mixing durations with
  plain numbers each warn (the last one naming a note of each kind, and
  not on `count` or a streak without a threshold, where the mix changes
  nothing shown), and are still counted in minutes. The first-run example never picks a
  duration field.
- **A `chart` block: a number over time.** A line or bars of one property
  per day, week or month, in a window ending today: `source` and `field`
  are the whole config for the last 30 days. `bucket: week` starts on the
  interface language's first day, `month` on the 1st; `range` takes the
  heatmap's window and defaults to `30d`, `182d` or `365d` by bucket, its
  start moved back to a whole bucket. `agg` (`sum`, `avg`, `min`, `max`,
  `count`) collapses a bucket over every value in it, so a week's `avg`
  matches a `stats` card's; an empty bucket is a gap, not a zero. The
  still-running last bucket is drawn lighter or hollow and its tooltip says
  "so far". `series` puts up to four properties side by side, each with its
  own `agg`, label and colour, never stacked; a list in the root `field` is
  an error pointing at `series`. `goal` draws a dashed line the axis always
  shows, its label haloed in the note's background so it stays readable
  over a bar or the line, `type: bar` starts at zero, a day opens its note on click, and a
  phone reads a bucket on the first tap. Durations read as durations in the
  tooltip, and on the axis and the goal once every series holds them. The
  height is the `--dashy-chart-height` CSS variable, not a key. Over 400
  buckets are cut to the latest 400 and a single bucket warns. Pie, stacked
  and dual-axis charts stay with Obsidian Charts. The first-run example
  averages its property per day (`agg: avg`). Schema 1.7.0.
- **A key borrowed from a neighbouring block says what it is called here.**
  `layers`, `per_day`, `period` or `trend` in a chart warn with `series`,
  `agg` or `range`, instead of an unknown key with no guess. The table
  lives in the schema, and the agent skill prints it under the block.

### Fixed

- **The agent skill no longer calls `heatmap.field` required.** A heatmap
  takes either `field` or `layers`, never both, yet the schema marked `field`
  required, so an agent or a schema-driven validator rejected a correct
  block with `layers`. The skill now says exactly one of the two.
- **An unknown-key warning names the key you wrote.** A key synonym was
  applied even in a block that has no such key, so `folder:` in `today`
  was reported as `Unknown key "source"`, and `target:` in `stats` as
  `Unknown key "goal"`. A synonym now applies only where its key exists
  (`folder` still means `source` in `stats`, `target` still means `goal`
  in `progress`), and the warning quotes your own spelling otherwise.

## [1.4.0] - 2026-09-29

### Added

- **`tiles` takes `image`, a cover photo above a tile's icon and label.** A
  vault path, a `[[wikilink]]`, or an `https://` URL; a plain `http://` URL
  or another scheme warns and skips the image instead of drawing nothing
  said about it, and so does a vault path that does not resolve to a file,
  the warning naming both the tile and the path. A tile with no `image`
  draws exactly as before.
- **`progress` takes `columns`, the same key `tiles`, `stats` and `countdown`
  already have.** 1 to 4, laying bars out side by side instead of one per
  row; without it the layout is exactly what it was before, one bar per row.
- **A heatmap cell's tooltip reads better, and works on a phone.** The date
  is now the locale's own medium format ("Sep 25, 2026", "25 сент. 2026 г.")
  instead of the bare `YYYY-MM-DD` key, and it names the note behind the
  value: the linked note's name when exactly one contributed that day, or
  how many when several did ("3 notes"). Layers, `skip_field`'s "day off"
  and today's own marker still compose in the same order as before. On
  Obsidian's mobile build, where there is no hover to read a `title` from:
  the first tap on a cell shows that same text on a line under the grid and
  rings the cell, and a second tap on it opens the note the way a desktop
  click already does; tapping another cell moves the line and the ring.
  Desktop behaviour is unchanged.
- **The heatmap rings today's cell.** An outline, not a colour change, so a
  painted value or a `skip_field` hatch both stay fully visible underneath
  it. Shows on the current year's grid and on a `range` grid, whether or not
  today has data yet, and moves with `startDayHour` the same way every other
  "today" in the plugin already does. The tooltip gains its own marker too,
  appended after `skip_field`'s "day off" wording when a day is both.
- **`heatmap` takes `range`, one grid over a window ending today instead of a
  grid per calendar year.** `range: 365d` is a rolling year that crosses 1
  January in a single grid rather than splitting into two; `range` also
  takes `week`, `month` and `year` (1 January of the current year to today),
  exactly the same vocabulary `stats`' `period` already uses. Columns still
  align to the week the way a per-year grid's do; a day outside the window
  is neither drawn nor counted, and the caption's count and average cover
  only the days inside it. Everything else keeps working over that one
  grid: bands, `layers`, `skip_field` and its legend row, tooltips and
  links. A window spanning more than one calendar year names the year on
  its first month label and on every January (`Oct 2025 ... Jan 2026`).
  Without `range`, behaviour is unchanged: a grid per calendar year
  that has data, never later than today. An unrecognised `range` warns
  naming the value and the valid forms, and falls back to that default.
  Schema 1.6.0.
- **`agg: streak` on `stats` and `progress` takes `skip_field`, and `heatmap`
  takes it too.** `skip_field: vacation` marks a day special: any note
  landing on it with the property set to anything other than `false`, a
  blank string, `0` or absent (`vacation: true`, `sick: flu`) is transparent
  to a streak, the same way `days: weekdays` already treats a weekend. It
  neither breaks the run nor extends it, whatever `field` holds that day,
  and combines with `days: weekdays` by simple OR. Ignored, with a warning
  folded into the existing one, on any aggregate other than `streak`. On
  `heatmap`, the same key hatches a special day's cell instead: its painted
  colour, if it has one, still shows through, and its count in the caption
  is unchanged, since a special day with nothing painted is still not
  present. Works with `layers` too. Schema 1.6.0.
- **`agg: streak` on `stats` and `progress` takes `at_least`, `at_most` and
  `days`.** `at_least: 5000` (steps) and/or `at_most: 5` (cigarettes) turn a
  streak into a threshold: a day counts only once its notes' `field` values,
  summed for that day, satisfy the bound; two notes on the same day add up
  first, the same way the heatmap's default `per_day: sum` does. Both need
  `field:` and are ignored without one; a threshold with `at_least` above
  `at_most` leaves no day able to qualify, so the streak reads a plain `0`
  rather than refusing to draw. `days: weekdays` makes Saturday and Sunday
  transparent: they neither break the run nor extend it, whatever they hold,
  so a Friday followed by a Monday is a run of two. Every key is ignored,
  with a warning, on any aggregate other than `streak`. Schema 1.6.0.
- **`field`, `where` and `date_field` reach into nested frontmatter, not only
  the top level.** `field: health.sleep` reads `sleep` under a top-level
  `health:` map, the same way for every block that reads a field, for `where`
  conditions (`health.sleep >= 80`) and for `date_field` (`meta.date`). A
  literal key with a dot in it, if one is written flat, still wins first; a
  list is never indexed (`runs.0` finds nothing), and a path that meets
  anything but a nested object partway resolves to nothing rather than
  erroring. Schema 1.6.0.
- **`heatmap`'s `field` takes a list, and `per_day` says how a day's values
  combine.** `field: [mood_am, mood_pm]` collapses several properties on one
  note into a single cell, the same way two notes on the same day already
  did; `per_day: sum` (the default, unchanged from before), `avg` or `max`
  now controls that collapse either way, and applies whether it is several
  notes, several fields, or both at once landing on a day. A field absent
  from a note contributes nothing, not a zero. An unrecognised `per_day`
  warns naming the valid options and falls back to `sum`; an empty `field`
  list or a non-string entry in it is an error; a field that never
  contributes anywhere in a multi-field list warns naming it, so a typo in
  one entry does not read as "nothing works". A repeated entry in the list
  is counted once, and a cell's tooltip rounds an averaged value the same
  way a stats card would, instead of a raw JavaScript float.
- **`heatmap`'s `layers` puts several activities on one grid, each its own
  colour.** `layers: [{field: gym, color: blue}, {field: run, color: green,
  label: Running}]` replaces the block's own `field`; a layer without
  `color` gets the next free one from the palette, in order, skipping any
  colour another layer already claims. When more than one layer paints a
  day, the first one in the list colours the cell and supplies the value
  `bands` reads, but the tooltip still lists every layer with a value that
  day. The legend gains a row per layer, plus the usual bands row when
  `bands` is also set; the caption counts a day painted by any layer and
  drops the average, since averaging different fields together says
  nothing. `layers` and the block's own `field` are not used together, and
  a top-level `color` is ignored, with a warning, once `layers` is set.
  Schema 1.6.0.

### Changed

- **A heatmap without `bands` now shades by its own range instead of
  painting every day with data the same colour.** Each grid (a calendar
  year, or the one `range` window) fits its own 4-band scale to only the
  values it paints, so a low day and a high day are visibly different and
  a narrow year is never stretched to the same scale as a wide one; a
  `range` grid's scale never reaches outside its own window either, even
  when a far older note holds a far more extreme value. A checkbox field
  stays exactly as it was, one flat colour, since a ticked day is always
  exactly 1; so does a grid where every painted value comes out equal,
  since there is no spread to fit a scale to. `layers` gets the same
  fitted scale once it is built, still with neutral grey swatches in its
  bands row, and fits it from its numeric layers alone: a checkbox layer
  mixed in with a numeric one always paints at full strength rather than
  being scored against a scale that was never really about it. A
  threshold is rounded to the data's own precision (whole numbers stay
  whole; a decimal value gets as many places as the data itself was
  written with, up to two) before it becomes a label, so the number shown
  is always the actual boundary a day is tested against. Set `bands` to
  pin the scale yourself, unchanged from before.

### Fixed

- **A heatmap grid stopped following the end after a pane resize animation.**
  While a sidebar collapse or a split resize animated the pane wider, the
  browser clamps a not-yet-settled grid's scroll position frame by frame;
  each clamped frame used to be read as the reader dragging the grid by
  hand, which stopped it from ever re-pinning to the end again even though
  nothing had been touched. A clamped frame is now told apart from a real
  drag and no longer stops the grid from following the end.

### Docs

- **`streak` and the heatmap's default colouring are now spelled out in the
  README FAQ and the `bands` schema doc.** A day whose note exists but never
  mentions the field breaks a streak the same as a missing day; a numeric
  `0` does not. Without `bands`, the heatmap paints every day with data the
  same single colour rather than scaling to the data's own range. No
  behaviour changed; these were already the rules, now written down and
  pinned with regression tests.

## [1.3.0] - 2026-09-25

### Added

- **`tiles` can count a selection, not the whole folder.** `badge: count`
  takes the same `tag`, `where`, `period` and `date_field` keys `stats`
  already has, narrowing the count the same way: a mail inbox tile that only
  counts this month's messages, a calendar tile that only counts today's
  events, both without an edit when the month turns. The tile still opens
  `path` unchanged. Asked for in #8.
- **A new day can start after midnight.** The setting **New day starts at**
  (00:00 to 06:00, midnight by default) decides what "today" means for every
  block, not which day a note itself falls on: a note's own date is still
  its name or `date_field`. `today` shows that day and links to its daily,
  weekly and monthly notes; the heatmap's grid ends there; `stats` and
  `progress` measure `period` and `compare` windows against it; `trend` ends
  there; and `countdown` counts days left or ago from it. Useful for logging
  a day's entry after midnight and still wanting `period`, `compare` and the
  heatmap to treat it as yesterday's, for the forum's night owls. Changing
  the setting redraws every open dashboard, and a dashboard left open past
  the boundary rolls over on its own, with no vault change needed to
  trigger it.
- **A note's date no longer has to be its whole name.** `2024-01-01 Monday`,
  `2024-01-01_standup` and `2024-01-01.draft` now count as dated, the single
  most common reason a daily-note query breaks according to the forum: the
  name only has to start with `YYYY-MM-DD`, with anything but another digit
  right after. `period`, `streak`, `latest`, `trend` and the heatmap all
  read a note's date through the one shared rule, so the fix applies
  everywhere at once. `date_field` now also steers `streak`, `latest` and
  `trend`, not only `period`, and the heatmap gains its own `date_field` key
  to match.
- **Two or more notes on the same day are one day, not two,** wherever days
  are counted: `streak` treats them as a single link in the run, `trend`
  sums them into one bar, and the heatmap paints one cell whose value is
  their sum (steps logged in two notes add up) and whose tooltip shows that
  total. A ticked or numeric note always outweighs a `false` one landing on
  the same day, and the cell links to the first of its contributing notes by
  path, deterministically. The heatmap's caption average was already a mean
  over days, not over notes; what changes is what a day's value is: the sum
  of its notes rather than whichever one happened to be read last, so the
  average now reflects the same totals `streak` and `trend` agree on.
  `latest` keeps its usual "newest date wins" rule, with a tie on the same
  date broken by path.
- **A project site.** `dimagious.github.io/dashsidian` shows the plugin as a
  vault: a file tree for navigation, one note per block, and every config on
  it real enough to paste into your own vault. It publishes itself from
  `site/` on every tagged release, so its version and requirements are
  always the one that actually shipped, and it carries no code of its own
  into the plugin bundle.

### Fixed

- **A note named for an impossible date, like `2026-02-30`, stops silently
  counting.** The name shape alone used to be enough; now, as with
  `date_field`, the calendar date itself has to be real.
- **`date_field` no longer accepts garbage stuck onto a valid date.** A
  string like `2026-03-02garbage` used to be trimmed down to its first ten
  characters and read as `2026-03-02`; the character right after the date
  now has to be `T` or a space, the same as a datetime property actually
  writes, or the value is not a date at all.
- **A heatmap keeps the reader's scroll position across a redraw.** Every
  vault event redraws the block, and until now that meant a year the reader
  had scrolled by hand jumped straight back to the end. A grid the reader
  had settled somewhere in the middle now reopens there instead; one they
  had scrolled to the end, or never touched at all, still opens at the end
  as before. The position also survives a redraw that lands while the note
  is not the active tab, where Obsidian lays the pane out with no size at
  all: the scroller now keeps its own last known position on itself as it
  changes, rather than asking a hidden pane what it currently measures.
- **`streak` over a field no selected note actually carries no longer shows
  a plausible zero.** A typo in `field:` used to read exactly like an honest
  streak of zero; now, with `agg: streak` and a `field:` set, it shows a
  dash and a warning naming the field, the same as `sum`, `avg`, `min`,
  `max` and `latest` already did. This also covers an empty selection, such
  as the only note landing outside a `period` window: `streak` with a
  `field:` is a field aggregate like `sum`, and now reads a dash there too,
  instead of the `0` it used to be alone in showing. A field that exists but
  only as `false` checkboxes is unaffected: a streak of zero there stays a
  plain zero, no warning. `streak` with no `field:` at all is also
  unaffected: it counts every selected note's own date, and an empty
  selection there is still a plain, honest `0`, the same as `count`.
- **`stats` and `progress` now warn when a card's `field` is missing or is
  text, not only when the card is empty.** Any aggregate that reads a
  `field` shows a dash and a warning as soon as none of the selected notes
  (before `period` narrows them) has a usable value in it. A field simply
  absent from the current `period` window, while present elsewhere in the
  selection, is unaffected and stays a plain, unwarned dash or zero.
- **The heatmap's "no data" error now says whether the field is missing or
  holds text.** "No notes with a resolvable date and a number or a checkbox
  in <field>" pointed at `source` even when `source` was correct and the
  field simply held text, like Garmin's `running: "10 km · 51min"`. The
  block now tells a field nobody wrote apart from one that is real but not
  numeric, and the second message names `where: "field contains ..."` with
  `agg: count` on a stats card as the way to count it instead.
- **A note dated next year no longer draws an empty grid above the real
  data.** The heatmap never draws a year later than today's; a future-dated
  note still counts nowhere on the grid, same as a future day within the
  current year already did. If every dated note turns out to be in the
  future, the current year is drawn anyway, empty, rather than nothing at
  all.
- **The agent skill says what a live test caught agents getting wrong.** A
  six-agent test against a real vault found the skill's wording letting `streak` read as a currently
  running streak, `period: week` reading as always starting Monday, and a
  blanket "shows a dash rather than a zero" contradicting `count`'s own
  honest `0`. `streak`'s notes now say plainly that it is the longest run on
  record, not a current one, and the schema's own `streak` example is
  relabelled "Best streak" rather than "Days in a row". `period` now says a
  week starts on the first day of Obsidian's interface language. The empty
  rule is now exact: `count` reads `0`, every other aggregate and `streak`
  with a `field` reads a dash. `countdown` now says a date does not repeat
  every year. README's matching paragraph had the same "dash rather than a
  zero" contradiction and is fixed the same way.

## [1.2.0] - 2026-09-24

### Added

- **Checkbox properties work as a field.** An Obsidian checkbox property
  (`gym: true` in Properties) now counts as 1 when ticked and 0 when not,
  everywhere a block reads a `field`: heatmap paints the ticked days, `sum`
  on stats and progress turns into a day count, `avg` into the share of
  ticked days (0 to 1, not a percent), and `streak` breaks on an unticked
  day the same way it breaks on a missing one. A heatmap year that is
  entirely booleans drops the average from its caption, since a checkbox is
  not a quantity to average, only a tally of ticks.
- **A time window for `stats` and `progress`.** `period: week`, `month` or
  `year` narrows a card or bar to the current calendar one, ending today;
  `period: 30d` is a rolling count of days instead. "Books this year" no
  longer needs `where: "year = 2026"`, a filter that goes stale on 1 January,
  and "gym days this week" can finally be written at all. A note's date is
  its `YYYY-MM-DD` name unless `date_field` names a frontmatter date property
  instead, and notes without a date are left out before counting, so an
  empty week is not an error: `count` reads an honest `0`, and a field
  aggregate shows its usual dash for nothing to count. `streak`, `latest`
  and `trend` are unaffected: they keep their own rules and their own
  windows.
- **`compare` on a stats card.** Next to `period`, `compare: true` adds the
  delta against the same stretch of the previous period, to date: a Thursday
  this week compares against Monday to Thursday last week, not the whole of
  last week, and 31 March compares against the last day of February. The
  delta reads as a sign and a number, up or down, never a bare minus sign
  that could pass for a hyphen, and it is computed from the same rounded
  values the card itself shows, so a card at `precision: 0` never prints "no
  change" for numbers that visibly differ. `better: up` colours a rise green
  and a fall red, `better: down` reverses that for a number where less is
  better, and with neither the delta stays a neutral colour; a change of
  zero is always neutral. `compare` without `period` warns instead of
  comparing against nothing, a `compare` that is not `true` or `false` warns
  and draws no delta instead of failing silently, `streak` refuses `compare`
  outright the way `trend` already refuses `count`, and either side of the
  comparison having no notes at all in its window means no delta rather than
  a made-up one.

### Fixed

- **A long number on a stats card no longer breaks inside its digits.** A
  4-column card with a value like `3 307 952` could wrap right through a
  digit group, printing "3 307 95" on one line and "2 steps" on the next.
  The card may now only break between groups, and a value nine characters
  or longer as displayed (a 7-digit whole number, or `12 345.67`) also gets a
  smaller type size so it fits the card in the first place.
- **A heatmap that scrolls sideways says so, and actually opens where the
  data is.** A year too wide for its note now fades whichever edge still has
  months to scroll to: the left edge once you have scrolled past the start,
  the right edge while there is more ahead, both in the middle, neither once
  the year fits. Before this, a narrow note simply cut the grid off with no
  sign there was more, and the visible third of the year read as the whole
  thing. Opening scrolled to the most recent day, added in 1.1.0, turns out
  never to have actually worked: the grid is built before it is attached to
  the note, so that scroll always landed against a width of zero and stayed
  at January. It opens at the end now.

## [1.1.0] - 2026-09-23

### Added

- **German, French and Spanish.** A missing phrase still falls back to English,
  so nothing can read as a raw key. The three were written by the author, who
  speaks none of them well enough to be sure; corrections are one file and one
  pull request away.
- **A language setting.** Leave it empty and nothing changes: the plugin follows
  Obsidian, as it always has. Pick a language and the blocks, the month names
  and the weekday labels move together, for a vault whose notes are written in
  one language while the app runs in another.

### Fixed

- **A heatmap too wide for the note opens where the data is**, and its caption
  stays on screen while the year scrolls past. A year whose months sat off the
  right edge looked like an empty copy of the year above it.
- **The periodic folder placeholders describe your vault**, not the author's.
  They show the folder Periodic Notes is configured with, which is what the
  field falls back to when you leave it empty.

## [1.0.2] - 2026-09-23

### Fixed

- **A long number keeps its digits together on a phone.** Making the cards fit
  a narrow screen let a number like `3 307 952` break in half instead; it is
  set smaller there now and stays on one line.
- **A heatmap spanning two calendar years says which year each grid is.** The
  block draws one grid per year, and a custom `title:` replaced the caption
  that named it, so a twelve-month window read as the same grid drawn twice,
  the second one apparently empty.

## [1.0.1] - 2026-09-23

### Fixed

- **The blocks now render on mobile.** Every one of them failed there, showing
  `undefined is not an object` instead of a dashboard: the bundle was built for
  Node and pulled in a copy of the YAML parser that reads `process.env`, which
  desktop Obsidian has and a phone does not. Nothing changes on the desktop.
- **Blocks stay inside the note on a narrow screen.** The number cards and the
  tiles pushed the page sideways, and a year of heatmap cells grew past the
  edge instead of scrolling. A long sparkline now thins its bars rather than
  widening its card.
- **The Copy markdown button says when it cannot copy.** The clipboard is not
  available in every context, and the failure was silent. Install writes the
  same file and needs no clipboard at all.

## [1.0.0] - 2026-09-22

The first public release. Six blocks, two languages, and a reference an AI
agent can read.

### Added

- **Six dashboard blocks**, configured in YAML inside a code block:
  `tiles` for navigation with live folder counts, `stats` for numbers computed
  over a selection, `progress` for bars towards a goal, `today` for the day row
  linking to periodic notes, `countdown` for the days to a date, and `heatmap`
  for a year coloured by a frontmatter number.
- **An `Insert block` command** in the palette: pick a block and a working
  example lands in the note, fitted to your vault rather than to the one the
  example was written in: the folder with the most notes, a number property
  that exists, and a warning when the folder in it holds nothing.
- **Sparklines in `stats`** through `trend: 30d`: the last N days ending today,
  scaled inside that window so the shape of the run is what shows.
- **Diagnostics in the note.** A block that cannot draw says why, with the line
  number, a suggestion for an unknown key, and a warning when a filter had to
  be dropped, rather than showing unfiltered numbers as if they were filtered.
- **Live redraw.** Blocks follow the vault: adding, editing or deleting a note
  updates every block on the page, and a dashboard opened before Obsidian has
  finished indexing corrects itself instead of showing a half-read vault.
- **English and Russian**, following the Obsidian interface language, with
  dates, month names, the first day of the week and plural forms taken from
  Obsidian itself.
- **A reference for AI agents**, generated from the block schema so it cannot
  drift from the code: `SKILL.md` for Claude Code, and a fenced section in
  `AGENTS.md` for everything else, both written only on a button press and
  neither touching anything else in the file.
- **Periodic note folders** read from the Periodic Notes plugin, from the core
  Daily notes plugin, or from this plugin's own settings, in that order of
  precedence.
- **An About section in settings**: report a bug, ask for a feature, open the
  docs. The issue arrives with the plugin and Obsidian versions already in it.

### Notes

- Requires Obsidian 1.13.0, which is where the settings API this plugin uses
  was introduced.
- No Dataview, no JavaScript in your notes, and not one hard-coded colour: the
  blocks take their palette from whatever theme you run.

[Unreleased]: https://github.com/Dimagious/dashsidian/compare/2.4.0...HEAD
[2.4.0]: https://github.com/Dimagious/dashsidian/compare/2.3.0...2.4.0
[2.3.0]: https://github.com/Dimagious/dashsidian/compare/2.2.0...2.3.0
[1.6.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.6.0
[1.5.2]: https://github.com/Dimagious/dashsidian/releases/tag/1.5.2
[1.5.1]: https://github.com/Dimagious/dashsidian/releases/tag/1.5.1
[1.5.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.5.0
[1.4.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.4.0
[1.3.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.3.0
[1.2.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.2.0
[1.1.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.1.0
[1.0.2]: https://github.com/Dimagious/dashsidian/releases/tag/1.0.2
[1.0.1]: https://github.com/Dimagious/dashsidian/releases/tag/1.0.1
[1.0.0]: https://github.com/Dimagious/dashsidian/releases/tag/1.0.0
