# Slidecraft

A notebook for your sources, and a slide deck builder on top of it. You give
it the documents to read; it answers questions about them with the sentences
that support each answer, writes reports, flashcards, quizzes, mind maps,
data tables and infographics from them, and builds a designed slide deck you
edit in the browser and take out as PowerPoint or a single HTML file. The team uses it at
https://wanshah07.github.io/Wanshah-Test/app/ (see "The team link" below); it
also runs on your own machine or server, with your own key.

    brief + files + angle + features  →  deck spec (JSON)  →  editor  →  .pptx / .html

## What it does

- **Notebooks** (the home page). Each notebook has three columns, laid out
  the way NotebookLM lays out the same work:
  - **Sources** on the left: files, a Google Drive link or pasted text, each
    with a tick box. Untick a source and the chat and the Studio leave it out.
  - **Chat** in the middle: a notebook guide (what the sources cover, their
    topics, three questions to start with), then questions answered from the
    ticked sources only. Each answer carries numbered citations that open the
    sentence it rests on, three follow-up questions, and **Save to note**.
  - **Studio** on the right: Slide deck, Report (briefing doc, study guide,
    FAQ, timeline, blog post or custom), Flashcards, Quiz, Mind map, Data
    table and Infographic. Each opens a dialog with the choices that kind
    takes (format, language, fewer or more, difficulty, length, and what to
    focus on) and runs in the background while you carry on. Every output is
    kept on the notebook, opens in a viewer (flashcards turn over, a quiz is
    scored, a mind map folds), and downloads as Markdown, CSV for a table, or
    a web page for an infographic.
- **Choose the AI model.** A picker in the notebook lists the models the
  owner allows (`AI_MODELS`), so a hard question can go to the strongest
  model and a quick list to a cheaper one. The model used is shown on each
  answer and output.
- **Faster work.**
  - Long sources are condensed four parts at a time, and on a quicker model
    when `AI_FAST_MODEL` is set. The planning step uses that model too.
  - On the team link the worker stays warm for five minutes after a job. A
    question, a Studio output or a rewrite that follows starts at once
    instead of waiting for a new runner.
  - The worker keeps its installed packages between runs.
- **Auto** (on by default). Nothing to fill in: the AI reads the sources,
  chooses the angle, audience, number of slides and layouts, logs what it
  chose and why, then writes. Anything ticked or typed still steers it, and
  Regenerate remembers the choice.
- **Deck craft.** Every deck is written to one standard: a kicker label and
  an action title with its number on each content slide, a one-line reading
  line under the title, an at-a-glance slide second, one visual per slide
  (big numbers, chart, diagram, table, two columns or numbered cards),
  verdict tags (YES / PARTLY / NO, HIGH / MEDIUM / LOW, English or Malay)
  coloured in cards and tables, sources on every chart and table, caveats
  when the evidence is thin, and decisions and next steps at the end. The
  same standard is on the Prompts page as the "Deck standard" starter.
- **Sources.** PDF, Word, PowerPoint, Excel and CSV, Markdown, text, HTML,
  pictures, zips and whole folders. Text is extracted on the server; pictures
  become media the writer can place. Figures inside a PDF (charts, photos,
  posters; not logos or icons) come out as pictures of their own, so the
  picture reader transcribes them and they can go on slides. A large pile of
  sources is condensed to the facts relevant to the brief before the deck is
  written.
