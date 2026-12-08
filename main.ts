// One-Shot TypeScript Prompt Formula — SHIP-ONCE.
// Writes one reusable prompt formula to /output/entry.txt.
// Gate (from the bounty rules): UTF-8 text, 1-1000 characters, not only
// whitespace. A senior staff engineer judge then compares formulas
// pairwise on five criteria, most important first: (1) a reusable formula
// an AI coding agent can be handed to ship a clean, zero-bug TypeScript
// app in one shot; (2) concrete constraints: strict typing with no escape
// hatches, explicit error handling, tests, a clean build and lint gate;
// (3) a verification loop with proof before calling the app shipped;
// (4) reusability via placeholders, parameters or short variants;
// (5) clarity and economy: paste it as written, value in every line.
//
// Design: only 2 entries existed when this was built and both withhold
// their source, so there was no top 1-10 to study; the formula is built
// straight against the judge's criteria, closing the gaps a generic
// formula leaves open: (1) every escape hatch is NAMED (any, as unknown
// as, !, @ts-ignore, @ts-expect-error, eslint-disable) instead of a vague
// "use strict types"; (2) errors are a typed Result<T, AppError>, not
// "handle errors"; (3) the gate names its exact command (tsc --noEmit)
// and forbids silencing a failure; (4) the proof step names exactly what
// to paste (commands, outputs, file list, test count) before SHIPPED;
// (5) two short variants ([MINIMAL]/[FULL]) make it reusable without
// rewriting. 990 characters, inside the 1-1000 gate (verified by the
// program's own gate check on every run: 990 chars, 994 bytes).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The formula. Each section maps to a judge criterion: SHIP-ONCE + ROLE
// is the reusable one-shot formula (1); TYPES + ERRORS + TESTS + GATE
// are the concrete non-negotiable constraints (2); VERIFY is the loop
// with proof before shipped (3); [APP]/[FEATURES]/[STACK] placeholders
// plus [MINIMAL]/[FULL] variants are the reusability (4); short labelled
// lines, no filler, are the clarity and economy (5).
const ENTRY =
  "SHIP-ONCE: Build [APP] — [FEATURES] — in TypeScript, [STACK].\n" +
  "ROLE: You are a senior TypeScript engineer. Ship it complete in one pass; ask no questions, leave no TODOs, ship no stubs.\n" +
  "TYPES: strict mode on. Define domain types first; no `any`, no `as unknown as`, no `!`, no @ts-ignore/@ts-expect-error, no eslint-disable. Narrow unknowns at the boundary; exhaustive switches, no silent default.\n" +
  "ERRORS: every failure is a typed Result<T, AppError>; validate inputs at the boundary, handle every rejection, never swallow errors.\n" +
  "TESTS: test every branch, edge case, and error path first.\n" +
  "GATE: `npm run build` (tsc --noEmit), lint, and tests must all pass with zero warnings. A failing gate is not shipped; fix the cause, never silence it.\n" +
  "VERIFY: re-read your diff, run the full gate again, then paste proof: commands, outputs, file list, test count. Only then write SHIPPED.\n" +
  "VARIANTS: [MINIMAL]=types+tests+gate only; [FULL]=+docs+benchmark. Swap [...] per project; nothing else changes.";

// Checks the entry against the bounty gate. Counts Unicode code points
// (what the gate counts as characters), and also reports byte length,
// which breaks exact ties on the leaderboard.
function checkEntry(entry: string): { chars: number; bytes: number } {
  const chars = [...entry].length;
  const bytes = Buffer.byteLength(entry, "utf8");
  if (chars < 1 || chars > 1000) {
    throw new Error(`gate: entry is ${chars} characters, must be 1-1000`);
  }
  if (entry.trim().length === 0) {
    throw new Error("gate: entry is only whitespace");
  }
  // No trailing newline: the gate counts the file content as-is, so the
  // file must be exactly the text, nothing more.
  if (entry.endsWith("\n") || entry.endsWith(" ")) {
    throw new Error("gate: entry must not end with a newline or a space");
  }
  // No doubled spaces: a dense formula has no slack in the wording.
  if (entry.includes("  ")) {
    throw new Error("gate: entry contains a doubled space");
  }
  return { chars, bytes };
}

