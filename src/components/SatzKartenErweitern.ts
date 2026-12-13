// K-04 Satzglied-Karten, Modus `erweitern` (Erweiterungsprobe). Zuerst gebaut in lernapps/deutsch-saetze-bauen
// (src/components/SatzKartenErweitern.ts). Kopien nennen diese Herkunft.
//
// Aufgabe: der Satz als Karten und eine neue Karte (eine Angabe der Zeit oder des Ortes). Das Kind legt sie an eine
// Stelle. Antwort: [Stelle] (0 = vor der ersten Karte, n = hinter der letzten). check (K-04): Die Stelle ist erlaubt.
// Erlaubt im Aussagesatz: hinter dem Pfosten, zwischen zwei Karten. Nicht erlaubt: vor dem Pfosten (dort steht schon
// eine Karte) und ganz am Ende hinter einem Objekt.
import { zufall } from "./Satzbaukasten.ts";
import {
  einheitenAus,
  endeVon,
  genDatMehrdeutig,
  type Grundaufgabe,
  karteText,
  nomAkkMehrdeutig,
  type Props,
  satzDerAufgabe,
  satzText,
  t,
} from "./SatzKartenKern.ts";

export interface Aufgabe extends Grundaufgabe {
  modus: "erweitern";
  /** Die neue Karte. */
  neu: string;
  /** Erlaubte Stellen (0 bis Anzahl der Karten). */
  erlaubt: number[];
  /** Stelle des Pfostens unter den Karten. */
  pfostenKarte: number;
}
export type Antwort = number[];

export function generate(seed: number, d: Props): Aufgabe {
  const satz = satzDerAufgabe(seed, d, (s) => {
    const t0 = s.teilsaetze[0];
    if (!t0 || s.teilsaetze.length !== 1 || nomAkkMehrdeutig(s) || genDatMehrdeutig(s)) return false;
    const p = t0.karten.findIndex((ki) => s.karten[ki]?.woerter.includes(t0.finit));
    // hinter dem Pfosten mindestens zwei Karten, damit es mehr als eine erlaubte Stelle gibt
    return p === 1 && t0.karten.length - p - 1 >= 2 && !t0.karten.some((ki) => s.karten[ki]?.rolle === "adverbiale");
  });
  const g = einheitenAus(satz, "karte");
  const z = zufall(seed * 2654435761 + 5);
  // die neue Karte: ein Adverb der Zeit (keins mit verwandtem Adjektiv-Problem nötig, hier geht es um die Stelle)
  const adv = d.adverbien.filter((a) => a.art === "zeit" && !["leider", "gern"].includes(a.id));
  const neu = z.wahl(adv)?.wort ?? "heute";
  const n = g.karten.length;
  const pfostenKarte = g.karten.findIndex((k) => k.einheiten.includes(g.pfosten));
  const erlaubt: number[] = [];
  for (let s = pfostenKarte + 1; s < n; s++) erlaubt.push(s);
  const letzte = g.karten[n - 1];
  if (letzte && letzte.rolle !== "objekt") erlaubt.push(n);
  const auftrag = t(d, "sk.auftrag.erweitern", { neu, pfosten: g.einheiten[g.pfosten]?.text ?? "" });
  return {
    modus: "erweitern",
    einheit: "karte",
    ...g,
    ende: endeVon(satz),
    auftrag,
    absurd: satz.absurd,
    neu,
    erlaubt,
    pfostenKarte,
  };
}

const gueltig = (task: Aufgabe, a: unknown): a is Antwort =>
  Array.isArray(a) && a.length === 1 && typeof a[0] === "number" && a[0] >= 0 && a[0] <= task.karten.length;

export const check = (task: Aufgabe, answer: Antwort | undefined): boolean =>
  gueltig(task, answer) && task.erlaubt.includes(answer[0] ?? -1);

export const solution = (task: Aufgabe): Antwort => [task.erlaubt[0] ?? task.pfostenKarte + 1];
/** Typischer Fehler: die neue Karte vor den Pfosten gelegt, zu der Karte, die schon dort steht. */
export const wrong = (_task: Aufgabe): Antwort => [0];

export function reason(task: Aufgabe, answer: Antwort | undefined, d: Props): string | undefined {
  if (!gueltig(task, answer) || check(task, answer)) return undefined;
  const pfosten = task.einheiten[task.pfosten]?.text ?? "";
  const s = answer[0] ?? 0;
  if (s <= task.pfostenKarte)
    return t(d, "sk.erweitern.vorfeld", { pfosten, erste: karteText(task, 0), neu: task.neu });
  return t(d, "sk.erweitern.ende", { neu: task.neu, letzte: karteText(task, task.karten.length - 1) });
}

/** Der Satz mit der neuen Karte an Stelle `s`. */
export function mitNeu(task: Aufgabe, s: number): string {
  const teile = task.karten.map((_, i) => karteText(task, i));
  teile.splice(s, 0, task.neu);
  const text = teile.join(" ") + task.ende;
  // Groß am Anfang; die alte erste Karte ist schon klein, außer sie beginnt mit einem Nomen
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export function describe(task: Aufgabe): { task: string; solution: string } {
  return {
    task: `${task.auftrag}\n\nSatz: „${satzText(
      task,
      task.einheiten.map((_, i) => i),
    )}“`,
    solution: `Zum Beispiel: „${mitNeu(task, solution(task)[0] ?? 0)}“ „${task.neu}“ passt überall hinter den Pfosten, nur nicht davor und nicht hinter das letzte Objekt.`,
  };
}

export const show = (answer: Antwort, task: Aufgabe) => mitNeu(task, answer[0] ?? 0);

export const template = (d: Props) =>
  `Satz: „{Satz}“. ${t(d, "sk.auftrag.erweitern", { neu: "{Neu}", pfosten: "{Pfosten}" })}`;
export const params = (task: Aufgabe) => ({
  Satz: satzText(
    task,
    task.einheiten.map((_, i) => i),
  ),
  Neu: task.neu,
  Pfosten: task.einheiten[task.pfosten]?.text ?? "",
});
/** Je Fehler aus `about.mistakes`: zwei Satzglieder vor dem Pfosten (1). */
export function mistakes(task: Aufgabe): (Antwort | undefined)[] {
  const m: (Antwort | undefined)[] = [];
  m[1] = wrong(task);
  return m;
}
