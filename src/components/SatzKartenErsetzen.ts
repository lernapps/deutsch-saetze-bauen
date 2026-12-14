// K-04 Satzglied-Karten, Modus `ersetzen` (Ersatzprobe). Zuerst gebaut in lernapps/deutsch-saetze-bauen
// (src/components/SatzKartenErsetzen.ts). Kopien nennen diese Herkunft.
//
// Aufgabe: der Satz als Karten, eine Nominalgruppe ist markiert, dazu Angebote. Prop `ersatz`: „pronomen“ (Standard)
// ersetzt die Karte durch ein Personalpronomen; „fragewort“ fragt nach ihr (die Frage steht mit Lücke vorn).
// Antwort: [Index des Angebots]. check (K-04): Das Angebot passt in Fall, Genus und Numerus.
import type { Kasus, Satz } from "./Satzbaukasten.ts";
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
  wahlFuer,
} from "./SatzKartenKern.ts";

export interface ErsetzenProps extends Props {
  /** pronomen (Standard) oder fragewort. */
  ersatz?: string | undefined;
}

export interface Aufgabe extends Grundaufgabe {
  modus: "ersetzen";
  ersatz: "pronomen" | "fragewort";
  /** Die markierte Karte (Index in `karten`). */
  ziel: number;
  angebote: string[];
  /** Die richtigen Angebote (Text). */
  richtig: string[];
  /** Kasus der Karte, für die Rückmeldung. */
  fall: Kasus;
}
export type Antwort = number[];

// 3. Person: nom, gen, dat, akk
const PERSONAL: Record<string, string[]> = {
  m: ["er", "seiner", "ihm", "ihn"],
  f: ["sie", "ihrer", "ihr", "sie"],
  n: ["es", "seiner", "ihm", "es"],
  pl: ["sie", "ihrer", "ihnen", "sie"],
};
const KASUS: Kasus[] = ["nom", "gen", "dat", "akk"];
const BELEBT = ["person", "tier"];
const FRAGE: Record<Kasus, [string, string]> = {
  nom: ["wer", "was"],
  gen: ["wessen", "wessen"],
  dat: ["wem", "wem"],
  akk: ["wen", "was"],
};

/** Kern der Karte: Nomen (bei einer Präpositionalgruppe nicht gefragt). */
function kern(satz: Satz, karteImSatz: number) {
  const k = satz.karten[karteImSatz];
  if (!k || k.form !== "nominalgruppe" || !k.fall) return undefined;
  const w = k.woerter.map((i) => satz.woerter[i]).find((x) => x?.wortart === "nomen");
  return w ? { k, w } : undefined;
}

export function generate(seed: number, d: ErsetzenProps): Aufgabe {
  const ersatz = d.ersatz === "fragewort" ? "fragewort" : "pronomen";
  const passt = (s: Satz) =>
    s.teilsaetze.length === 1 &&
    !nomAkkMehrdeutig(s) &&
    !genDatMehrdeutig(s) &&
    (s.teilsaetze[0]?.karten ?? []).some((ki, i) => i > 0 && kern(s, ki));
  const satz = satzDerAufgabe(seed, d, passt);
  const g = einheitenAus(satz, "karte");
  const z = wahlFuer(seed);
  const t0 = satz.teilsaetze[0]?.karten ?? [];
  // bevorzugt ein Objekt (Dativ und Akkusativ verwechseln Kinder), sonst das Subjekt
  const kandidaten = t0.map((ki, i) => ({ i, x: kern(satz, ki) })).filter((c) => c.x);
  const objekte = kandidaten.filter((c) => c.x?.k.rolle === "objekt");
  const wahl = z.wahl(objekte.length > 0 && z.zahl() < 0.75 ? objekte : kandidaten);
  if (!wahl?.x) throw new Error("keine Karte zum Ersetzen");
  const { k, w } = wahl.x;
  const fall = k.fall as Kasus;
  const gn = w.merkmale.numerus === "pl" ? "pl" : (w.merkmale.genus ?? "m");
  let angebote: string[];
  let richtig: string[];
  if (ersatz === "pronomen") {
    const r = PERSONAL[gn]?.[KASUS.indexOf(fall)] ?? "";
    richtig = [r];
    // Ablenker: dieselbe Person in anderen Fällen (ohne Genitiv), dazu dasselbe Fall in anderem Genus
    const kandidat = [
      ...["nom", "dat", "akk"].map((f) => PERSONAL[gn]?.[KASUS.indexOf(f as Kasus)] ?? ""),
      ...["m", "f", "n", "pl"].map((x) => PERSONAL[x]?.[KASUS.indexOf(fall)] ?? ""),
    ];
    angebote = [...new Set(kandidat)].filter(Boolean);
  } else {
    const lex = d.nomen.find((n) => n.id === w.lex);
    const belebt = BELEBT.includes(lex?.gruppe ?? "");
    const r = FRAGE[fall][belebt ? 0 : 1];
    richtig = [r];
    angebote = ["wer", "was", "wen", "wem", "wessen"];
  }
  angebote = [...angebote].sort((a, b) => a.localeCompare(b, "de"));
  const ende = ersatz === "fragewort" ? "?" : endeVon(satz);
  const ziel = karteText(g, wahl.i);
  const auftrag =
    ersatz === "pronomen"
      ? t(d, "sk.auftrag.ersetzen.pronomen", { ziel })
      : t(d, "sk.auftrag.ersetzen.fragewort", { ziel });
  return {
    modus: "ersetzen",
    einheit: "karte",
    ...g,
    ende,
    auftrag,
    absurd: satz.absurd,
    ersatz,
    ziel: wahl.i,
    angebote,
    richtig,
    fall,
  };
}

