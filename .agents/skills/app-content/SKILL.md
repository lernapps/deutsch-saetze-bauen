---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

„Sätze bauen“: ein Explainer (Format 2, `strand: deutsch/sprache`) im Epic „Explainer Deutsch“ (lernapps/apps#488),
Auftrag lernapps/apps#1478 (E02). Gemeinsame Konzepte K-03, K-04, K-15: Branch `konzepte/deutsch` von
lernapps/app-templates, `docs/konzepte/`. Die Regeln des Epics (`docs/konzepte/epic/regeln.md` dort) gehen vor.

## Curriculum

- Deutsch als Muttersprache, Gymnasium, Richtstufe 5-6 (nur intern; Titel und Texte nennen keine Klassenstufe,
  Regeln Nachtrag 1).
- Orientierung: die Lernlandkarte Deutsch (https://lernapps.net/apps/map/deutsch.json) und ihre Recherche
  (`.vibe/research-deutsch.md` in lernapps/apps, Zeilen 228–236): KMK-Bildungsstandards Deutsch ESA/MSA i. d. F.
  23.06.2022, Kap. 4.5, S. 41 f.; HE G9 5.3/6.3; BY LehrplanPLUS D5/D6 4.2; NRW KLP 2019 E IF1. Alle stimmen für 5-6.
- Kein Material des Creators. Der Auftrag (Issue #1478) legt Kapitel und Didaktik fest.

## Competencies

Alle aus dem Strang `deutsch/sprache` der Karte, Wortlaut der Karte. Mehrere Seiten je Baustein.

| Kap. | Ordner | id | „Ich kann …“ | Seiten |
|---|---|---|---|---|
| 1 | `satzarten` | satzarten | Aussage-, Frage- und Aufforderungssätze unterscheiden. | pfosten, fragen-und-aufforderungen, umbauen |
| 2 | `proben` | grammatische-proben | mit Umstell-, Ersatz-, Weglass- und Erweiterungsprobe Sätze untersuchen. | umstellprobe, satzglieder-schneiden, ersatzprobe, weglassprobe, erweiterungsprobe |
| 3 | `subjekt-praedikat` | subjekt-und-praedikat | in einem Satz Subjekt und Prädikat bestimmen. | wiederholung (recap verb-konjugieren), praedikat, subjekt, uebereinstimmung, mehrteilig |
| 4 | `objekte-adverbiale` | objekte | Akkusativ-, Dativ- und Genitivobjekt bestimmen. | wiederholung (recap kasus), akkusativ-dativ, genitivobjekt |
| 4 | | adverbiale | adverbiale Bestimmungen der Zeit, des Ortes, der Art und Weise und des Grundes bestimmen. | adverbiale, objekt-oder-adverbiale |
| 5 | `teilsaetze` | hauptsatz-und-nebensatz | Hauptsätze und Nebensätze an der Stellung des Verbs unterscheiden. | wiederholung (recap konjunktionen), pfosten-zaehlen |
| 5 | | satzreihe-und-satzgefuege | Satzreihen und Satzgefüge unterscheiden und selbst bilden. | satzreihe-satzgefuege, verbinden, nebensatz-umstellen |
| 6 | `attribute` | attribut | Attribute als Teil eines Satzglieds erkennen, zum Beispiel Adjektiv-, Genitiv- und Präpositionalattribut. | wiederholung (recap adjektiv-und-steigerung, pronomen), attribute-finden, attribute-ergaenzen |
| 6 | | relativsatz | Relativsätze erkennen und mit ihnen ein Nomen genauer beschreiben. | relativsatz, relativsatz-bilden |

Voraussetzungen außerhalb (E01 Wortarten): je eine Wiederholungsseite `wiederholung` am Kapitelanfang, mit `recap`.

## Content structure

Aufbau nach Nachtrag 7 der Epic-Regeln (Vorbild: Kapitel „Wandel“ in lernapps/deutsch-sprache-und-wirkung).

- Seite, in dieser Reihenfolge:
  1. erster Textblock: knüpft an die vorige Seite an und sagt in einem Satz, wozu das Kind das braucht, an einer Lage
     aus seinem Leben. Nicht „Auf dieser Seite lernst du …“.
  2. `einstieg`: ein ausgedachter Fund (Nachricht, Zettel, Satzpaar) als `example` und eine Frage, bei der das Kind
     selbst etwas bemerkt. Kein Fachwort, das erst die Erklärung einführt.
  3. `erklaerung`: ein zusammenhängender Text, der genau diesen Fund erklärt, mit genau einem fett gesetzten
     „**Merke: …**“; eine Tabelle nur, wenn sie mehr zeigt als der Text; die `definition`-Blöcke neuer Fachwörter
     zuletzt. Keine `note` „Merke“, nichts doppelt.
  4. `uebung`: die generierten Blöcke (vom Erkennen zum Anwenden) und feste Fragen, mindestens vier Übungen, nicht
     alle einer Art. Feste Fragen verlangen den Grund („…, weil …“), nicht nur ein Etikett. Kein Arbeitshinweis
     nennt die Lösung.
  5. `selbst` (nur letzte Seite eines Kapitels): `open-task` mit Lage, Adressat und abgedrucktem `material` (`text`
     oder `table`; `example` geht dort nicht), das mehr verlangt als die Aufgaben davor; 3 bis 4 Prüfpunkte, die den
     Inhalt an diesem Material nennen, mit `source` auf `#erklaerung`; Musterlösung, die genau diese Punkte erfüllt.
  6. `rueckblick` (nur letzte Seite eines Kapitels): was das Kartenmodell jetzt kann, was als Nächstes kommt.
- Wiederholungsseite: erster Absatz mit Anschluss und Wozu; `recap: deutsch/<id>`, kein `competencies`, höchstens
  zwei Fragen, nur Wiederholtes.
- `scope`: in `src/app.yaml` (`text`, `out`) und auf jeder Seite (die Runtime verlangt es, sobald es ein `open-task`
  gibt). Fließtext: Regel oder Probe der Seite, ein Beispielsatz der Seite, der typische Fehler. Eine neue Seite
  braucht ihren `scope`, eine geänderte Seite einen angepassten.
- Länge: höchstens 350 Wörter Lesetext und 350 in Aufgaben je Seite.
- Keine durchgehende Geschichte, keine wiederkehrenden Figuren; Fund und Lage spielen je Seite für sich. Die
  Übungssätze sind generiert, meist alltagsnah, manchmal absurd („Am Montag schenkt der Pinguin dem Kaktus einen
  Wollschal.“). Der Text sagt einmal (Startseite), dass die Proben den Bau prüfen, nicht den Sinn.

## Terminology

- Anrede „du“, einfache Sprache (kurze Sätze, ein Gedanke je Satz).
- Fachwörter wie in den KMK-Fachausdrücken (Regeln 2): Subjekt, Prädikat, Objekt (Akkusativ-, Dativ-,
  Genitivobjekt), adverbiale Bestimmung (kurz: Adverbiale) der Zeit, des Ortes, der Art und Weise, des Grundes;
  Attribut (Adjektiv-, Genitiv-, Präpositionalattribut) als Satzgliedteil; Hauptsatz, Nebensatz, Satzreihe,
  Satzgefüge, Relativsatz, Relativpronomen; Aussagesatz, Fragesatz (Entscheidungsfrage, Ergänzungsfrage),
  Aufforderungssatz; Umstellprobe, Ersatzprobe, Weglassprobe, Erweiterungsprobe, Konjugationsprobe.
- Modellwörter (K-04): **Karte** (ein Satzglied), **Pfosten** (das gebeugte Verb, fest), **Unterkarte** (Attribut),
  **Rest des Prädikats** (Verbteil am Satzende).
- Das Prädikat ist ein Satzglied (Regeln) und zugleich der Pfosten: „Das Prädikat ist der Pfosten, um den sich die
  anderen Satzglieder ordnen.“ (VGGF zählt es nicht zu den Satzgliedern; der Text widerspricht dem nicht.)
- Gemieden: Substantiv, Satzaussage/Satzgegenstand ohne Fachwort, Präpositionalobjekt und Prädikativ (nicht in diesem
  Explainer), Klassenstufen.
- Glossar (`definition`-Blöcke, je Begriff genau einer, auf der Seite, die ihn einführt): Pfosten, Aussagesatz,
  Entscheidungsfrage (`satzarten/pfosten`); Ergänzungsfrage, Aufforderungssatz; Satzglied, Karte, Umstellprobe;
  Ersatzprobe; Weglassprobe; Erweiterungsprobe; Prädikat, Konjugationsprobe; Subjekt; Übereinstimmungsprobe; Objekt;
  Adverbiale; Hauptsatz, Nebensatz; Satzreihe, Satzgefüge; Attribut; Relativsatz, Relativpronomen.

## Exercise patterns

Alle generierten Aufgaben kommen aus der Komponente `SatzKarten` (K-04) oder `WortProbe` (K-03); ein `generated`-Block
kann den Satzbaukasten nicht laden. Jeder Modus steht in `src/components/SatzKarten<Modus>.ts`, der Verteiler ist
`SatzKarten.ts`, gemeinsame Teile in `SatzKartenKern.ts` (stabil halten, E04 kopiert ihn).

| Modus (Prop `modus`) | weitere Props | Was das Kind tut | Seiten |
|---|---|---|---|
| `umstellen` | `einheit: wort\|karte`, `nebensatz: karte` | ein Wort oder eine Karte vor den Pfosten ziehen | proben/umstellprobe, attribute/attribute-finden, teilsaetze/nebensatz-umstellen |
| `schneiden` | | Kartengrenzen setzen | proben/satzglieder-schneiden |
| `ersetzen` | `ersatz: pronomen\|fragewort\|verbform` | für die markierte Karte das passende Pronomen oder Fragewort wählen; `verbform`: der Pfosten ist eine Lücke, das Kind wählt Singular- oder Pluralform passend zum Subjekt (Übereinstimmungsprobe) | proben/ersatzprobe, objekte-adverbiale/akkusativ-dativ, genitivobjekt, subjekt-praedikat/uebereinstimmung |
| `weglassen` | | Karten weglassen, bis der Satz gerade noch stimmt | proben/weglassprobe, objekte-adverbiale/objekt-oder-adverbiale |
| `erweitern` | `mehrteilig` | eine neue Zeit- oder Ortskarte an eine erlaubte Stelle legen; mit `mehrteilig` nicht hinter den Rest des Prädikats | proben/erweiterungsprobe, subjekt-praedikat/mehrteilig |
| `satzart` | `variante: erkennen\|umbauen\|verbindung`, `arten` | Satzart erkennen; aus drei Fassungen die richtige wählen; Satzreihe/Satzgefüge erkennen | satzarten/*, teilsaetze/satzreihe-satzgefuege |
| `rolle` | `rollen`, `mehrteilig: trennbar\|perfekt\|beide`, `angabe: zeit-akk\|art` | Karten Rollen zuordnen | subjekt-praedikat/*, objekte-adverbiale/* |
| `pfosten` | `mehrteilig` | alle gebeugten Verben eines Satzes antippen (zwei Pfosten: zwei Teilsätze); mit `mehrteilig` steht ein nicht gebeugter Rest im Satz | teilsaetze/pfosten-zaehlen |
| `bauen` | `stelle: vorn\|mitte\|wechselnd` | aus Karten einen Satz legen (Regeln statt einer Lösung); `stelle` verlangt die Stelle des Nebensatzes | teilsaetze/verbinden, nebensatz-umstellen, attribute/relativsatz-bilden |
| `attribut` | `variante: markieren\|ergaenzen\|relativpronomen`, `praep` | Unterkarten markieren, Attribut einsetzen, Relativpronomen wählen | attribute/* |

- `zeichen` (E04) und `felder` (E17) sind nicht gebaut; der Verteiler hat für sie Platz.
- `pfosten: verdeckt` (nur Anzeige, `rolle` und `satzart`): Der Pfosten ist erst nach „Prüfen“ markiert, ein Hinweis
  sagt, wie das Kind ihn findet. So in allen Rollen-Übungen und in den Satzart-Übungen nach dem Einstieg.
- `runde`: jeder Block hat eine eigene Nummer (1–48), damit keine zwei Blöcke dieselben Sätze zeigen.
- **Prädikat finden**: `WortProbe` `probe: konjugation` (subjekt-praedikat/praedikat).
- Satzbaukasten (K-15): Kern `Satzbaukasten.ts`, `Wortarten.ts` und `WortProbe` aus E01 (Kopfzeile nennt den Commit;
  im Kern mit „E02“ markiert: Verbfeld `ohne`, Wechselpräposition ohne Verb der Lage nur mit Orten, Genitivattribut
  nur von Menschen). Erweiterungen nur als eigene Module, die den Satz über `zusammen`/`teileVon` neu bauen:
  `SatzbaukastenSatzarten.ts` (Fragen, Aufforderung), `SatzbaukastenNebensatz.ts` (Stellung des Nebensatzes),
  `SatzbaukastenTrennbar.ts` (Partikel am Ende), `SatzbaukastenAngaben.ts` (Zeit im Akkusativ, Art und Weise),
  `SatzbaukastenAttribute.ts` (Attribute finden, Präpositionalattribut), `SatzbaukastenZeitformen.ts` (Perfekt, aus E03).
- Baupläne für wechselnde Stellen: `weglassen-*-mitte` (freie Angabe in der Mitte), `rollen-objekte-vorn`,
  `rollen-dativ-vorn`, `rollen-adverbiale-mitte`, `erweitern-objekt-vorn`, Relativpronomen im Dativ
  `relativsatz-dativ` mit `relativ-dat-teil`. Teil-Baupläne heißen `…-teil` (der Kerntest baut sie nicht allein).
- `absurd: 0.05` (Teilsätze 0.03) in jedem Bauplan (Standard 0.15): Absurde Sätze bleiben die Ausnahme.
- Alltagsnähe (höchstens etwa jeder siebte Satz schräg): Verben nennen nur Subjekte und Sachgruppen, die alltagsnah
  passen; einzelne Nomen schließt `ohne` aus (kein „fängt ein Klavier“). Sachgruppen `getraenk`, `anlass` (nach
  „während“, „nach“, „seit“) und `himmel` (nicht nach „wegen“, „trotz“). Satzreihe und Satzgefüge bauen aus
  `teil-kurz` und `teil-neben` (nur Menschen, alltägliche Tätigkeiten). Geprüft im Test „Stichproben“ in
  `Satzbaukasten.test.ts`; nach neuen Wörtern zusätzlich 40 Sätze lesen.
- Eindeutigkeit: Eine Aufgabe darf nur eine richtige Lösung haben. `satzDerAufgabe` würfelt neu (Seed + k·7919), bis
  die Filter `nomAkkMehrdeutig`, `nomAkkIrgendwo` (Subjekt und Akkusativobjekt sehen gleich aus) und `genDatMehrdeutig`
  („der“/„einer“ als Genitiv oder Dativ, gleiches Nomen doppelt) nichts finden.
- **Entscheiden mit Grund** (Pflichtübung): feste `single-choice`, `multiple-choice`, `true-false`, `matching` oder
  `ordering` zum typischen Fehler, mit `info` je Option.
- Daten: Wortlisten `src/data/{nomen,verben,adjektive,adverbien,praepositionen,konjunktionen}.yaml`, Baupläne
  `src/data/bauplaene.yaml`, Texte und `reason`-Vorlagen `src/data/meldungen.yaml`. Jeder Block reicht sie als
  Daten-Props durch (`nomen: { data: nomen }` …, `texte: { data: meldungen }`), dazu `plaene: [<ids>]`.
- Rückmeldung: `reason` nennt Karte, Probe und die Frage, die das Kind stellen soll, nicht die Lösung (die zeigt
  „Lösung zeigen“).

## Figures

- Die Figur ist das Kartenmodell (Komponente). Pfosten: dicker Rahmen und fett. Rollen: Farbe **und** Rahmenmuster
  (Subjekt durchgezogen, Objekt gestrichelt, Adverbiale gepunktet, Attribut doppelt) und Etikett. Nie nur Farbe.
- Statische Beispiele als `table`: eine Zeile je Fassung, Kartengrenzen als „|“, Pfosten fett.
- Keine Bilder. Alles Eigenes, keine Lizenzfragen.

## Sources

- Lernlandkarte Deutsch und ihre Recherche (oben, Curriculum).
- VGGF, https://grammis.ids-mannheim.de/vggf, Einträge 2252–2281 (Satzglied, Prädikat, Satzart, Objekt, Adverbial,
  Attribut, Prädikativ, Valenz, Haupt-/Nebensatz, Satzreihe, Satzgefüge), geöffnet am 2026-12-13.
- Amtliches Regelwerk (rechtschreibrat.com) für die Schreibung der Beispielsätze.
- Wörter: Wiktionary und grammis-Wörterbuch zur Verbvalenz für Valenz und Formen jedes neuen Verbs.
- Wortlisten und Kern von E01 (lernapps/deutsch-wortarten), dort am Wörterbuch geprüft.

## Adding a chapter or round

1. Baustein auf der Karte suchen (`deutsch/sprache`), id und „Ich kann …“ übernehmen; fehlt einer: Issue in
   lernapps/apps, nicht erfinden.
2. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `src/app.yaml` unter `chapters` eintragen; braucht das Kapitel
   etwas von außen, eine Seite `wiederholung.yaml` mit `recap`.
3. Baupläne in `src/data/bauplaene.yaml` ergänzen, neue Wörter mit allen Merkmalen in den Wortlisten; jeder Bauplan
   läuft im Test `Satzbaukasten.test.ts` mit 1000 Seeds. Ein neues Feld in den Wortlisten auch in der passenden Prop
   von `SatzKarten.vue` deklarieren, sonst schneidet der Build es still weg.
4. Seiten nach „Content structure“, Übungen nach „Exercise patterns“, mit `examples` (accepted, rejected) je
   Komponentenblock. Nach jeder Änderung an Daten oder Bauplänen die `examples` neu ausrechnen (Seed 1); ein
   veraltetes Beispiel lässt den Build scheitern. Jeder neue Fall kommt in `FAELLE` von `SatzKarten.test.ts`
   (300 Seeds).
5. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. Bisher
   je Kapitel zwei Seiten (Kapitel 3: vier) mit je einem SatzKarten-Block der Übung, zweimal gelistet (jede Nennung
   zieht einen eigenen Satz).
6. `npx --no -- lernapps check`, dann Commit.
- Neuer Modus von `SatzKarten`: Datei `SatzKarten<Modus>.ts`, eine Zeile im Verteiler `SatzKarten.ts`, Test;
  Meldung an den Orchestrator (K-04).

## Rules learned from mistakes

- „Du leihst mir dein Rad?“ ist kein Fehler: eine Nachfrage im Bau der Aussage. Nicht „falsch“ nennen; falsch ist
  nur, sie als Entscheidungsfrage mit Pfosten vorn auszugeben.
- Gleich aussehende Fälle machen eine richtige Antwort „falsch“: Subjekt und Akkusativobjekt im Femininum/Neutrum,
  „der“/„einer“ als Genitiv oder Dativ, Plural nach „während/wegen/trotz“. Baupläne dann im Singular halten oder
  filtern (siehe Eindeutigkeit).
- Ein Relativsatz-Bauplan mit beliebigen Verben ergibt zu viele ungewollt unsinnige Sätze (Grenze im Kerntest 30 %):
  `verb.ids` auf Verben mit belebtem Objekt beschränken, Bezugsnomen `gruppe: [person, tier]`.
- „leider“ ist ein Kommentaradverb, keine Art und Weise; „gern“ ebenfalls meiden.
- Das Prädikat ist ein Satzglied, das beim Umstellen nie wandert: so im Text sagen, sonst denken Kinder, der Pfosten sei
  kein Satzglied (Lernprüfung der Musterseite).
- Die Wahl des Kindes leert nur `watch(() => props.seed, …)`, nie `watch(task, …)`: Sonst kann „Prüfen“ die Antwort
  löschen (Fund aus E04, Regel im README der Konzepte). `generate` liest kein `checked`.
- Auswahl nie mit „✓“ markieren (Rahmen oder „➜“); `reason` verrät die Lösung nicht, auch keine Anzeige nach falschem
  „Prüfen“ (der Pfeil Relativpronomen → Nomen erscheint erst nach richtiger Antwort).
- `bauen` prüft den Bau, nicht die Zugehörigkeit: Karten mit gleichem Tauschschlüssel (Rolle, Fall, Numerus, Person)
  dürfen den Teilsatz wechseln („Ein Bett rollt und das Fahrrad spielt.“ ist richtig). Fund der Fable-Prüfung.
- Eine Übung darf nicht an Stelle, Rahmen oder Wortlaut lösbar sein (Fable-Prüfung): Baupläne mit wechselnder Stelle
  mischen, den Pfosten verdecken, wo er gesucht wird, gleich viele glaubhafte Angebote.
- In YAML-Flow-Maps (`- { text: …, source: … }`) Texte mit Komma immer in Anführungszeichen, sonst zerfällt der Text in
  Schlüssel und die Seite passt nicht zum Schema.
- Offen und gemeldet (K-15): Die Verbindung zweier Teilsätze prüft keinen Sinn („obwohl“ wirkt manchmal schief), ebenso
  Zeit- und Grundangaben mit Genitiv („Während eines Spieles wirft …“). Ein Relativsatz
  hängt nur an der letzten Karte; die Rolle einer Präpositionalgruppe folgt aus der Präposition.
