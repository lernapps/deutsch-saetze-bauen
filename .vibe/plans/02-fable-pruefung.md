---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, as in the app's first plan. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs of this increment, written by the hook.
prePushFailures: 0
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 2 }
---

# Increment: fable-pruefung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Die veröffentlichte App „Sätze bauen“ hält der Fable-Prüfung (Nachtrag 4 der Epic-Regeln) stand: Übungen passen zum Inhalt, der Inhalt wird gut vermittelt, die Übungen sind nicht trivial und werden in jedem Kapitel schwerer, mit offenen Aufgaben am Ende.

## Key decisions

- Prüfer mit Modell Fable, ohne mein Urteil; Funde je Fund in einem Commit behoben, alle auf `work`. (Auftrag)
- Keine Rückfragen an den Creator: Der Auftrag des Orchestrators legt Umfang und Ablauf fest; die Checkpoints Recherche, Plan und Musterseite entfallen, gemeldet wird am Ende. (guess)
- Offene Aufgaben mit `open-task` am Kapitelende; dafür `scope` auf allen Seiten (verlangt die Runtime). (guess)
- Erweiterungsprobe mit Rest des Prädikats erst auf der Seite mehrteilig (Kapitel 3), weil der Rest dort eingeführt wird. (guess)
- „ein Adverbiale“ bleibt (Duden). (guess)

## Notes

- Vorschau-PR: https://github.com/lernapps/deutsch-saetze-bauen/pull/7 (Checks app und preview grün). Wartet auf den Orchestrator.
- Didaktischer Ansatz der Korrekturen: Jede Übung verlangt die Probe der Seite. Der Einstieg zeigt das Prinzip (Pfosten markiert, einfacher Bau), die Übung variiert Stelle und Form (Pfosten verdeckt, Karten an wechselnder Stelle, Ziel vorgegeben), das Kapitel endet mit einem eigenen Satz und Checkliste.
- Lernprüfung der neuen Formen (selbst, im gebauten Stand bei 360 px): Übereinstimmungsprobe als Lücke (Satz, zwei Formen, „Richtig!“ mit Begründung), Pfosten verdeckt mit Hinweis, Relativpronomen ohne Pfeil nach falscher und mit Pfeil nach richtiger Antwort, Satzgefüge mit vorgegebener Stelle, offene Aufgabe mit Antwortfeld und Checkliste. Keine Überbreite, keine Fehler in der Konsole.
- Fachprüfung der neuen Inhalte (selbst): Musterlösungen der offenen Aufgaben, Verbformen (nur 3. Person Singular und Plural, Subjekt immer mit Begleiter, damit Singular und Plural unterscheidbar sind), Relativpronomen im Dativ (helfen, danken, winken), ihr- und Sie-Form der Aufforderung (Duden). Kein Prüfer-Agent: Der Fable-Prüfer war der letzte vorgesehene Prüfer; ein zweiter Durchlauf ist ungeprüft.
- Versehen beim Abhaken: Aufgabe „Research“ ist als erledigt markiert, „didaktischer Ansatz“ mit dem Grund der Recherche übersprungen. Richtig ist: Recherche entfällt (keine neuen Kompetenzen); den didaktischen Ansatz der Korrekturen schreibe ich unten zu den Funden.
- Neu in der Vorlage seit der ersten Version (README `explainer`): nichts, was diese Prüfung braucht; `language-task` prüft nur gelistete Antworten und taugt nicht für freie eigene Sätze.

### Funde der Fable-Prüfung (2026-12-23)

Urteil des Prüfers: Frage 1 teilweise, Frage 2 teilweise, Frage 3 nicht erfüllt, Frage 4 nicht erfüllt. 27 Funde an der App (A1–A27), 5 an Vorlage, Konzept und Regeln (V1–V5). Den Stand je Fund trage ich hier ein.