const gueltig = (task: Aufgabe, a: unknown): a is Antwort =>
  Array.isArray(a) && a.length === 1 && typeof a[0] === "number" && a[0] >= 0 && a[0] < task.angebote.length;

export const check = (task: Aufgabe, answer: Antwort | undefined): boolean =>
  gueltig(task, answer) && task.richtig.includes(task.angebote[answer[0] ?? -1] ?? "");

export const solution = (task: Aufgabe): Antwort => [task.angebote.findIndex((a) => task.richtig.includes(a))];

/** Typischer Fehler: Dativ und Akkusativ vertauscht (ihm/ihn, wem/wen), sonst ein anderes Angebot. */
export function wrong(task: Aufgabe): Antwort {
  const tausch: Record<string, string> = {
    ihm: "ihn",
    ihn: "ihm",
    wem: "wen",
    wen: "wem",
    ihnen: "sie",
    ihr: "sie",
    sie: "ihr",
    er: "ihn",
    es: "ihm",
    wer: "wen",
    was: "wem",
    wessen: "wem",
  };
  const r = task.richtig[0] ?? "";
  const i = task.angebote.indexOf(tausch[r] ?? "");
  return [
    i >= 0 && !task.richtig.includes(task.angebote[i] ?? "")
      ? i
      : task.angebote.findIndex((a) => !task.richtig.includes(a)),
  ];
}

const FRAGE_FALL: Record<Kasus, string> = { nom: "Wer oder was?", gen: "Wessen?", dat: "Wem?", akk: "Wen oder was?" };

export function reason(task: Aufgabe, answer: Antwort | undefined, d: Props): string | undefined {
  if (!gueltig(task, answer) || check(task, answer)) return undefined;
  const pfosten = task.einheiten[task.pfosten]?.text ?? "";
  return t(d, task.ersatz === "pronomen" ? "sk.ersetzen.pronomen" : "sk.ersetzen.fragewort", {
    ziel: karteText(task, task.ziel),
    wahl: task.angebote[answer[0] ?? -1] ?? "",
    frage: FRAGE_FALL[task.fall],
    pfosten,
  });
}

/** Der Satz mit dem Angebot an Stelle der Karte (bei einer Frage: vorn). */
export function mitAngebot(task: Aufgabe, angebot: string | undefined): string {
  const ids = task.einheiten.map((_, i) => i);
  const ziel = task.karten[task.ziel]?.einheiten[0] ?? -1;
  const ersatz = angebot ?? "___";
  if (task.ersatz === "pronomen") {
    // Ein Pronomen hinter dem Pfosten rückt direkt hinter ihn: „Ein Nachbar zeigt sie dem Kind.“
    const reihe = ziel > task.pfosten ? ids.filter((id) => id !== ziel) : ids;
    if (ziel > task.pfosten) reihe.splice(reihe.indexOf(task.pfosten) + 1, 0, ziel);
    const teile = reihe.map((id, pos) =>
      id === ziel ? ersatz : pos === 0 ? (task.einheiten[id]?.gross ?? "") : (task.einheiten[id]?.text ?? ""),
    );
    const s = teile.join(" ") + task.ende;
    return s.charAt(0).toUpperCase() + s.slice(1);
  }
  // Frage: Fragewort vorn, Pfosten danach, dann der Rest ohne die Karte
  const rest = ids.filter((id) => id !== ziel && id !== task.pfosten);
  const s =
    [ersatz, task.einheiten[task.pfosten]?.text ?? "", ...rest.map((id) => task.einheiten[id]?.text ?? "")].join(" ") +
    task.ende;
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function describe(task: Aufgabe): { task: string; solution: string } {
  const r = task.angebote[solution(task)[0] ?? -1] ?? "";
  return {
    task: `${task.auftrag}\n\nSatz: „${satzText(
      { ...task, ende: "." },
      task.einheiten.map((_, i) => i),
    )}“\n\nAngebote: ${task.angebote.join(" · ")}`,
    solution: `„${mitAngebot(task, r)}“ – „${r}“ steht wie „${karteText(task, task.ziel)}“ im ${{ nom: "Nominativ", gen: "Genitiv", dat: "Dativ", akk: "Akkusativ" }[task.fall]}.`,
  };
}

export const show = (answer: Antwort, task: Aufgabe) => mitAngebot(task, task.angebote[answer[0] ?? -1]);

export const template = (d: ErsetzenProps) =>
  `Satz: „{Satz}“. ${t(d, d.ersatz === "fragewort" ? "sk.auftrag.ersetzen.fragewort" : "sk.auftrag.ersetzen.pronomen", { ziel: "{Karte}" })}`;
export const params = (task: Aufgabe) => ({
  Satz: satzText(
    { ...task, ende: "." },
    task.einheiten.map((_, i) => i),
  ),
  Karte: karteText(task, task.ziel),
});
/** Je Fehler aus `about.mistakes`: nur der vierte (Fall verwechselt) passt zu diesem Modus. */
export const mistakes = (task: Aufgabe): (Antwort | undefined)[] => [undefined, undefined, undefined, wrong(task)];
