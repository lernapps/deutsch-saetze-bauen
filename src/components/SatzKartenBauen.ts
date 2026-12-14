// K-04 Satzglied-Karten, Modus `bauen` (Sätze selbst bauen; offener Punkt 2 von K-04, mit dem Orchestrator entschieden
// 2026-12-13). Zuerst gebaut in lernapps/deutsch-saetze-bauen (src/components/SatzKartenBauen.ts). Kopien nennen diese
// Herkunft.
//
// Aufgabe: die Karten eines Satzes aus zwei Teilsätzen, gemischt. Das Kind legt sie in eine Reihe. Antwort: die Karten
// in der gelegten Reihenfolge. check prüft den Bau, nicht eine feste Lösung:
// - alle Karten benutzt, jede Karte einmal;
// - Satzreihe: die beiden Hauptsätze in beliebiger Reihenfolge, die Konjunktion zwischen ihnen; in jedem Hauptsatz
//   genau eine Karte vor dem Pfosten (die Konjunktion zählt nicht mit);
// - Satzgefüge: Nebensatz am Stück, mit der Konjunktion vorn und dem Pfosten am Ende: vor dem Hauptsatz (dann folgt
//   dessen Pfosten direkt), hinter ihm oder mitten in ihm hinter seinem Pfosten; im Hauptsatz sonst genau eine Karte
//   vor dem Pfosten.
// - Relativsatz (Kapitel 6): wie ein Nebensatz, mit dem Relativpronomen vorn, direkt hinter dem Nomen, auf das er sich
//   bezieht, auch vor dem Pfosten des Hauptsatzes („Den Hund, der schläft, malt der Opa.“).
// Die übrige Reihenfolge prüft check nicht; Sätze, in denen sie den Sinn ändert (Nominativ und Akkusativ gleich),
// meidet der Generator.
import { mische } from "./Wortarten.ts";
import { genDatMehrdeutig, type Props, satzDerAufgabe, t } from "./SatzKartenKern.ts";
import { type Gefuege, gefuege, nomAkkIrgendwo, verbindungVon } from "./SatzKartenTeilsaetze.ts";

export interface Aufgabe extends Gefuege {
  modus: "bauen";
  einheit: "karte";
  auftrag: string;
  absurd: boolean;
  verbindung: "satzreihe" | "satzgefuege";
  /** Die Karten gemischt, so wie sie im Vorrat liegen. */
  vorrat: number[];
  /** Die Reihenfolge des Generators (eine richtige Lösung). */
  loesung: number[];
  /** Relativsatz statt Nebensatz mit Konjunktion. */
  relativ: boolean;
  /** Relativsatz: die Karte mit dem Nomen, auf das er sich bezieht. */
  bezugKarte: number;
}
export type Antwort = number[];

export function generate(seed: number, d: Props): Aufgabe {
  const satz = satzDerAufgabe(seed, d, (s) => s.teilsaetze.length === 2 && !nomAkkIrgendwo(s) && !genDatMehrdeutig(s));
  const g = gefuege(satz, "karte");
  // ohne Komma in den Karten: Das Kind baut den Satz, die Zeichen sind nicht gefragt
  const einheiten = g.einheiten.map((e) => ({
    ...e,
    text: e.text.replace(/,$/, ""),
    gross: e.gross.replace(/,$/, ""),
  }));
  const loesung = g.karten.map((_, i) => i);
  const vorrat = mische(loesung, seed);
  const verbindung = verbindungVon(satz) === "satzgefuege" ? "satzgefuege" : "satzreihe";
  const relativ = satz.teilsaetze[1]?.bezug !== undefined;
  const bezugKarte = relativ ? (satz.woerter[satz.teilsaetze[1]?.bezug ?? -1]?.karte ?? -1) : -1;
  const auftrag = t(d, relativ ? "sk.auftrag.bauen.relativ" : `sk.auftrag.bauen.${verbindung}`);
  return {
    modus: "bauen",
    einheit: "karte",
    ...g,
    einheiten,
    auftrag,
    absurd: satz.absurd,
    verbindung,
    vorrat,
    loesung,
    relativ,
    bezugKarte,
  };
}

const gueltig = (task: Aufgabe, a: unknown): a is Antwort =>
  Array.isArray(a) && a.length === task.karten.length && task.karten.every((_, i) => a.includes(i));

const istPfosten = (task: Aufgabe, k: number) =>
  task.karten[k]?.einheiten.some((e) => task.pfostenAlle.includes(e)) ?? false;
const istKonj = (task: Aufgabe, k: number) => task.karten[k]?.rolle === "konjunktion";