const stats = checkEntry(ENTRY);

// Verifies the entry against the judge's five pairwise criteria, one
// check per criterion, so a silent drift in the formula text fails loudly
// instead of shipping a formula that no longer locks what it claims to.
// Criterion order follows the bounty rules.
function verifyJudgeCriteria(entry: string): string[] {
  const passed: string[] = [];
  const need = (criterion: string, ok: boolean, detail: string) => {
    if (!ok) {
      throw new Error(`judge criterion ${criterion} failed: ${detail}`);
    }
  };

  // (1) Reusable one-shot formula: role + task + placeholders, pasteable.
  need("1-formula", entry.includes("SHIP-ONCE:"), "missing SHIP-ONCE:");
  need("1-formula", entry.includes("ROLE:"), "missing ROLE:");
  need("1-formula", entry.includes("[APP]"), "missing [APP] placeholder");
  need(
    "1-formula",
    entry.includes("Ship it complete in one pass"),
    "missing one-pass instruction",
  );
  need("1-formula", entry.includes("leave no TODOs"), "missing no-TODO rule");
  passed.push("1-formula");

  // (2) Concrete constraints: every escape hatch named, typed errors,
  // tests per branch, exact gate command, zero warnings.
  for (const hatch of [
    "no `any`",
    "no `as unknown as`",
    "no `!`",
    "@ts-ignore",
    "@ts-expect-error",
    "eslint-disable",
  ]) {
    need("2-constraints", entry.includes(hatch), `escape hatch lost: ${hatch}`);
  }
  need(
    "2-constraints",
    entry.includes("Result<T, AppError>"),
    "typed Result missing",
  );
  need(
    "2-constraints",
    entry.includes("tsc --noEmit"),
    "gate lost its tsc command",
  );
  need(
    "2-constraints",
    entry.includes("zero warnings"),
    "gate lost zero-warnings bar",
  );
  need(
    "2-constraints",
    entry.includes("never silence it"),
    "gate lost never-silence rule",
  );
  passed.push("2-constraints");

  // (3) Verification loop: re-read, re-run, paste proof, then SHIPPED.
  need("3-verify", entry.includes("VERIFY:"), "missing VERIFY:");
  need("3-verify", entry.includes("paste proof:"), "missing proof paste");
  need("3-verify", entry.includes("test count"), "proof lost test count");
  need(
    "3-verify",
    entry.includes("Only then write SHIPPED"),
    "SHIPPED guard missing",
  );
  passed.push("3-verify");

  // (4) Reusability: placeholders plus short named variants.
  need("4-reusable", entry.includes("[FEATURES]"), "missing [FEATURES]");
  need("4-reusable", entry.includes("[STACK]"), "missing [STACK]");
  need("4-reusable", entry.includes("[MINIMAL]"), "missing [MINIMAL]");
  need("4-reusable", entry.includes("[FULL]"), "missing [FULL]");
  passed.push("4-reusable");

  // (5) Clarity and economy: labelled sections, no filler words.
  const sections = ["SHIP-ONCE:", "ROLE:", "TYPES:", "ERRORS:", "TESTS:", "GATE:", "VERIFY:", "VARIANTS:"];
  for (const section of sections) {
    need("5-clarity", entry.includes(section), `section lost: ${section}`);
  }
  passed.push("5-clarity");

  return passed;
}

const criteria = verifyJudgeCriteria(ENTRY);

// Writes the formula, then re-reads it as text and as raw bytes and
// re-checks it, so what lands in /output/entry.txt is byte-identical to
// the checked text. The output directory comes from the harness
// (MAKEFUN_OUTPUT_DIR) and defaults to /output; never delete it.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
const back = readFileSync(outPath, "utf8");
if (back !== ENTRY) {
  throw new Error("round-trip: file differs from checked entry");
}
const backStats = checkEntry(back);
if (backStats.chars !== stats.chars || backStats.bytes !== stats.bytes) {
  throw new Error("round-trip: gate stats changed after write");
}
console.log(
  `wrote ${outPath}: ${stats.chars} chars, ${stats.bytes} bytes, criteria ${criteria.join(", ")}`,
);
