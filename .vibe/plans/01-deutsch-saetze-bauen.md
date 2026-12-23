---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: commit
prePushFailures: 0
failedChecks: { checks-pass: 3 }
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

Kinder bauen generierte Sätze mit Karten um einen festen Pfosten (das gebeugte Verb) und finden so Satzglieder mit den
grammatischen Proben. Sie lernen Satzarten, Subjekt und Prädikat, Objekte und Adverbiale, Haupt- und Nebensatz,
Attribute und Relativsätze zu bestimmen und selbst zu bauen.

## Key decisions

- Archetyp `explainer`, Format 2, Strang `deutsch/sprache`: so verlangt es der Auftrag des Orchestrators (Issue
  lernapps/apps#1478, Epic #488). Lernende brauchen Erklärung und Modell (Karten, Pfosten) vor dem Üben.
- K-04 `SatzKarten` mit den Satzproben baut diese App zuerst; K-15 `Satzbaukasten` und `WortProbe` (K-03) kopiert
  sie von lernapps/deutsch-wortarten (Branch `work`) mit Herkunft im Dateikopf.
- Kein `scope`: keine offene Aufgabe (`open-task`), kein Material des Creators; alle Aufgaben prüft die App selbst.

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

### Prüfung der Musterseite (2026-12-13)

Lernender (Klasse 5-6) und Fachprüfung (Deutsch, VGGF). Behoben:
- Generator: Nach während, wegen, trotz nur Singular („während der Sommer“ las sich als Subjekt); Subjekt im
  Kapitel 2 nur im Singular (keine Plurale ohne Artikel). Modi, die Karten bewegen, meiden Sätze, in denen Subjekt und
  Akkusativobjekt gleich aussehen, Genitivattribute und Dativobjekte mit „der“/„einer“ (nach dem Umstellen lesbar als
  Genitivattribut: „… der Bruder der Schwester“) und doppelte Nomen. Sonst wies `check` richtige Antworten ab.
- Prädikat: Der Pfosten ist ein Satzglied, das nie wandert (Regeln des Epics); Definition und Zählung passen jetzt.
- Einstieg sagt jetzt, dass das alte Vorfeld hinter den Pfosten kommt; „gebeugtes Verb“ erklärt; Tabelle zeigt
  Kartengrenzen; Merke zeigt, dass ein umgestellter Satz auch dasselbe sagen muss (Genitiv bleibt sonst am falschen
  Nomen hängen).
- Übungen: „richtig-umgestellt“ (nach Gehör lösbar) → „fehler-finden“; „ein-satzglied“ mit echten Fehlvorstellungen;
  „unsinn“ (wiederholte das Merke) → Zahlfrage „karten-zaehlen“ mit Meldungen für 4, 9 und 3.
- SatzKarten: Nach dem Ablegen ist nichts mehr gewählt; Ablagestelle am Ende immer da; gewählte Wörter gefüllt statt
  gestrichelt (sahen aus wie Ablagestellen); Hilfe nennt Abwählen, Knöpfe und Pfeiltasten; Meldung, wenn vor dem
  Pfosten nichts mehr steht.
Offen gelassen: Nach „Prüfen“ verschmelzen richtige Wörter nicht zu einer Karte (die Komponente darf `check` nicht
aufrufen). Die Rückmeldung der Runtime bleibt nach „Zurücksetzen“ stehen (Runtime, gemeldet). Muttersprachler lösen
manche Aufgabe nach Gehör – das ist die Umstellprobe selbst.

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

### Lernprüfung der ganzen App (Unteragent als Kind, 360 px und Desktop)

Befunde und was geändert ist (Commit 1d866ea):
- Falsch bewertet: Beim Bauen wurden richtige Sätze abgelehnt. Das betraf einen Relativsatz mit seinem Nomen vor dem
  Pfosten (wie im Merke), einen Nebensatz mitten im Hauptsatz (wie auf der Seite) und vertauschte Hauptsätze einer
  Satzreihe. Falsche Reihenfolgen im Relativsatz wurden dagegen angenommen. Die Regeln sind neu geschrieben, mit Tests.
  Bei der Erweiterungsprobe ist „ganz am Ende“ jetzt richtig. Rollen-Aufgaben nehmen nur noch Sätze, in denen jede
  Karte einen Knopf hat: Auf der Seite Adverbiale gab es Dativobjekte ohne Knopf.
- Begriffe vor ihrer Seite: Karte wird jetzt auf Seite 1 kurz erklärt; Kapitel 1 sagt „du“ statt „Subjekt“; die
  Rollen-Hinweise nennen nur die Fragen der Rollen, die zur Wahl stehen, und die Plural-Probe erst ab Kapitel 4; auf
  der Seite Prädikat heißt der Hinweis Konjugationsprobe.
- Widersprüche: Ein Adverbiale kann Pflicht sein („legt … auf den Stuhl“), die Frage entscheidet; freie Angabe und
  Adverbiale sind verbunden; „das Adverbiale“ überall; das Prädikat wird nicht zweimal als neu eingeführt;
  Ersatzprobe fragt „Wen oder was?“.
- Relativpronomen: Die Seite erklärt jetzt den Fall aus dem Relativsatz und „denen“.
- Wiederholung: Gleiche Sätze in verschiedenen Blöcken. Neuer Prop `runde` verschiebt den Seed, jeder Block hat
  seine eigene Nummer.
- Kleines: Ersatzprobe-Vorschau stellt das Pronomen hinter den Pfosten; Komma in der Bau-Vorschau nur am Nebensatz;
  „um es“; „einfacher Satz“ und „Begleiter“ erklärt; Zuordnung isst/essen/esst.
- Nicht geändert: Die Übung „Den Nebensatz umstellen“ baut wie „Sätze verbinden“ ein Satzgefüge. Das bleibt so,
  denn auf dieser Seite darf der Nebensatz an jeder Stelle stehen. Das Auswahlfeld des KI-Tutors ragt bei 360 px
  13 px heraus; das kommt aus der Vorlage und ist dem Orchestrator gemeldet.

### Fachprüfung (Unteragent als Deutschlehrkraft) und Fund aus E04

Geändert in Commit 0cba94f:
- Fund aus E04: Ergänzungsfragen nach dem Subjekt behielten den Plural („Wer tragen die Eier?“). Der Pfosten steht
  jetzt nach „wer“/„was“ in der 3. Person Singular. Neuer Test in SatzbaukastenSatzarten.test.ts.
- Falsche Fakten:
  - Das Prädikat ist nicht nur das gebeugte Verb. Die Texte sagen jetzt: Sein gebeugtes Verb ist der Pfosten.
  - Zwei Pronomen stehen im Akkusativ vor dem Dativ: „Er leiht ihn ihm.“
  - „sächlich (Neutrum)“ statt „neutral“.
  - Der Pfosten wandert „beim Umstellen“ nie (er wandert aber zwischen den Satzarten).
- Generierte Aufgaben:
  - Relativpronomen: keine Lücke mehr, in die „der“ und „den“ beide passen.
  - Formvarianten wie „Freundes|Freunds“ erscheinen nicht mehr auf dem Bildschirm.
  - „leise“ und Ähnliches steht vor dem Akkusativobjekt, nicht mehr hinter allen Objekten.
- Übungen:
  - „Welche Probe hilft dir?“ ersetzt das Ordnen der Proben in der Reihenfolge des Kapitels.
  - Die Zuordnung der Adverbiale nutzt gleiche Präpositionen in verschiedenen Rollen („in der Pause“ / „in der Küche“,
    „vor Freude“ / „mit Freude“).
- Schon vorher behoben (Lernprüfung): Dativobjekt ohne Knopf, Ende bei der Erweiterungsprobe, „um es“, das Adverbiale,
  Fall des Relativpronomens, isst/esst, Pronomen-Vorschau.
- Nicht geändert, als Idee für eine spätere Runde:
  - Die Konjugationsprobe (WortProbe aus E01) fragt meist nach Nomen.
  - Die Satzart-Übungen zeigen den Pfosten mit Rahmen.
  - Beim Genitivobjekt ist immer die Karte mit „des“ gesucht.
  - Die Übereinstimmung übt die Plural-Probe nicht selbst.
  - Bei Satzreihe/Satzgefüge entscheidet die Konjunktion allein.
  - Etwa 69 % der Übungen gehen über das Wiederholen hinaus, echtes Deuten gibt es etwa einmal je Seite.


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
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator für den Creator, 2026-12-13: Schnitt (6 Kapitel, 27 Seiten), Didaktik und Umfang einverstanden. Modus satzart mit Variante umbauen; Kap. 5 Verbindungen einfach, Satzreihe, Satzgefüge. Sätze bauen als Modus bauen von SatzKarten. Nebensatz ist eine Karte des Hauptsatzes. Kern-Erweiterungen in der Kopie bauen und melden (erst, Imperativ, Fragewörter, Nebensatz vorn, trennbare Verben, Adverbiale als Akk.-Nominalgruppe und Adjektiv, Präpositionalattribut, Karte.stellungen); Perfekt nicht: kommt aus E03 (SatzbaukastenZeitformen.ts), bis dahin trennbare Verben. Genitivobjekt nur bedürfen, gedenken, nur erkennen. leider und gern meiden. Prädikativ und Präpositionalobjekt meiden.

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

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator für den Creator, 2026-12-13: Ja. Props modus, rollen, plaene, Daten-Props, texte; Satz aus generate. einheit: wort | karte mit Standard karte, Kern-check bleibt. Musterseite proben/umstellprobe passt. Vorschau hängt gerade an Pages; trotzdem mit PR-Link melden.

### Content method

**Bausteine der App**
- `Satzbaukasten.ts` (K-15): Kopie aus lernapps/deutsch-wortarten@work mit Herkunft im Dateikopf, Daten
  `src/data/*.yaml` (nomen, verben, adjektive, adverbien, praepositionen, konjunktionen, meldungen) kopiert und
  ergänzt; eigene Baupläne in `src/data/bauplaene.yaml`. Erweiterungen hier (vom Orchestrator freigegeben, gelten
  danach als Kern): `verbstellung: erst`, Imperativ, Fragewörter (Ergänzungsfrage), Nebensatz vorn (`verbunden` mit
  Reihenfolge), trennbare Verben (Prädikatsrest am Ende), Adverbiale als Nominalgruppe im Akkusativ („jeden Morgen“)
  und als Adjektiv („laut“), Präpositionalattribut, `Karte.stellungen` (erlaubte Stellungen für umstellen, erweitern,
  bauen). Perfekt nicht: kommt aus E03 (`SatzbaukastenZeitformen.ts`). Test mit 1000 Seeds je Bauplan.
- `SatzKarten` (K-04, zuerst hier gebaut): `SatzKarten.vue`, `SatzKarten.ts` (verteilt nach `modus`) und je Modus ein
  Hilfsmodul `SatzKarten<Modus>.ts`, damit E04 `zeichen` und E17 `felder` ohne Kernänderung ergänzen. Kernmodi
  `schneiden`, `umstellen`, `rolle`, `ersetzen`, `weglassen`, `erweitern`; dazu `satzart` (erkennen, umbauen; in Kap. 5
  Verbindung einfach/Satzreihe/Satzgefüge) und `bauen` (lose Karten zu einem Satz). Props wie bei WortProbe:
  `modus`, `rollen`, `plaene` (ids der Baupläne), Daten-Props, `texte`; den `Satz` baut `generate` aus dem Seed, weil
  ein YAML-Block keinen gebauten Satz übergeben kann (Abweichung von K-04 „Prop `satz`“, wie bei K-03 entschieden;
  wird gemeldet). Prüft gegen Rolle, Pflicht und Stellungen aus dem `Satz`. Kann nicht: freie Sätze des Kindes,
  Präpositionalobjekte, Prädikativ.
- `WortProbe` (K-03): Kopie aus E01, nur Probe `konjugation` (Kap. 3).
- Warum Komponenten (`prefer-built-in-block`): Karten verschieben, schneiden und Rollen geben kann kein Block; die
  Sätze müssen aus dem Satzbaukasten kommen, damit die Lösung feststeht.
- Pflichtübung je Seite: eine oder zwei feste Fragen (single-choice, multiple-choice, true-false, matching, ordering)
  zur Probe oder zum typischen Fehler, mit `info` je Option. Je Seite mindestens vier Übungen
  (`explainer-interaction`): zwei bis drei SatzKarten-Blöcke und eine bis zwei Fragen, nicht alle von einer Art.
- Figuren: das Kartenmodell selbst (Komponente) und statische Kartenreihen als Tabelle (Karte | Karte | …) für Lesende
  ohne JavaScript; keine Bilder.

**Muster (exercise-patterns)**
- Erkennen (zuordnen): `rolle`, `satzart`, Schluss der WortProbe.
- Ordnen: `umstellen`, `bauen`, `erweitern` (Stelle finden).
- Zerlegen: `schneiden` (Grenzen setzen).
- Entscheiden mit Grund: `weglassen`, `ersetzen`; feste Frage mit `info` je Option.
- Falsche Antwort: `reason` nennt Karte, Probe und die Frage, die das Kind stellen soll (Issue „Falsche Antwort“; K-03
  „Rückmeldung“: nicht das Ergebnis, das zeigt „Lösung zeigen“).

**Je Seite (Engagement):** Einstieg = erste Kartenaufgabe vor der Erklärung; Wechsel = schieben/lesen/fragen; Lohn =
ein Werkzeug (Probe) oder eine Rolle mehr; Geschichte = keine (Prämisse 3), absurde Sätze zur Auflockerung; jedes
Kapitel endet mit „Rückblick“ (was das Modell jetzt kann).
- satzarten/pfosten: Einstieg Karte nach vorn holen – was bleibt fest? Pfosten = gebeugtes Verb; satzart erkennen
  (nur Aussage vs. andere); Frage „Welche Karte ist der Pfosten?“.
- satzarten/fragen-und-aufforderungen: Einstieg drei Sätze gleicher Wörter; satzart erkennen (vier Antworten);
  matching Satz → Satzart.
- satzarten/umbauen: satzart umbauen; Merke Bitte als Frage; true-false Grenzfälle; Rückblick Kap. 1.
- proben/umstellprobe (Muster): Einstieg umstellen; Erklärung Satzglied = was zusammen wandert; umstellen mit
  langen Gliedern; single-choice zerrissene Karte.
- proben/satzglieder-schneiden: schneiden; multiple-choice Grenzen.
- proben/ersatzprobe: ersetzen (Pronomen, Fragewort); matching Karte → Fragewort.
- proben/weglassprobe: weglassen (frei/Pflicht); true-false absurder Satz.
- proben/erweiterungsprobe: erweitern; ordering; Rückblick: vier Proben als Werkzeugkasten.
- subjekt-praedikat/wiederholung: recap verb-konjugieren (Personalform, Infinitiv), höchstens zwei Fragen.
- subjekt-praedikat/praedikat: WortProbe konjugation; rolle (nur Prädikat); single-choice Infinitiv vs. Personalform.
- subjekt-praedikat/subjekt: rolle Subjekt+Prädikat; Subjekt nicht vorn; single-choice „Subjekt = erste Karte?“.
- subjekt-praedikat/uebereinstimmung: Übereinstimmungsprobe (Plural setzen, Pfosten ändert sich); rolle;
  multiple-choice.
- subjekt-praedikat/mehrteilig: trennbare Verben, Pfosten + Rest am Ende; rolle; true-false; Rückblick Kap. 3.
- objekte-adverbiale/wiederholung: recap kasus (vier Fragen).
- objekte-adverbiale/akkusativ-dativ: rolle mit Akk./Dat.; ersetzen (ihn/ihm); matching Frage → Objekt.
- objekte-adverbiale/genitivobjekt: rolle (bedürfen, gedenken); single-choice „Wessen?“.
- objekte-adverbiale/adverbiale: rolle mit vier Adverbialen; matching Frage → Adverbiale.
- objekte-adverbiale/objekt-oder-adverbiale: weglassen; rolle gemischt; Merke „jeden Morgen“; true-false;
  Rückblick Kap. 4.
- teilsaetze/wiederholung: recap konjunktionen (neben- und unterordnend).
- teilsaetze/pfosten-zaehlen: rolle mit Nebensatz-Karte; satzart Verbindung; single-choice „Komma = Nebensatz?“.
- teilsaetze/satzreihe-satzgefuege: satzart Verbindung; matching; multiple-choice „denn“/„weil“.
- teilsaetze/verbinden: bauen (zwei Teilsätze + Konjunktion); ordering.
- teilsaetze/nebensatz-umstellen: umstellen mit Nebensatz-Karte vorn/hinten/Mitte; true-false; Rückblick Kap. 5.
- attribute/wiederholung: recap adjektiv-und-steigerung, pronomen (Relativpronomen).
- attribute/attribute-finden: umstellen (Attribut wandert mit); rolle Attribut (Unterkarte); matching Attributart.
- attribute/attribute-ergaenzen: erweitern (Unterkarte an ein Nomen); single-choice Präpositionalattribut vs.
  Adverbiale (Umstellprobe).
- attribute/relativsatz: rolle (Relativsatz an Nomen, Pfeil); multiple-choice Genus/Numerus.
- attribute/relativsatz-bilden: bauen (Relativsatz an Nomen hängen); single-choice „das“ Artikel/Relativpronomen;
  Rückblick der App: das ganze Kartenmodell.

**Später ergänzen:** ein neuer Bauplan in `src/data/bauplaene.yaml` und in die Liste des Tests; ein neues Wort mit
allen Merkmalen in der passenden YAML, am Wörterbuch geprüft; ein neuer Modus als `SatzKarten<Modus>.ts` und eine
Zeile im Verteiler von `SatzKarten.ts`.

<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Satzbaukasten, WortProbe und Daten aus deutsch-wortarten@work kopieren (Herkunft im Dateikopf), Test mit 1000 Seeds grün; zeigt: dieselben Sätze wie E01
- [x] SatzKarten (K-04) bauen: Vue, Verteiler SatzKarten.ts, Modi umstellen und schneiden als SatzKarten<Modus>.ts, Test; Bauplan proben-einfach mit Karte.stellungen; zeigt: Karte antippen, Ziel antippen, Knöpfe, Pfeiltasten, Live-Region
- [x] Musterseite proben/umstellprobe mit app.yaml und chapter.yaml Kapitel 2: Einstieg, Erklärung, Merke, Übung (SatzKarten umstellen und schneiden, feste Fragen); zeigt: Größe gzip gemessen, lernapps check grün
<!-- tasks: pattern (3 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [x] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
      Creator: Orchestrator für den Creator, 2026-12-13: Fachlich und didaktisch gut. Die übrigen 26 Seiten dürfen dem Muster folgen. Aussehen und Ton prüft der Mensch bei der Freigabe. SatzKartenKern.ts stabil halten (E04 kopiert von work), neue Modi als eigene Module.
- [x] Kapitel 2 fertig: Modi ersetzen, weglassen, erweitern; Seiten satzglieder-schneiden, ersatzprobe, weglassprobe, erweiterungsprobe; zeigt: alle vier Proben
- [x] Kapitel 1: Satzbaukasten verbstellung erst, Imperativ, Fragewörter; Modus satzart (erkennen, umbauen); Seiten pfosten, fragen-und-aufforderungen, umbauen; Erweiterung an Orchestrator melden
- [x] Kapitel 3: trennbare Verben im Satzbaukasten; Modus rolle; WortProbe konjugation; Wiederholung verb-konjugieren; Seiten praedikat, subjekt, uebereinstimmung, mehrteilig
- [x] Kapitel 4: Verben bedürfen, gedenken; Adverbiale als Akk.-Nominalgruppe und Adjektiv; Wiederholung kasus; Seiten akkusativ-dativ, genitivobjekt, adverbiale, objekt-oder-adverbiale
- [x] Kapitel 5: Nebensatz vorn und in der Mitte (verbunden mit Reihenfolge), satzart Verbindung, Modus bauen; Wiederholung konjunktionen; Seiten pfosten-zaehlen, satzreihe-satzgefuege, verbinden, nebensatz-umstellen
- [x] Kapitel 6: Präpositionalattribut, Unterkarten, Relativsatz-Karte mit Pfeil nach Prüfen; Wiederholung adjektiv-und-steigerung und pronomen; Seiten attribute-finden, attribute-ergaenzen, relativsatz, relativsatz-bilden
- [x] Startseite, Glossar und Rückblicke; alle Erweiterungen von K-04 und K-15 an den Orchestrator melden
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [x] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [x] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
      Creator: Freigabe des Menschen (über den Orchestrator): Deine App darf online gehen.
- [x] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [x] (skipped: Den Katalogeintrag legt der Orchestrator in lernapps/apps an; die Felder habe ich ihm gemeldet.) Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [x] Fill the retrospective.
- [x] (skipped: Der Orchestrator will auf main nur den Squash-Commit; der Plan bleibt auf work.) Commit this plan on `main` and push it: the listing check and the review read it there.
- [x] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
      Creator: Orchestrator: Den Katalogeintrag legt der Orchestrator in lernapps/apps an; neuer Auftrag: Fable-Prüfung der veröffentlichten App.
- [x] (skipped: Der Orchestrator will auf main nur den Squash-Commit; der Plan bleibt auf work und kommt mit dem nächsten PR nach main.) If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

### Phases reached

Commit. Checkpoints passiert: Recherche, Plan, Musterseite (Zwischenstand), Veröffentlichen (Freigabe über den
Orchestrator). Online unter https://lernapps.net/deutsch-saetze-bauen/ (main 1b33f21). Den Katalogeintrag macht der
Orchestrator.

### Creator turns after the plan

Der Mensch sprach über den Orchestrator. Nach der Bestätigung des Plans kamen 1 Nachricht des Menschen
(„Weiter“) und 8 Nachrichten des Orchestrators:
- Freigabe der Musterseite
- Kern stabil halten
- Fund aus E04: Wer-Fragen im Plural
- Fund aus E04: Zurücksetzen beim Prüfen (zweimal)
- Freigabe des Menschen
- Merge übernimmt der Orchestrator
- Merge erledigt
Dazu kamen 2 Antworten auf Fachfragen vor der Musterseite (Modus bauen, Genitivobjekt).

### Where I had to guess

- Suchbegriffe für den Eintrag („Finding the app“): geraten, an den Orchestrator gemeldet.
- Selbsteinschätzung: je Kapitel zwei Kernseiten. Damit sind es 24 Aufgaben, etwas über den empfohlenen 15–20.
- Erweiterungsprobe: Die Stelle ganz am Ende gilt jetzt als richtig. K-04 hatte sie als falsch vorgesehen; die
  Prüfungen zeigten, dass sie grammatisch richtig ist.
- Prop `runde` (eigene Satzfolge je Block): selbst entschieden, dem Orchestrator gemeldet.
- fitness.thirdParty im Eintrag: offen gelassen, weil ungeprüft, ob der KI-Tutor erst nach einem Klick einen Server
  aufruft.
- Der Squash-Merge war in dieser Sitzung nicht erlaubt. Der Orchestrator hat ihn mit meiner Nachricht gemacht.
