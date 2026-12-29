import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir).find((entry) => entry.endsWith(".in"));
if (!name) throw new Error("no input file");
const data = readFileSync(join(inputDir, name));

const counts: number[] = [];
let fields = 1;
let quoted = false;
for (let i = 0; i < data.length; i++) {
  const byte = data[i];
  if (byte === 34) {
    // A doubled quote inside a quoted section is one literal quote:
    // consume both and leave the flag on. Any other quote toggles it.
    if (quoted && data[i + 1] === 34) i++;
    else quoted = !quoted;
  } else if (byte === 44 && !quoted) {
    fields++;
  } else if (byte === 10) {
    counts.push(fields);
    fields = 1;
    quoted = false;
  }
}
// Input lines each end with LF, so a trailing partial line only
// appears if the file does not end with one.
if (data.length > 0 && data[data.length - 1] !== 10) counts.push(fields);

writeFileSync(
  join(outputDir, name.replace(/\.in$/, ".out")),
  counts.length ? counts.join("\n") + "\n" : "",
);