/** Der erste Fehler im Bau, als id einer Meldung, oder undefined, wenn alles stimmt. */
function fehler(task: Aufgabe, a: Antwort): string | undefined {
  const ts = (k: number) => task.karten[k]?.teilsatz ?? 0;
  const pos = (k: number | undefined) => a.indexOf(k ?? -1);
  const haupt = a.filter((k) => ts(k) === 0);
  const zweiter = a.filter((k) => ts(k) === 1);
  const stueck = (ks: number[]) => {
    const p = ks.map((k) => pos(k)).sort((x, y) => x - y);
    return p.every((x, i) => i === 0 || x === (p[i - 1] ?? 0) + 1);
  };
  const vorPfosten = (ks: number[]) => ks.findIndex((k) => istPfosten(task, k));
  if (task.verbindung === "satzreihe") {
    // zwei Hauptsätze in beliebiger Reihenfolge, das Verbindungswort dazwischen
    const konj = zweiter.find((k) => istKonj(task, k));
    const rest = zweiter.filter((k) => !istKonj(task, k));
    if (!stueck(haupt) || !stueck(rest)) return "sk.bauen.getrennt";
    const kp = pos(konj);
    const zwischen =
      (pos(haupt[haupt.length - 1]) === kp - 1 && pos(rest[0]) === kp + 1) ||
      (pos(rest[rest.length - 1]) === kp - 1 && pos(haupt[0]) === kp + 1);
    if (!zwischen) return "sk.bauen.konjunktion";
    if (vorPfosten(haupt) !== 1 || vorPfosten(rest) !== 1) return "sk.bauen.hauptsatz-reihe";
    return undefined;
  }
  // Satzgefüge oder Relativsatz: Teilsatz 1 ist der Nebensatz, am Stück; der Hauptsatz darf ihn umschließen
  const neben = zweiter;
  const erstes = neben[0];
  if (!stueck(neben)) return "sk.bauen.getrennt";
  if (task.relativ) {
    if (pos(erstes) !== pos(task.bezugKarte) + 1) return "sk.bauen.relativ-stelle";
    const pronomen = task.loesung.find((k) => ts(k) === 1);
    if (erstes !== pronomen) return "sk.bauen.einleitung-relativ";
  } else if (!istKonj(task, erstes ?? -1)) return "sk.bauen.einleitung";
  if (!istPfosten(task, neben[neben.length - 1] ?? -1)) return "sk.bauen.nebensatz";
  const p = vorPfosten(haupt);
  if (pos(erstes) < pos(haupt[0])) return p === 0 ? undefined : "sk.bauen.hauptsatz";
  if (p !== 1) return "sk.bauen.hauptsatz";
  // ein Nebensatz mit Konjunktion steht nicht zwischen der ersten Karte und dem Pfosten
  if (!task.relativ && pos(erstes) < pos(haupt[p])) return "sk.bauen.hauptsatz";
  return undefined;
}

export const check = (task: Aufgabe, answer: Antwort | undefined): boolean =>
  gueltig(task, answer) && fehler(task, answer) === undefined;

export const solution = (task: Aufgabe): Antwort => [...task.loesung];

/** Typischer Fehler: im Nebensatz den Pfosten an die zweite Stelle gelegt (wie im Hauptsatz). */
export function wrong(task: Aufgabe): Antwort {
  const a = [...task.loesung];
  const zweiter = a.filter((k) => (task.karten[k]?.teilsatz ?? 0) === 1);
  const p = zweiter.find((k) => istPfosten(task, k));
  if (p !== undefined && zweiter.length > 2) {
    const ohne = a.filter((k) => k !== p);
    ohne.splice(ohne.indexOf(zweiter[0] ?? 0) + 1, 0, p);
    if (!check(task, ohne)) return ohne;
  }
  return [...a].reverse();
}

export function reason(task: Aufgabe, answer: Antwort | undefined, d: Props): string | undefined {
  if (!gueltig(task, answer)) return undefined;
  const f = fehler(task, answer);
  return f ? t(d, f) : undefined;
}

/** Der gelegte Satz als Text, mit Komma an der Grenze zum Nebensatz und vor „aber“ und „denn“. */
export const satzAus = (task: Aufgabe, answer: Antwort) => {
  const ts = (k: number | undefined) => task.karten[k ?? -1]?.teilsatz ?? -1;
  // Komma nur am Anfang und am Ende des (ersten zusammenhängenden) Nebensatzes
  const ersterN = answer.findIndex((k) => ts(k) === 1);
  let letzterN = ersterN;
  while (letzterN >= 0 && ts(answer[letzterN + 1]) === 1) letzterN++;
  const s = answer
    .map((k, i) => {
      const txt = (task.karten[k]?.einheiten ?? []).map((e) => task.einheiten[e]?.text ?? "").join(" ");
      const anfang = i === 0 ? txt.charAt(0).toUpperCase() + txt.slice(1) : txt;
      const naechste = answer[i + 1];
      const grenze = naechste !== undefined && ts(naechste) !== ts(k);
      const komma =
        grenze &&
        (task.verbindung === "satzgefuege"
          ? i + 1 === ersterN || i === letzterN
          : /^(aber|denn)$/.test(task.einheiten[task.karten[naechste]?.einheiten[0] ?? -1]?.text ?? ""));
      return anfang + (komma ? "," : "");
    })
    .join(" ");
  return s + task.ende;
};

const kartenText = (task: Aufgabe, k: number) =>
  (task.karten[k]?.einheiten ?? []).map((e) => task.einheiten[e]?.text ?? "").join(" ");

export function describe(task: Aufgabe): { task: string; solution: string } {
  return {
    task: `${task.auftrag}\n\nDie Karten: ${task.vorrat.map((k) => `„${kartenText(task, k)}“`).join(" · ")}`,
    solution: `Zum Beispiel: „${satzAus(task, task.loesung)}“`,
  };
}
export const show = (answer: Antwort, task: Aufgabe) => satzAus(task, answer);
export const template = (_d: Props) => `Die Karten: {Karten}. {Auftrag}`;
export const params = (task: Aufgabe) => ({
  Karten: task.vorrat.map((k) => kartenText(task, k)).join(" · "),
  Auftrag: task.auftrag,
});
/** Je Fehler aus `about.mistakes`: Pfosten im Nebensatz an zweiter Stelle (9). */
export function mistakes(task: Aufgabe): (Antwort | undefined)[] {
  const m: (Antwort | undefined)[] = [];
  m[9] = wrong(task);
  return m;
}
