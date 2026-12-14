# Skizzen: SatzKarten (K-04) und WortProbe in „Sätze bauen“

Farben, Schrift und Knöpfe kommen von der Runtime (`--page-*`), wie im Mockup K-04. „Prüfen“, Rückmeldung und
„Lösung zeigen“ zeichnet die Runtime. Bei 360 px brechen die Karten um. Der Pfosten hat immer einen dicken Rahmen und
fette Schrift; Rollen haben Farbe **und** Rahmenmuster und ein Etikett.

Beispielsatz: „Am Montag schenkt der Pinguin dem Kaktus einen Wollschal.“

## Bedienung, für alle Modi gleich

- Tippen: Karte (oder Wort) antippen → sie ist gewählt (dicker Rahmen, Zeichen „➜“). Dann die Zielstelle antippen
  (zwischen zwei Karten liegen schmale Ablagestellen, die beim Wählen sichtbar werden).
- An der gewählten Karte: Knöpfe „◀ nach vorn“ und „nach hinten ▶“.
- Tastatur: Tab wählt die Karte (Enter/Leertaste), Pfeil links/rechts verschiebt sie, Escape hebt die Wahl auf.
- Ziehen mit Maus oder Finger zusätzlich, nie allein.
- Screenreader: Liste „Satz als Karten“; jede Karte sagt Text und „Karte 3 von 5“, der Pfosten „Pfosten, fest“, nach
  einer Wahl die Rolle. Eine Live-Region liest nach jeder Verschiebung den neuen Satz vor (nicht, ob er richtig ist).

## Modus `umstellen` (Kap. 2 Umstellprobe; Kap. 5 Nebensatz; Kap. 6 Attribut)

Einheit Wort (Kap. 2) oder Karte (Kap. 5, 6), Prop `einheit`.

1. Start: Wortkarten `Am` `Montag` **`schenkt`** `der` `Pinguin` `dem` `Kaktus` `einen` `Wollschal`. Auftrag: „Hol
   ‚Kaktus‘ nach vorn. Was muss mitkommen, damit der Satz stimmt?“
2. Das Kind wählt ein oder mehrere Wörter (Mehrfachwahl, Häkchen) und drückt „Gewählte nach vorn“. Sie springen vor
   den Rest, der Pfosten bleibt an seiner Stelle, also jetzt an zweiter Stelle hinter dem Gewählten.
3. Die Live-Region liest den Satz: „Dem Kaktus schenkt am Montag der Pinguin einen Wollschal.“ (Großschreibung am
   Satzanfang passt die Anzeige an.)
4. „Prüfen“. Falsch (nur „Kaktus“ geholt): „‚Kaktus‘ ist allein nach vorn gewandert, ‚dem‘ blieb hinten. Ein
   Satzglied wandert als Ganzes. Welches Wort gehört noch dazu?“
   Richtig: Die Wörter verschmelzen zu einer Karte (Rahmen um „dem Kaktus“).

## Modus `schneiden` (Kap. 2)

1. Wortreihe; zwischen je zwei Wörtern ein schmaler Knopf „Grenze?“ (Name: „Grenze zwischen ‚Am‘ und ‚Montag‘,
   offen“).
2. Antippen setzt einen senkrechten Strich (Strich **und** Text „|“). Der Pfosten ist schon als eigene Karte
   abgegrenzt.
3. „Prüfen“. Falsch: „Zwischen ‚einen‘ und ‚Wollschal‘ ist keine Grenze: Stell um – ‚Einen Wollschal schenkt …‘. Die
   beiden wandern zusammen.“

## Modus `rolle` (Kap. 3, 4, 5, 6)

1. Karten des Satzes; unter jeder Karte (außer schon bestimmten) eine Schublade mit den Rollen des Kapitels als
   Radiogruppe (Prop `rollen`), z. B. Kap. 3: Subjekt, Prädikat, anderes Satzglied.
2. Gewählte Rolle erscheint als Etikett mit Farbe und Rahmenmuster (Subjekt durchgezogen, Objekt gestrichelt,
   Adverbiale gepunktet, Attribut doppelt).