| Fund | Schwere | Was | Stand |
|---|---|---|---|
| A1 | hoch | `bauen` lehnt richtige Sätze ab (Subjekte der Teilsätze vertauscht) | behoben: Tauschschlüssel, Test |
| A2 | hoch | keine offene Aufgabe am Kapitelende | behoben: je Kapitel ein `open-task`, dazu `scope` auf allen Seiten |
| A3 | hoch | `rolle`: Pfosten vormarkiert | behoben: `pfosten: verdeckt` in allen Rollen-Übungen |
| A4 | hoch | `weglassen`: weglassbare Karte immer vorn | behoben: Baupläne mit Angabe in der Mitte (Übungen) |
| A5 | hoch | Übereinstimmungsprobe nicht generiert geübt | behoben: `ersetzen` mit `ersatz: verbform`; Merke mit typischem Fehler |
| A6 | mittel | Komma vor aber/denn fehlt bei vertauschten Hauptsätzen | behoben, Test |
| A7 | mittel | zu viele absurde Sätze | teilweise: `absurd: 0.05` (Kap. 5 von rund 30 % auf rund 10 %), „lustig“ gestrichen; Verb–Objekt-Paarung und Sinnzusammenhang der Teilsätze offen (K-15, gemeldet) |
| A8 | mittel | Erweiterungsprobe: gleiche Blöcke, gleiche Stellen | behoben: Zeit- oder Ortskarte, Objekt vorn; mit Rest des Prädikats auf der Seite mehrteilig |
| A9 | mittel | dem/denen nie gefragt | behoben: Relativpronomen im Dativ |
| A10 | mittel | Pfeil verrät die Lösung | behoben: Pfeil erst nach richtiger Antwort |
| A11 | mittel | Adverbiale an Wortlaut und Stelle ablesbar | teilweise: Stelle wechselt; dieselbe Präposition in mehreren Rollen offen (K-15, gemeldet), bleibt in der festen Zuordnung |
| A12 | mittel | Aufforderung nur im Einstieg | behoben |
| A13 | mittel | Satzart an der ersten Karte ablesbar | behoben: Pfosten verdeckt in den Übungen, Aufforderung auch an „ihr“ |
| A14 | mittel | Nebensatz-Stellung ohne Ziel | behoben: `stelle: wechselnd` (vorn oder Mitte) |
| A15 | mittel | WortProbe: Zahl der Angebote verrät die Antwort | offen: Logik der Komponente aus E01 (gemeldet); die Rollen-Übung auf der Seite verlangt das Finden jetzt selbst (A3) |
| A16 | mittel | Attribute: immer Subjekt, kein Präpositionalattribut, Relativsatz am Ende | teilweise: Subjekt oder Objekt, Präpositionalattribut; Relativsatz am Subjekt offen (K-15, gemeldet) |
| A17 | mittel | Pfosten zählen ohne nicht gebeugte Verben | behoben: `mehrteilig` im Modus `pfosten` |
| A18 | niedrig | „wessen“ fast immer richtig | behoben: Sätze aus drei Bauplänen |
| A19 | niedrig | „Wie oft?“ fehlt | behoben |
| A20 | niedrig | Mitte-Beispiel ungewöhnlich | behoben: Mitte nur vor einem Objekt |
| A21–A25 | niedrig | Definition, Distraktoren, Attributfrage, Gegenbeispiel, „Wortgruppe“ | behoben |
| A26 | niedrig | „ein Adverbiale“ neben Plural „Adverbiale“ | keine Änderung: Duden führt „das Adverbiale“, Plural „Adverbiale“ oder „Adverbialien“; einheitlich |
| A27 | niedrig | ihr- und Sie-Form der Aufforderung fehlen | behoben |
| V1–V5 | – | Satzbaukasten, Bedienung `umstellen`/`attribut`, Vertrag `bauen`, Regeln | an den Orchestrator gemeldet, nicht hier behoben |

## Explore

<!--
- All content questions belong here; Plan maps the answers onto the app. Ask; write no code.
- Skip what earlier answers or the app already tell. At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Read the README of the archetype's template (its path is in skill `lernapps-app`): what the app can do now.
      Tell the creator what is new, if it matters for this increment.
- [x] Load the content guide `.agents/skills/app-content/SKILL.md` and read the earlier plans in `.vibe/plans/`: what
      the app teaches, how its content is made, what is open.
- [x] Interview, one topic per question, the creator's words under "Answers": which competencies, chapters or rounds,
      for which school years; hurdles and examples; the amount; any change of look and feel or of terms. No answer:
      ask once more, then write your assumption with "(guess)".
