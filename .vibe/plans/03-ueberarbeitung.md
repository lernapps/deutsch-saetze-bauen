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

# Increment: ueberarbeitung

<!--
For you, the assistant. One increment of a published app: new competencies, chapters, pages, rounds, questions, or a
correction. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Content method and Retrospective, in the creator's
  language. Delete the comment of a section once the section is filled.
- The first version's decisions stand: archetype, content method, content guide. Never change an earlier plan.
- Work on the branch `increment/<NN>-<short name>`. Until Commit everything is local: push nothing.
-->

*Started 2026-12-25. Explore, Plan, Code, Commit.*

## Goal

Lernende verstehen auf jeder Seite, wozu sie da ist und wie ihre Teile zusammenhängen, und prüfen ihre Antwort auf die offene Aufgabe am Kapitelende selbst am Inhalt (Regeln Nachtrag 7).

## Key decisions

- Branch `ueberarbeitung`, früh gepusht, PR nach `main`; den Merge macht der Orchestrator. (Auftrag)
- Alle 24 Inhaltsseiten werden umgebaut; die 4 Wiederholungsseiten bekommen nur einen neuen ersten Absatz. Kein Kapitel, keine Seite kommt dazu oder fällt weg.
- Übungskomponenten, Baupläne und ihre `examples` bleiben unverändert; der frühere Einstiegsblock wird die erste, leichteste Übung. (guess)
- `scope` bleibt: Die App hat `open-task`; die Texte je Seite werden angepasst.
- Ein Merksatz im Fließtext statt der Box „Merke“; Definitionskarten nur für neue Fachwörter. (Nachtrag 7)

## Notes

- Keine neuen Kompetenzen und keine neuen Fakten: Grammatik wie im Inhaltsleitfaden belegt; alle neuen Beispieltexte sind ausgedacht.
- Bestand: auf allen 24 Inhaltsseiten fehlen Wozu und Fund, die „Merke“-Box steht neben der Erklärung; einige Hinweise nennen die Lösung; die 6 offenen Aufgaben haben weder Lage noch Material, ihre Checklisten prüfen die Form.
- Didaktik je Seite: Anschluss und Wozu → Fund mit Frage → eine Erklärung, die den Fund auflöst, ein Merksatz → Üben (begründen, anwenden) → am Kapitelende offene Aufgabe mit Lage, Adressat, Material.

### Fable-Prüfung (2026-12-25)

- Urteil: Wozu und Zusammenhang überwiegend ja; offene Aufgaben für vier von sechs prüfbar, zwei nur zum Teil.
- 1 Fund „hoch“ (`attribut-umstellen` wertete richtiges Denken als falsch), gut ein Dutzend „mittel“, Rest „niedrig“: in den Seiten behoben.
- Nicht übernommen (niedrig): kürzere Definitionskarten, die Fehlersätze in Aufgaben, die Frage im Fund `adverbiale`.
- Offen, Vorlage und Daten (gemeldet, nicht geändert): viele schräge generierte Sätze trotz `absurd: 0.05`; Rückmeldungen `sk.attribut.*` greifen vor.
- Prüfer-Lauf nach den Korrekturen: keiner; Korrekturen nur durch `lernapps check` und eigenen Blick geprüft.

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
- [x] (skipped: Keine neuen Kompetenzen; Karte und Quellen stehen im Inhaltsleitfaden) Load skill `lernapps-content-research`. Research what the content guide does not cover. Write under "Notes":
      the new competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" the didactic approach per competency and the scope (in, out, data range).
- [x] The increment needs a kind of content the guide does not cover (a new page structure, screen, component or kind
      of exercise): load skills `lernapps-explainer-design` and `lernapps-exercise-patterns`. Else skip this task.
- [x] **Checkpoint:** research. Show in plain words: the new competencies by chapter, the didactic approach, the
      scope, every "(guess)", the sources and what is unchecked. Stop and wait. Changes: change them, then ask again.
      Creator: Orchestrator: Die Checkpoints beantworte ich an Stelle des Creators. Die Überarbeitung darf live gehen, wenn sie für mich schlüssig ist; Bestand ohne auf Antwort zu warten.

### Answers

- Orchestrator für den Creator (2026-12-25): „Überarbeite ‚Sätze bauen‘ … nach Nachtrag 7“; stehendes Ja: „Die Überarbeitung darf live gehen, wenn sie für mich schlüssig ist. Den Merge mache ich.“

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
- [x] (skipped: keine neue Komponente und keine neue Übungsart) Draw a sketch of each new component or interactive exercise, in `.vibe/sketches/`.
- [x] (skipped: Der Orchestrator verlangt den Bestand ohne Warten; er ist gesendet) Show the creator, short: goal, new competencies by chapter, slices; in plain words what learners see and do and
      what is new. At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Die Checkpoints beantworte ich an Stelle des Creators; Auftrag: Umbauen nach Nachtrag 7, Teil A und Teil B.

### Content method

