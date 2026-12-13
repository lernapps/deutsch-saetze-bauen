---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: explore
prePushFailures: 0
failedChecks: {}
---

# Plan: deutsch-saetze-bauen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-13. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

## Key decisions

- Archetyp `explainer`, Format 2, Strang `deutsch/sprache`: so verlangt es der Auftrag des Orchestrators (Issue
  lernapps/apps#1478, Epic #488). Lernende brauchen Erklärung und Modell (Karten, Pfosten) vor dem Üben.
- K-04 `SatzKarten` mit den Satzproben baut diese App zuerst; K-15 `Satzbaukasten` und `WortProbe` (K-03) kopiert
  sie von lernapps/deutsch-wortarten (Branch `work`) mit Herkunft im Dateikopf.

## Notes

### Strang und Bausteine (aus https://lernapps.net/apps/map/deutsch.json, geöffnet am 2026-12-13)

Strang `deutsch/sprache`, `explainerFocus: competency`. Alle Bausteine Richtstufe 5-6, keiner wird bisher geübt
(`practisedBy` leer; E01 `deutsch-wortarten` ist noch nicht im Katalog).

| id | Schritt | öffnet | requires |
|---|---|---|---|
| `satzarten` | 1 | 4 | – |
| `grammatische-proben` | 1 | 15 | – |
| `subjekt-und-praedikat` | 2 | 14 | grammatische-proben, verb-konjugieren (E01) |
| `adverbiale` | 3 | 1 | subjekt-und-praedikat |
| `hauptsatz-und-nebensatz` | 3 | 8 | subjekt-und-praedikat, konjunktionen (E01) |
| `objekte` | 4 | 4 | subjekt-und-praedikat, kasus (E01) |
| `satzreihe-und-satzgefuege` | 4 | 5 | hauptsatz-und-nebensatz |
| `attribut` | 5 | 2 | objekte, adjektiv-und-steigerung (E01) |
| `relativsatz` | 6 | 0 | attribut, pronomen (E01), hauptsatz-und-nebensatz |

Voraussetzungen außerhalb der App, alle aus E01 (Wortarten): `verb-konjugieren`, `kasus`, `konjunktionen`,
`adjektiv-und-steigerung`, `pronomen`.

### Fachliche Funde der Recherche

- VGGF: Satzglieder sind Subjekt, Objekt, Adverbial, Prädikativ; ein Satzglied „kann ins Vorfeld verschoben werden“
  (Umstellprobe). Das Prädikat ist die Satzfunktion des Verbs bzw. des Verbalkomplexes und bildet die Satzklammer.
  Passt zum Pfosten-Modell von K-04: Das Prädikat ist der feste Pfosten, keine wandernde Karte.
- VGGF Objekt: auch Präpositionalobjekt („Sie fürchtet sich davor“). K-04 hat dafür keine Rolle; die Baupläne meiden
  Präpositionalobjekte, weil Kinder sie mit Adverbialen verwechseln (K-04: keine mehrdeutigen Fälle).
- VGGF Prädikativ: Satzglied bei „sein, werden, bleiben“. K-04 hat dafür keine Rolle. E01 hat einen Bauplan
  `adjektiv-sein`; E02 meidet Kopulasätze in Rollen-Aufgaben oder braucht die Rolle Prädikativ (offen).
- VGGF Satzart: Form (Verberst, Verbzweit, Verbletzt) und Aussageabsicht (Aussage, Frage, Aufforderung). Passt zu
  „Satzart am Pfosten erkennen“.
- VGGF Kommentaradverb: „leider“ ist kein Adverbial der Art und Weise. In E01 steht `leider` mit `art: art`.

### Stand des Satzbaukastens (E01, Branch `work`) für E02

- Da: Rollen subjekt, praedikat, objekt (mit Fall), adverbiale (Adverbart zeit, ort, art, grund),
  praedikativ, attribut, konjunktion, nebensatz; Genitivattribut, Adjektivattribut, Relativsatz am letzten Nomen,
  Satzreihe und Satzgefüge (Nebensatz hinten); Valenz mit Pflicht und frei; Feld `Karte.stellungen` (leer).
- Fehlt für E02: Verberststellung (Entscheidungsfrage, Aufforderung mit Imperativ), Ergänzungsfrage mit Fragewort,
  Nebensatz vorn, Genitivobjekt (kein Verb mit Genitiv), Präpositionalattribut, mehrteiliges Prädikat
  („hat … gegessen“), erlaubte Stellungen je Karte. Das sind Erweiterungen (neue Baupläne, Wörter, Werte); die
  Verberststellung braucht eine Zeile in `baueTeil`, die dem Orchestrator gemeldet wird.

### Quellen (geöffnet)

- Karte: https://lernapps.net/apps/map/deutsch.json; Recherche der Karte: `.vibe/research-deutsch.md` in
  lernapps/apps, Zeilen 228–236 (KMK 4.5 S. 41, HE 5.3/6.3, BY D5/D6 4.2, NW E IF1 stimmen für 5-6).
- KMK-Bildungsstandards Deutsch ESA/MSA i. d. F. 23.06.2022, S. 41 f. (über die Recherche der Karte, nicht selbst
  geöffnet).
- VGGF (Verzeichnis grundlegender grammatischer Fachausdrücke, https://grammis.ids-mannheim.de/vggf), geöffnet:
  Satzglied (2276), Prädikat (2268), Satzart (2258), Objekt (2279), Adverbial (2280), Attribut (2267), Prädikativ
  (2281), Valenz (2271), Hauptsatz (2254), Nebensatz (2256), Satzreihe (2253), Satzgefüge (2252).
- Konzepte K-03, K-04, K-15 und Mockups: lernapps/app-templates, Branch `konzepte/deutsch`, `docs/konzepte/`.
- Vorlage: lernapps/deutsch-wortarten, Branch `work` (Satzbaukasten, WortProbe, Daten, Plan).
- Wörterbücher für neue Wörter, erreichbar: de.wiktionary.org, grammis (Wörterbuch zur Verbvalenz). Amtliches
  Regelwerk: rechtschreibrat.com. Noch nicht geprüft: Issue #1478 selbst, Beschreibung von #488 und die
  „Gemeinsamen Regeln“ lagen erst nicht vor (kein API-Zugriff auf lernapps/apps); der Orchestrator hat sie wörtlich
  gespiegelt: `docs/konzepte/epic/issues/1478.md`, `epic/488-ueberblick.md`, `epic/regeln.md` im Branch
  `konzepte/deutsch` von lernapps/app-templates. Gelesen. Maßgeblich bleibt GitHub.

### Seiten und Kapitel (Vorschlag)

Kapitel wie im Issue. Mehrere Seiten je Baustein (Regeln, Nachtrag 2). Jede Seite: `competencies` mit genau einer id,
eine feste Pflichtfrage zur Probe oder zum typischen Fehler, dazu `SatzKarten` (oder `WortProbe`) mit generierten
Aufgaben. Wiederholungen (`recap`) am Kapitelanfang, eine je Kapitel („Das brauchst du hier“), wie im Issue.

| Kap. | Seite (Datei) | id | neu auf der Seite | Modus |
|---|---|---|---|---|
| 1 Satzarten | `satzarten/pfosten` | satzarten | Pfosten = gebeugtes Verb; Aussagesatz: Pfosten an 2. Stelle | satzart |
| | `satzarten/fragen-und-aufforderungen` | satzarten | Entscheidungsfrage, Ergänzungsfrage, Aufforderung | satzart |
| | `satzarten/umbauen` | satzarten | Satz in andere Satzart umbauen; Grenzfall Bitte als Frage | satzart (umbauen) |
| 2 Proben | `proben/umstellprobe` | grammatische-proben | Karte nach vorn holen, Pfosten bleibt | umstellen |
| | `proben/satzglieder-schneiden` | grammatische-proben | Grenzen setzen; lange Satzglieder | schneiden |
| | `proben/ersatzprobe` | grammatische-proben | Pronomen oder Fragewort statt Karte | ersetzen |
| | `proben/weglassprobe` | grammatische-proben | weglassen, bis der Satz gerade noch vollständig ist | weglassen |
| | `proben/erweiterungsprobe` | grammatische-proben | Karte einfügen, Stelle finden | erweitern |
| 3 Subjekt und Prädikat | `subjekt-praedikat/wiederholung` | recap: verb-konjugieren | – | – |
| | `subjekt-praedikat/praedikat` | subjekt-und-praedikat | Konjugationsprobe findet den Pfosten | WortProbe konjugation |
| | `subjekt-praedikat/subjekt` | subjekt-und-praedikat | „Wer oder was?“; Subjekt nicht vorn | rolle |
| | `subjekt-praedikat/uebereinstimmung` | subjekt-und-praedikat | Plural → Pfosten ändert sich | rolle |
| | `subjekt-praedikat/mehrteilig` | subjekt-und-praedikat | „hat … geübt“, „ruft … an“ | rolle |
| 4 Objekte und Adverbiale | `objekte-adverbiale/wiederholung` | recap: kasus | – | – |
| | `objekte-adverbiale/akkusativ-dativ` | objekte | Wen oder was? Wem? | rolle, ersetzen |
| | `objekte-adverbiale/genitivobjekt` | objekte | Wessen? (wenige Verben) | rolle |
| | `objekte-adverbiale/adverbiale` | adverbiale | Wann? Wo? Wie? Warum? | rolle |
| | `objekte-adverbiale/objekt-oder-adverbiale` | adverbiale | Weglassprobe; „jeden Morgen“ | weglassen, rolle |
| 5 Haupt- und Nebensatz | `teilsaetze/wiederholung` | recap: konjunktionen | – | – |
| | `teilsaetze/pfosten-zaehlen` | hauptsatz-und-nebensatz | zwei Pfosten, zwei Sätze; Pfosten am Ende = Nebensatz | rolle |
| | `teilsaetze/satzreihe-satzgefuege` | satzreihe-und-satzgefuege | sortieren | satzart (verbindung) |
| | `teilsaetze/verbinden` | satzreihe-und-satzgefuege | zwei Hauptsätze verbinden | bauen |
| | `teilsaetze/nebensatz-umstellen` | satzreihe-und-satzgefuege | Nebensatz vorn, hinten, in der Mitte | umstellen |
| 6 Attribute und Relativsatz | `attribute/wiederholung` | recap: adjektiv-und-steigerung, pronomen | – | – |
| | `attribute/attribute-finden` | attribut | Adjektiv-, Genitiv-, Präpositionalattribut als Unterkarte | umstellen, rolle |
| | `attribute/attribute-ergaenzen` | attribut | Nomen mit Attribut erweitern | erweitern |
| | `attribute/relativsatz` | relativsatz | Relativpronomen → Nomen, Genus und Numerus | rolle |
| | `attribute/relativsatz-bilden` | relativsatz | Nomen mit Relativsatz beschreiben | bauen |

Reihenfolge erfüllt `prerequisites-in-order` (Kap. 4 objekte vor adverbiale ist erlaubt: adverbiale braucht nur
subjekt-und-praedikat). Voraussetzungen außerhalb: nur E01, je als Wiederholung am Kapitelanfang.

### Wie die Kinder hinkommen, und welcher Fehler abgefangen wird

- `satzarten`: Sie suchen den Pfosten und sehen, wo er steht. Fehler: Satzart nach dem Sinn („Kannst du …?“ als
  Aufforderung) oder nach dem Satzzeichen statt nach dem Bau.
- `grammatische-proben`: Sie schieben Wörter und sehen, was zusammenbleibt und ob der Satz noch stimmt. Fehler:
  Wortgruppe zerrissen („dem“ allein vorn), Probe für Sinn statt für Bau gehalten (absurde Sätze bestehen sie).
- `subjekt-und-praedikat`: Konjugationsprobe findet den Pfosten, „Wer oder was?“ das Subjekt, die
  Übereinstimmungsprobe bestätigt es. Fehler: Subjekt = erste Karte; Prädikat nur ein Wort bei „hat … geübt“.
- `objekte`: Sie fragen mit dem Verb „Wen oder was?“, „Wem?“, „Wessen?“. Fehler: Dativ und Akkusativ vertauscht;
  Objekt nach der Stellung bestimmt.
- `adverbiale`: Sie fragen „Wann? Wo? Wie? Warum?“ und lassen weg. Fehler: Akkusativ-Adverbiale („jeden Morgen“)
  als Akkusativobjekt; Ort als Objekt.
- `hauptsatz-und-nebensatz`: Sie zählen Pfosten und schauen, ob einer am Ende steht. Fehler: Nebensatz am Komma
  oder an der Länge erkennen; „denn“ wie „weil“.
- `satzreihe-und-satzgefuege`: Sie bestimmen beide Teilsätze und ordnen zu. Fehler: jede Verbindung mit „und“ als
  Satzreihe; Nebensatz vorn nicht erkannt.
- `attribut`: Die Umstellprobe zeigt, dass das Attribut mit dem Nomen wandert. Fehler: Attribut als eigenes
  Satzglied; Präpositionalattribut als Adverbiale.
- `relativsatz`: Pfeil vom Relativpronomen zum Nomen; Genus und Numerus prüfen. Fehler: „das“ als Artikel gelesen;
  Relativpronomen nach dem nächsten Nomen statt nach dem Bezugswort.

### Umfang

- Drin: die 9 Bausteine wie im Issue; Aussage-, Frage-, Aufforderungssatz; Satzglieder Subjekt, Prädikat, Akkusativ-,
  Dativ-, Genitivobjekt, Adverbiale der Zeit, des Ortes, der Art und Weise, des Grundes; Adjektiv-, Genitiv-,
  Präpositionalattribut; Satzreihe, Satzgefüge mit weil, dass, wenn, ob, obwohl, als; Relativsatz direkt nach dem
  Nomen. Zeitform meist Präsens; Perfekt und trennbare Verben nur für mehrteilige Prädikate (Kap. 3).
- Nicht drin: Wortarten und Formen (E01, nur Wiederholung), Satzzeichen und Komma (E04), Feldermodell,
  Adverbialsätze als Begriff, Subjekt- und Objektsätze, Infinitivgruppen (E17), Präpositionalobjekte (kein Baustein;
  Baupläne meiden sie), Prädikativ (keine Rolle in K-04; Kopulasätze gemieden).
- Daten: Wortlisten aus E01 (99 Nomen, 56 Verben, 33 Adjektive, 16 Adverbien, 24 Präpositionen, 13 Konjunktionen),
  ergänzt um Verben mit Genitiv (bedürfen, gedenken), trennbare Verben und Partizip II für das Perfekt,
  Fragewörter, Imperativ. Jedes neue Wort am Wörterbuch geprüft (Wiktionary, grammis-Verbvalenz).
- Sprache: nur Deutsch. Keine Klassenstufe in Texten (Nachtrag 1). Keine Geschichte: Die Sprache ist der Gegenstand
  (Prämisse 3), absurde Sätze lockern auf.


## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] (skipped: Antworten kommen aus dem Auftrag (Issue #1478), den der Orchestrator für den Creator vertritt; Issue-Text angefragt) Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

Die Antworten stehen im Auftrag (Issue #1478 und Regeln des Epics #488), den der Orchestrator für den Creator vertritt.

- Goal: → Issue: „Ich zerlege einen Satz mit Proben in Satzglieder, bestimme ihre Rollen und erkenne am Verb, welche
  Art Satz vor mir liegt.“
- Learners: → Deutsch (Muttersprache, Gymnasium), Richtstufe 5-6, Wortarten aus E01 bekannt.
- Model and focus: → Issue „Didaktik“: Satzglied-Karten mit Pfosten (K-04), Proben (K-03); generierte Aufgaben.
- Hurdles: → Issue „Falsche Antwort“ je Kapitel (Bitte als Frage, „jeden Morgen“, Attribut wandert mit).
- Content: → schreibe ich nach Issue, Karte, VGGF und Regelwerk; kein Material des Creators.
- Amount: → 6 Kapitel, 9 Bausteine, alle Aufgaben generiert.
- Languages: → nur Deutsch (Regeln 2).
- Look and feel: fixed by the archetype (das Aussehen der Runtime, ruhig wie ein Arbeitsblatt; Dunkelmodus folgt dem Gerät).
- Terms: → Regeln 2 (KMK-Fachausdrücke): Subjekt, Prädikat, Objekt, adverbiale Bestimmung, Attribut
  (Satzgliedteil); Modellwörter aus K-04: Karte, Pfosten, Unterkarte.
- Finding the app: → (guess) Satzglieder bestimmen, Umstellprobe, Subjekt Prädikat Objekt, Satzarten, Satzgefüge,
  Relativsatz; kommt mit dem Katalogeintrag, den Mensch und Orchestrator machen.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [ ] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [ ] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [ ] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [ ] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [ ] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [ ] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [ ] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [ ] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [ ] Load skill `lernapps-explainer`.
- [ ] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [ ] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
<!-- tasks: pattern: the one page or screen that is the pattern for the others -->
- [ ] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
<!-- tasks: pages: the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