3. Kap. 6: Unterkarten (Attribut) stehen eingerückt in ihrer Karte; der Relativsatz ist eine Unterkarte mit eigenem
   Pfosten. Nach „Prüfen“ (nur falsch) zeigt ein Pfeil vom Relativpronomen zum Nomen.
4. „Prüfen“. Falsch: „Frag: Wem schenkt der Pinguin etwas? Die Antwort ist ein Satzglied im Dativ.“

## Modus `ersetzen` (Kap. 2, 4)

1. Satz als Karten, eine Karte markiert (Rahmen und fett), darunter Angebote als Radiogruppe: „ihm“, „ihn“, „sie“,
   „wem?“ …
2. Nach der Wahl steht das Angebot an Stelle der Karte; die Live-Region liest den neuen Satz.
3. „Prüfen“. Falsch: „‚ihn‘ passt nicht für ‚dem Kaktus‘: Frag ‚Wem?‘ – dann brauchst du ein Wort im Dativ.“

## Modus `weglassen` (Kap. 2, 4)

1. Karten mit Kästchen „weg“ (Checkbox je Karte; der Pfosten hat keins).
2. Angehakte Karten werden durchgestrichen und blass (Strich **und** Text „(weg)“), die Live-Region liest den Rest.
3. „Prüfen“. Falsch: „Ohne ‚einen Wollschal‘ fehlt etwas: ‚schenken‘ braucht ein Akkusativobjekt.“ Frei wählbare
   Objekte (`dat?`) gelten in beiden Antworten.

## Modus `erweitern` (Kap. 2, 6)

1. Über dem Satz eine neue Karte („mit großer Freude“) oder Unterkarte („grünen“). Zwischen den Karten (bzw. in der
   Nominalgruppe) Ablagestellen als Knöpfe „Stelle 1 … n“.
2. Antippen legt die Karte dorthin; die Live-Region liest den Satz.
3. „Prüfen“ gegen `Karte.stellungen`. Falsch: „Vor ‚schenkt‘ steht schon ‚Am Montag‘. Vor dem Pfosten hat nur ein
   Satzglied Platz.“

## Modus `satzart` (Kap. 1; Kap. 5 als Verbindung)

1. Erkennen: Satz als Karten (ohne Satzzeichen am Ende, damit das Zeichen nichts verrät), darunter Knöpfe
   Aussagesatz · Fragesatz (Entscheidung) · Fragesatz (Ergänzung) · Aufforderungssatz. Kap. 5: Einfacher Satz ·
   Satzreihe · Satzgefüge.
2. Umbauen: Auftrag „Mach daraus eine Entscheidungsfrage.“ Der Pfosten ist hier beweglich (einzige Ausnahme, Text
   sagt es); das Kind stellt ihn an die richtige Stelle. Aufforderung: zusätzlich die Befehlsform aus Angeboten
   („schenk“, „schenkt“, „schenken“).
3. „Prüfen“. Falsch: „Der Pfosten ‚schenkt‘ steht an zweiter Stelle. Teilt der Satz etwas mit, will er etwas wissen,
   oder fordert er auf?“

## Modus `bauen` (Kap. 5, 6)

1. Oben ein Vorrat loser Karten (gemischt), unten eine leere Reihe. Antippen legt eine Karte ans Ende der Reihe,
   erneutes Antippen legt sie zurück; in der Reihe wie bei `umstellen` verschieben.
2. Kap. 5: zwei Teilsätze und eine Konjunktion; Kap. 6: Hauptsatz und Relativsatz-Karten.
3. „Prüfen“: alle Karten benutzt, Pfosten an der richtigen Stelle je Teilsatz, keine Karte zerrissen, übrige
   Reihenfolge aus `stellungen`. Falsch: „Nach ‚weil‘ steht der Pfosten am Ende des Teilsatzes.“

## WortProbe `konjugation` (Kap. 3), Kopie aus E01, wie im Mockup K-03

1 · Probe „ich ___“ mit Angeboten, 2 · Schluss „Verb / kein Verb“. Dann in `rolle` der Pfosten = Prädikat.

## Ohne JavaScript

`describe` schreibt den Satz mit Kartengrenzen („Am Montag | schenkt | der Pinguin | …“) und die Lösung als Liste.