- [x] Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] (skipped: Keine neuen Kompetenzen: Die Prüfung betrifft die vorhandenen Seiten; Karte und Quellen stehen im Inhaltsleitfaden.) Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator, Auftrag des Creators: „Behebe seine Funde auf work … Leg einen Vorschau-PR nach main an … Melde dich bei mir … Dann wartest du.“ Keine Zwischenmeldung verlangt.

### Answers

- Orchestrator, im Auftrag des Creators (2026-12-23): „Fable-Prüfung deiner veröffentlichten App“. Grundlage ist `main`, gearbeitet wird auf `work`. Prüf-Agent mit Modell Fable, mit Repo, Live-Link, Issue und den vier Prüffragen, ohne mein Urteil. Funde auf `work` beheben; Funde an Vorlage, Werkzeug oder Karte nur melden. Vorschau-PR nach `main` mit Funden, Korrekturen und Offenem, nicht mergen. Dann melden und warten.

## Plan

<!--
- Map the new content onto the app with the guide's patterns. The creator confirms the plan in one read.
- After the yes you work on your own.
-->

### Tasks

- [x] Load skill `lernapps-content-growth`. Add the tasks of Code as slices, one per competency, in the guide's
      order, one call each: `npx --no -- lernapps plan add --at slices "<task>"`. Say in each which sub-agent may
      write it in parallel, if any.
- [x] Write "Content method": the guide's patterns, figures and components per slice. Anything new: map it as skill
      `lernapps-explainer-design` says, and say why the guide's patterns do not fit.
- [x] (skipped: Keine neue Komponente: verbform ist eine Variante von SatzKarten (ersetzen), open-task ein Block der Runtime.) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Der Orchestrator verlangt eine Meldung erst mit dem Vorschau-PR; Ziel, Funde und Korrekturen stehen dort.) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator, Auftrag des Creators: „Behebe seine Funde auf work. Halte dich dabei an die Regeln und an den Plan-Workflow der AGENTS.md.“

### Content method

- Hohe Schwere: SatzKarten-Modi des Leitfadens, erweitert: `bauen` mit Tauschschlüssel; `ersetzen` mit `ersatz: verbform` (Übereinstimmungsprobe: Lücke im Pfosten, Singular- oder Pluralform); Anzeige-Prop `pfosten: verdeckt`; Baupläne mit wechselnder Stelle. Neu: `open-task` am Kapitelende, weil kein Muster des Leitfadens einen eigenen Satz prüft; dazu `scope` je Seite.
- Mittlere Schwere: `bauen` mit `stelle`, `erweitern` und `pfosten` mit `mehrteilig`, Baupläne für Relativpronomen im Dativ und Rollen an anderer Stelle, `absurd: 0.05`.
- Niedrige Schwere: Texte und feste Fragen der Seiten.
- Voraussetzungen: unverändert; der Rest des Prädikats kommt erst ab Kapitel 3 in Übungen vor.

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] (skipped: Der Orchestrator legt den Branch work fest; der Plan liegt dort.) `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] (skipped: Das Update kam mit main (drei Updates von Werkzeug und Runtime, gemergt in ca56d3c); lernapps check läuft damit grün.) Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Funde hoher Schwere A1–A5 beheben (bauen, offene Aufgaben, Pfosten verdeckt, Weglassprobe, Übereinstimmungsprobe); kein Sub-Agent, gemeinsame Dateien
- [x] Funde mittlerer Schwere A6–A17 beheben (Komma, absurde Sätze, Erweiterungsprobe, Relativpronomen, Adverbiale, Satzarten, Nebensatz, Attribute, Pfosten zählen); kein Sub-Agent
- [x] Funde niedriger Schwere A18–A27 beheben (Texte, Distraktoren, Fragewörter); kein Sub-Agent
<!-- tasks: slices (3 added): one per competency, as written in Plan -->
- [x] A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator, Auftrag des Creators: Funde beheben, Vorschau-PR mit Funden, Korrekturen und Offenem; die Muster stehen im PR zur Prüfung, gemeldet wird danach.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [ ] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [ ] The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [ ] The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, content guide, messages or answers, and your choice. "None" if none. -->
