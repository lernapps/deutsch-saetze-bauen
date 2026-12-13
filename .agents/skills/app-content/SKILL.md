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

- Seite: Abschnitte mit festen ids in dieser Reihenfolge, Titel passend zur Seite:
  1. `einstieg`: ein Satz, was du danach kannst, dann sofort eine SatzKarten-Aufgabe (vor der Erklärung).
  2. `erklaerung`: höchstens zwei Textblöcke, eine Definition, ein Beispiel als Tabelle mit Kartengrenzen.
  3. `merke`: ein `note` „Merke“ mit dem typischen Fehler der Seite.
  4. `uebung`: zwei SatzKarten-Blöcke (vom Erkennen zum Anwenden) und eine bis zwei feste Fragen mit `info` je
     Option (Pflichtübung, Regeln Nachtrag 2). Mindestens vier Übungen je Seite, nicht alle einer Art.
  5. `rueckblick` (nur letzte Seite eines Kapitels): was das Kartenmodell jetzt kann, was als Nächstes kommt.
- Wiederholungsseite: `recap: deutsch/<id>`, kein `competencies`, höchstens zwei Fragen, nur Wiederholtes.
- Länge: höchstens 350 Wörter Lesetext und 350 in Aufgaben je Seite.
- Keine Geschichte, keine Figuren (Prämisse 3 des Epics). Die Sätze sind generiert, meist alltagsnah, manchmal absurd
  („Am Montag schenkt der Pinguin dem Kaktus einen Wollschal.“). Der Text sagt einmal (Startseite, Kap. 2), dass die
  Proben den Bau prüfen, nicht den Sinn.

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
- Glossar (`definition`-Blöcke): Satzglied, Pfosten, Prädikat, Subjekt, Objekt, Adverbiale, Attribut, Umstellprobe,
  Ersatzprobe, Weglassprobe, Erweiterungsprobe, Satzart, Hauptsatz, Nebensatz, Satzreihe, Satzgefüge, Relativsatz.

## Exercise patterns

Alle generierten Aufgaben kommen aus der Komponente `SatzKarten` (K-04) oder `WortProbe` (K-03); ein `generated`-Block
kann den Satzbaukasten nicht laden.

- **Satzglieder entdecken** (grammatische-proben): `SatzKarten` `modus: umstellen`, `einheit: wort`. Fest: der Bauplan;
  variiert: Satz, gesuchtes Wort. Beispiel `proben/umstellprobe`, Block `umstellen-einstieg`.
- **Grenzen setzen**: `modus: schneiden`.
- **Rolle bestimmen** (Kap. 3–6): `modus: rolle`, Prop `rollen` = die Rollen des Kapitels.
- **Ersetzen / Weglassen / Erweitern**: `modus: ersetzen | weglassen | erweitern`.
- **Satzart erkennen und umbauen** (Kap. 1, Verbindung in Kap. 5): `modus: satzart`.
- **Satz bauen** (Kap. 5, 6): `modus: bauen`.
- **Prädikat finden**: `WortProbe` `probe: konjugation`.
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
   läuft im Test `Satzbaukasten.test.ts` mit 1000 Seeds.
4. Seiten nach „Content structure“, Übungen nach „Exercise patterns“, mit `examples` (accepted, rejected) je
   Komponentenblock.
5. `npx --no -- lernapps check`, dann Commit.
- Neuer Modus von `SatzKarten`: Datei `SatzKarten<Modus>.ts`, eine Zeile im Verteiler `SatzKarten.ts`, Test;
  Meldung an den Orchestrator (K-04).

## Rules learned from mistakes

None yet.