- **Google Drive and Sheets links.** Paste a link to a Google Sheet (every
  tab comes through), a Doc, Slides, any file in Drive, or a shared folder
  (its files, up to 25, 25 MB each). A file shared as "Anyone with the
  link", Viewer, is fetched from Google's own hosts. A private file is read
  as the Google account connected in Settings (see "Private Google Drive
  files" below); with no account connected, it is refused with the steps to
  share it.
- **Every source is checked before you go on.** Each one shows what was
  read: rows per tab for a sheet, words for a document, and the first lines
  of the data. A source with nothing readable (an empty sheet, a scanned
  PDF), a file that could not be opened, or a link that was refused stops
  Continue and Regenerate until it is removed or replaced, or you choose to
  go on without it.
- **Pictures on the slides.** Every uploaded picture the writer did not use
  goes beside the points of the slide whose words it shares, or on a picture
  slide of its own before the close; a slide count you fixed is kept.
- **Angles.** Regulatory briefing, client proposal, training, medical affairs,
  brand pitch, conference talk, internal update, or custom. Each sets the
  tone, a suggested structure and the default features.
- **Features.** Charts (column, bar, line, area, pie, doughnut, native in
  PPTX), tables, diagrams (flow, timeline, matrix), KPI tiles, numbered
  cards, figures from
  your uploads or from the image model, speaker notes, citations, section
  dividers, a summary slide, a Q&A slide.
- **De-slop.** The writer is told what not to write. What slips through is
  flagged per slide (English and Malay lists, plus the Indonesian forms that
  must never appear in Malaysian text) and can be sent back for a rewrite of
  that slide alone. Dashes, emoji and exclamation marks are fixed
  automatically because that cannot change meaning; nothing else is.
- **Facts.** The writer uses only what the sources carry. A figure, date or
  clause it cannot stand behind is left out, never guessed and never left as a
  placeholder on the slide.
- **Fits the slide.** Nothing spills over or is cut off. On screen and in the
  web deck the text shrinks just enough to fit (the editor says when it had to
  go below half size); in PowerPoint each text box is sized from its text.
  The writer keeps the slide face short and at least half the content slides
  visual (chart, diagram, big numbers, picture, table); a slide with over 90
  words on its face is flagged.
- **Design pass.** A writer that answers in bullets anyway (some models do,
  whatever the instructions say) is sent its text slides once more as a
  designer: redraw them as charts, tables, flow, timeline or matrix maps and
  number tiles from the sources' own figures. Only a real visual replaces a
  slide, and a failed pass never costs the deck. Whatever is still text is
  then redrawn from its own words: points that each carry a figure become
  number tiles, numbered steps a flow, dated points a timeline, labelled
  points cards. The run log says what was redrawn.
- **Everything a slide can carry, as a choice.** Charts (with one category
  in the brand colour against grey comparators), tables, flows, timelines,
  matrices, mechanism maps (the product in the centre, benefits around it,
  metric pills under it), funnels of big numbers, equations (terms adding
  up to a result), country maps (ASEAN, Asia Pacific or world, each country
  coloured by its status), big-number tiles or ring gauges, fact sheets,
  figures and picture galleries, plus a verdict badge beside the title, a
  callout banner and Reading / Watch-outs side panels. New deck and
  Regenerate list them as ticks, in Auto too; the writer uses each ticked
  device at least once where the sources can fill it, and never one that is
  unticked. In the editor, **Add to this slide** puts any of them on the
  slide in one click. All of them are drawn the same in the browser, the
  web deck and native PowerPoint.
- **House design system** (every deck). The writer, the designer pass and
  single-slide rewrites all follow the same rules: one idea per slide,
  statement titles on one line, diagram over bullets, one everyday analogy
  per technical term, a plain-language line to end most slides on, layouts
  that never repeat back to back, a dark cover and close around light
  content, one honest caveat slide, illustrative numbers labelled as such,
  and speaker notes written as what the presenter says. Slides that show data
  state the finding with its number in the title, fill the slide with one
  visual (tiles, doughnut, highlighted bar chart, funnel, table), carry a
  source line, and a data deck adds a "what the data can and cannot tell us"
  slide and a Say / Don't say wording slide. The facts rules
  still come first. Settings, **Instructions for every deck**, shows these
  rules as text you can edit: your version replaces them in every new deck
  and every rewrite, and **Reset to the built-in rules** brings them back.
  Whatever you write sits below the facts rules, so it cannot make the
  writer invent a figure or drop a source. New decks use the **Navy Briefing**
  look by default, taken from a data debrief deck Wan held up as the standard:
  Cambria titles in navy, Calibri body, content on pale blue panels with no
  border, each headline figure in its own colour, navy table headers with
  zebra rows, a doughnut with its shares listed beside it as cards, Say and
  Don't say as a green column of ticks against a red column of crosses, and a
  navy cover and close with the main finding in a panel and the next steps
  numbered. Pick another default in Settings; **Teal Explainer** (the previous
  default) is still there.
- **Fill the frame** (every design). Cards in two or more rows share the
  whole height, a single row of cards and a row of figures stand at a
  readable size instead of sitting at the top, a table of five rows or fewer
  is drawn large, and the same sizing goes into the PowerPoint.
- **Themes.** Colours, fonts, radius, slide style, footer and logo per deck,
  plus series colours, capital titles, dark title slides, tiles or ring
  gauges, and a tag on every slide (e.g. For healthcare professionals only),
  with presets. Four presets were built from reference decks: Clinical
  Evidence, Booth Bright, Rose Aesthetic and Audit Report; each also tells
  the writer which devices that design leans on. The Facerinna preset is the token set of my.facerinna.com
  (Fraunces and Inter, brand `#4898D8` on ink `#1D344E`, 20px radius); the
  app chrome uses the same tokens, light and dark.
- **Brief by ticking.** What the deck is for, what it must include, the
  audience and the language are tick boxes; typing is optional. The choices
  are kept on the deck, so Regenerate starts from them.
- **Saved prompts** (Prompts page). Instructions written once, such as "cite
  NPRA before any EU source", ticked on any deck; some can start ticked on
  every new deck. They sit below the fact rules: no prompt can make the
  writer invent a fee, date or clause.
- **Reference designs** (Designs page). Drop a PowerPoint, a PDF or a
  screenshot of slides you like. A PowerPoint gives its theme colours
  (through its colour map), the colours its slides actually use, its fonts,
  and how dense it is (title length, lines per slide, charts, tables,
  pictures). A PDF gives the page background, text and fill colours, and
  fonts by size and by use. A screenshot gives its colours from the pixels;
  its fonts and layout need a writer model that can see pictures. Text
  colours are adjusted until they read on the background; brand colours are
  kept exact. Pick a design for a new deck or in the editor's Theme tab; its
  notes, which you can edit, guide the writer. Office fonts (Calibri,
  Cambria, Arial, Times New Roman) stay named in the PPTX and are shown in
  the browser with free fonts of the same widths.
- **Slide sign-off.** Under every slide: OK, or say what should change and
  apply it now or save it for later. Feedback can be added to a slide that
  was already OK, which reopens it. Apply saved feedback runs every waiting
  note in one go. The editor counts the slides that are OK.
- **Pictures as sources.** Settings, Test also checks whether the writer
  model can read pictures, and remembers the answer per endpoint and model.
  If it can, pictures uploaded as sources are read (text, tables, chart
  values) before the deck is written, once each. If it cannot, Slidecraft
  stops before writing and names the pictures; the user can paste their
  content, change model, or write anyway with them as slide pictures only.
  Pictures pulled from OneDrive are slide pictures and are never read.
- **When the writer fails.** The JSON rules are written into the instructions
  on every call, not only set as a request option, and the first 500
  characters of a reply that could not be used go into the job log.
- **Export.** PowerPoint with editable text, native charts, tables and shapes;
  a standalone HTML deck with keyboard navigation, speaker notes and a grid
  view; the JSON spec.
- **Login.** Off by default (single user, this computer only). Set `AUTH_MODE=local` and create
  accounts with `npm run user:add` for email and password sign-in. Other
  providers plug into `server/src/auth.ts`.

## Running it

Node 22.13 or later.

    cp .env.example .env        # set APP_SECRET; OPENAI_API_KEY is optional here
    npm ci
    npm run build
    npm start                   # http://localhost:8787

Add your OpenAI key in Settings (stored encrypted with `APP_SECRET`) or in
`.env`. A key in Settings wins over the one in `.env`.

Development, with the web app hot-reloading and the API on 8787:

    npm run dev                 # web on http://localhost:5173

Try it without a key: `MOCK_LLM=1 npm start` returns a fixture deck that
exercises every layout.

Docker:

    docker compose up --build   # reads APP_SECRET etc. from .env, data in a volume

The port is published on `127.0.0.1` only. To let other computers in, set
`AUTH_MODE=local` in `.env`, add an account, then change
the port line in `docker-compose.yml` to `"8787:8787"`.

The server serves the built web app, so one process and one port is the
whole deployment. Put it behind HTTPS and set `COOKIE_SECURE=1` when login
is on. GitHub Pages cannot host it: it needs a disk and a secret.

### Another provider: Mireld or any OpenAI-compatible endpoint

Settings → Writer endpoint and key → Provider. Mireld is listed
(`https://api.mireld.my/v1`); "Other OpenAI-compatible" takes any address
ending in `/v1`. Paste the key, press **Test**: it asks the endpoint for its
model list from the server Slidecraft is running on, so the answer is the
real one for that machine. Click a model name to use it, then Save.

Three things behave differently on a gateway, and the client handles each:
it retries once with `json_object` and the schema in the prompt when strict
`json_schema` is refused; it retries with `max_tokens` when
`max_completion_tokens` is refused; and it reads JSON out of code fences.
An endpoint that accepts the connection and never answers is reported as
silent after the timeout and is **not** retried, so a dead gateway costs one
wait, not three.

Reachability depends on the machine, not the app. Measured 25 Sep 2026:
`api.mireld.my` answers (401 without a key) from the Composio sandbox. It
sent nothing back to GitHub Actions runners on 19 Sep (three client shapes,
all timeouts), but on 28 Sep the team link's worker, which runs on a GitHub
Actions runner, wrote a deck through it, so that silence no longer holds.

**Google Gemini** is listed too
(`https://generativelanguage.googleapis.com/v1beta/openai`), with a key from
aistudio.google.com. Gemini models read pictures and follow the JSON schema,
so uploaded pictures reach the deck and Auto plans reliably. For generated
pictures the image model is an Imagen model; Google serves Imagen only on a
billed project, so on the free tier leave "Pictures come from" on uploads.

**Picture reader** (Settings, optional). A second endpoint and model that
only reads the pictures uploaded as sources and hands their text to the
writer, so a writer that cannot see still writes from a poster or a table
screenshot: for example Gemini Flash reads, Mireld writes. It has its own key,
sent only to its own endpoint. Turned off, the writer reads pictures itself.

**Backups and Auto.** The server owner can set up Mireld and AfiqStore as
backups (`MIRELD_API_KEY`, `AFIQ_API_KEY` and `AFIQ_BASE_URL`; see
`.env.example`). Every call then starts on the chosen model and, when it
fails (the endpoint is down or out of quota, refuses the key or the model,
times out, or sends an answer that cannot be used), moves to the next
backup; the job log names each switch. **Auto** in the model list starts on
the default model; a backup's model picked from the list starts on that
backup. A model written with `+vision` (AfiqStore's `kimi-k2.7` by
default) reads the uploaded pictures when no picture reader is set up, with
only other seeing models behind it. Each backup's key is sent only to its own
address.

**Deck skill.** Every deck also follows Wan's deck-builder skill, built in
(`shared/src/skill.ts`, shown in Settings under the instructions): the slide
archetypes, footnotes with report ID, n, design and duration, published
sources only in the references list, the claims guardrail, the cosmetic and
drug border check, and no safety verdict written for the presenter. The
instructions in Settings outrank it, and **Import skill file** there adds a
skill file of your own (its front matter dropped) to them.

The key is sent only to the endpoint it was saved with. The server-wide
`OPENAI_API_KEY` is only ever sent to `OPENAI_BASE_URL`, never to an endpoint
a user picks in Settings.

### Pictures from OneDrive

A deck can pull the pictures in one OneDrive folder, and pull again before
every generation, so the folder stays the one place photos live. New and
changed pictures come in; a changed picture replaces the old one on every
slide that shows it. Nothing in OneDrive is changed: the only permission
asked for is `Files.Read`.

Two ways to connect, chosen in Settings, OneDrive pictures:

- **Composio.** Uses the OneDrive already connected in a Composio project.
  Paste that project's API key, press Find my OneDrive accounts, pick the
  account. No Microsoft setup. The key reaches every app connected in its
  project, so give Slidecraft a key from a project that holds only OneDrive,
  or a scoped key limited to reading. Pictures pass through Composio's
  servers. Folder paths only (no share links).
- **Microsoft direct.** No third party; needs the one-time registration below.

Either way, a picture whose SHA-256 does not match the one OneDrive reports
is not stored.

One-time setup for Microsoft direct, about ten minutes:

1. portal.azure.com, Microsoft Entra ID, App registrations, New registration.
   Name it `Slidecraft`. Supported account types: "Accounts in any
   organizational directory and personal Microsoft accounts". No redirect URI.
2. In the new registration, Authentication, set "Allow public client flows"
   to Yes and save.
3. Copy the Application (client) ID. Put it in Settings, OneDrive pictures,
   or in `MS_CLIENT_ID` in `.env`. Microsoft direct works on a Node server
   only; the team link reads OneDrive through Composio.
4. Settings, Connect OneDrive. Open the address shown, enter the code, sign
   in with the account that owns the folder. The page updates by itself.

Then, in a deck (the wizard's Sources step, or Files & regenerate in the
editor), type a folder path such as `40. HERMES/photos`, or Browse and click
through the folders, or paste a OneDrive share link, and press Pull pictures.

- The writer picks a picture by its file name. Name files for what they show.
- JPG, PNG, WebP, GIF and SVG are pulled. HEIC and camera RAW files are
  listed as skipped: save them as JPG first.
- At most 300 pictures a pull, each under `MAX_UPLOAD_MB`, subfolders to
  three levels when ticked.
- A work or school account may need an administrator to approve the app.
- Sign-in uses the device code flow, so it needs no client secret and no
  redirect address, which a server whose address changes could not give.
  The refresh token is stored encrypted with `APP_SECRET`.

### Private Google Drive files

A Google Drive or Sheets link that is not public is read through the Google
Drive account you connected in Composio. It uses the same Composio API key as
OneDrive.

1. On composio.dev, connect Google Drive in the project whose key you use.
2. In Slidecraft, Settings, **Google Drive (private files)**: paste the key
   (or keep the one already saved for OneDrive) and press **Find my Google
   Drive accounts**. Pick the account.
3. Paste private links as usual. A public link is still read directly; only a
   link Google refuses goes through the connected account.

- The file must be one that account can open: owned by it, or shared with it.
  Otherwise the message names the account and says to share the file with it.
- Google Sheets, Docs and Slides are exported to Excel, Word and PowerPoint;
  other Google file types (drawings, forms) are skipped with a reason.
- A folder gives its files, not its subfolders: up to 25 files, 25 MB each,
  100 MB in all.
- Only reading tools are called (file details, download, folder listing).
  The download link Composio hands back is fetched over https, from public
  addresses only, and the API key is never sent to it.
- Pasting a new Composio key here or under OneDrive replaces it for both, and
  both accounts are then picked again.

### The team link

Slidecraft runs at https://wanshah07.github.io/Wanshah-Test/app/ on GitHub
Pages, with its data in Supabase and heavy work (writing, reading files,
PowerPoint export) done by a worker in GitHub Actions, so the link is always
on and teammates can use it from anywhere. The model picker lists the
models in the `AI_MODELS` repository variable; `AI_FAST_MODEL` and
`SC_IDLE_MS` are repository variables too. Wan adds each person (steps in
[docs/MIGRATION.md](docs/MIGRATION.md), "What Wan does, once"). The AI key is
the team's, kept as a GitHub Actions secret: it is used by the worker and
never shown in the page. Every merge to `main` redeploys the link.

The Node server described above is for development and tests. `npm test`,
the smoke test and the fit checks all run against it, and `npm run
check:cloud` drives the Pages build end to end against a stand-in for
Supabase with the real worker.

### Login

    AUTH_MODE=local npm start
    npm run user:add -- you@example.com "a long password" "Your name" owner

With login off, everyone who reaches the port is the owner. So the server then
listens on this computer only, unless `HOST` says otherwise, and in production
it refuses to start on an address others can reach.

## Layout

    shared/   deck schema, theme presets, angles, the de-slop scanner, the
              SVG chart and diagram renderers, the slide HTML renderer and the
              standalone deck exporter. Built once, used by server and web.
    server/   Fastify API: SQLite (node:sqlite, no native build), ingestion,
              OpenAI calls over plain fetch with strict JSON schema output,
              PPTX export (pptxgenjs), sessions and encrypted settings.
    web/      Vite + React editor. Plain CSS on the token set, no Tailwind.
    retired/  the redirect this repository's GitHub Pages site still serves
              (see CLAUDE.md).

## Tests

    npm test          # shared: scanner and renderers; server: the whole API in mock mode
    npm run smoke     # drives the built app in Chromium: wizard, editor, export, presenter
    npm run check:fit       # over-full slides of every layout in Chromium: nothing spills or is clipped
    npm run check:pptx-fit  # the same slides as .pptx, rendered by LibreOffice Impress: no text off
                            # the slide or on top of other text (needs soffice with Impress)
    npm run check:cloud     # the GitHub Pages build against a stand-in Supabase, with the worker:
                            # sign-up, a deck written, pictures, exports, and a teammate who sees nothing
    npm run check:sql       # supabase/*.sql on a throwaway Postgres, row level security from four sides
    npm run check:web       # the editor, presenter and every page in Chromium, desktop and phone:
                            # typing in list and number fields, saving before a download, no
                            # sideways scroll at 390px (CHROMIUM_PATH=/opt/pw-browsers/chromium)

## Settings reference

| Variable | Meaning |
|---|---|
| `APP_SECRET` | Encrypts stored keys, signs sessions. Long and random. Required in production. |
| `AUTH_MODE` | `off` (single user, default) or `local` (email and password). |
| `HOST` | The address to listen on. Default `127.0.0.1` with login off, `0.0.0.0` with `AUTH_MODE=local`. |
| `ALLOW_NO_LOGIN` | `1` lets a production server with login off listen on an address others can reach. Only when the port is kept private another way. |
| `OPENAI_API_KEY` | Server-wide key. Optional; a key saved in Settings takes precedence. |
| `OPENAI_MODEL` | Writer model, default `gpt-4.1`. Per-user override in Settings. |
| `AI_MODELS` | The models a person may pick in the notebook, comma separated, each optionally `id=Label`: `claude-opus-5.5=Claude Opus 5.5 (best), gpt-6-luna=GPT-6 Luna (fast)`. Empty allows any model. On the server's key a model not in the list falls back to the default. |
| `AI_FAST_MODEL` | A quicker model for the reading steps (planning, condensing long sources, the notebook guide). Unset uses the writer model. |
| `SC_IDLE_MS` | Worker only: how long it stays warm after its last job, default 300000 (5 minutes). `0` stops at once. |
| `OPENAI_IMAGE_MODEL` | Image model, default `gpt-image-1`. |
| `OPENAI_BASE_URL` | Another OpenAI-compatible endpoint, if you use one. |
| `DATA_DIR` | Database, uploads and media. Default `./data`. |
| `SOURCE_BUDGET` | Characters of source text sent in one call before condensing, default 90000. |
| `MAX_UPLOAD_MB` | Per-file upload limit, default 40. |
| `MOCK_LLM` | `1` to skip OpenAI and return a fixture deck. |
| `MS_CLIENT_ID` | Microsoft app (client) ID for OneDrive pictures. Optional; a per-user one in Settings takes precedence. |
| `COMPOSIO_API_BASE` | Composio API address for OneDrive and Google Drive, default `https://backend.composio.dev/api/v3`. |
| `COMPOSIO_API_KEY` | Composio key used when none is saved in Settings. The worker reads it from its GitHub secret. |
| `MS_TENANT` | Sign-in authority for OneDrive, default `common` (personal and work accounts). |
