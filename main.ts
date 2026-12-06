import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: minimize the apparent scope.
const setup = "It's a one-line change, ";
// Turn: treat implementation as proof.
const turn = "and the line is already written, ";
// Kicker: let production supply the skipped evidence.
const kicker = "and the tests I skipped would only have told me what production is about to.";
const entry = setup + turn + kicker;

if (/[\r\n\u2028\u2029]/u.test(entry)) {
  throw new Error("Entry must not contain line breaks.");
}
const characterCount = [...entry].length;
if (characterCount < 1 || characterCount > 140) {
  throw new Error("Entry must contain 1 to 140 characters.");
}

writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR || "/output", "entry.txt"), entry, "utf8");