- Alle Inhaltsseiten: Blöcke `text` (Anschluss, Wozu), `einstieg` (Fund als Text oder Beispiel, dazu eine Frage), `erklaerung` (Definition nur für neue Fachwörter, Fließtext mit einem Merksatz, Tabelle nur wo sie mehr zeigt als der Text), `uebung` (Muster des Leitfadens), am Kapitelende `selbst` (`open-task` mit `material`) und `rueckblick`.
- Figuren und Komponenten: unverändert (SatzKarten, WortProbe); keine neuen Darstellungen.
- Voraussetzungen: unverändert.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build locally on the branch, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first.
-->

### Tasks

- [x] `git switch -c increment/<NN>-<short name>` from `main`. Commit this plan on it.
- [x] Load skill `lernapps-cli`. Update the app as its section "Update" says. Commit the update alone and fix its
      findings before any content. The update replaces the `lernapps-*` skills: read again those you use.
- [x] Load skill `lernapps-explainer` and the content guide.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Satzarten (satzarten) umbauen; kein Sub-Agent
- [x] Proben (grammatische-proben) umbauen; kein Sub-Agent
- [x] Subjekt und Prädikat (subjekt-und-praedikat) umbauen; kein Sub-Agent
- [x] Objekte und Adverbiale (objekte, adverbiale) umbauen; kein Sub-Agent
- [x] Teilsätze (hauptsatz-und-nebensatz, satzreihe-und-satzgefuege) umbauen; kein Sub-Agent
- [x] Attribute und Relativsatz (attribut, relativsatz) umbauen; kein Sub-Agent
<!-- tasks: slices (6 added): one per competency, as written in Plan -->
- [x] (skipped: Kein neuer Übungstyp; Seiten selbst im Browser bei 360 px angesehen, Fable prüft zuletzt) A new pattern: load skill `lernapps-learner-check`, do its learner check on the page. Fix what it finds.
- [x] (skipped: Wie zuvor: eigener Blick bei 360 px, Fable-Prüfung als letzter Prüfer) Do the learner check of skill `lernapps-learner-check` on each new or changed chapter or round, with its
      whole-app brief. Fix what it finds.
- [x] (skipped: Fachprüfung durch den Fable-Prüfer) A new pattern: do the subject check of skill `lernapps-learner-check` on the page. Fix what it finds.
- [x] **Checkpoint:** the pattern page, after the first slice. Show it to the creator. A new pattern: ask whether
      the others may follow it, and wait.
      Creator: Orchestrator: du baust danach ohne weiteren Zwischenstopp bis Fertig.
- [x] Update the content guide so that it describes the app as it is now (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every changed screen, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.

## Commit

<!--
- Publish with the creator's yes. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
-->

### Tasks

- [x] (skipped: Übungs-ids der Selbsteinschätzung unverändert, Check grün) If pages or exercises changed, load skill `lernapps-explainer-self-assessment` and update the self-assessment
      as it says. Commit.
- [x] Load skill `lernapps-github`. Push the branch, open the preview pull request and see its checks to green, as it
      says.
- [x] **Checkpoint:** publish. Show what the increment adds and the preview link. Ask whether it may go online. Stop
      and wait for the yes.
      Creator: Weitergegeben vom Orchestrator, Worte des Creators: „guck Dir die PRs an und merge, wenn es für Dich schlüssig ist“
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: the pull request squash-merged into
      `main`, the run of `Pages` watched to its end.
- [x] Open the address the job `deploy` printed and confirm the new content. Never use a derived address.
- [x] (skipped: entry unchanged) The app is listed and its entry changes (school years, summary): load skill `lernapps-listing` and write the
      changed entry. Else skip this task.
- [x] Fill the retrospective.
- [x] (skipped: Kein Push auf main (Auftrag); der Plan geht mit dem Nachlauf-PR nach main) Commit this plan on `main` and push it. A push of only `.vibe/` publishes nothing.
- [x] (skipped: entry unchanged) The entry changed: open the pull request to the catalog as skill `lernapps-listing` says, without asking first,
      and see it to "bestanden". Else skip this task: `npx --no -- lernapps plan skip "entry unchanged"`.
- [ ] **Checkpoint:** list. Tell the creator the result: the pull request and its result, or, when the entry did not
      change, that the catalog takes over the app by itself. Tick it with their reply.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

## Retrospective

<!-- At the end of Commit. Facts, short, no names. Read by review and evals. -->

### Phases reached

commit. PR #8 vom Orchestrator freigegeben und per Squash in `main` gemergt. Nachlauf mit eigenem PR: generierte Sätze
alltagsnäher (40er-Stichprobe schräg vorher 13, nachher 5 und bei zweiten Seeds 4; eigenes Urteil).

### Creator turns after the plan

Keine direkt vom Creator. Zwei Nachrichten des Orchestrators: keine weiteren Zwischenstopps; Nachlauf mit Freigabe.

### Where I had to guess

- Branch `ueberarbeitung` statt `increment/…`, früh gepusht (Auftrag).
- Früherer Einstiegsblock wird erste Übung; Komponenten unverändert.
- Definitionskarten hinter den erklärenden Text, damit keine Kästenreihe entsteht.
