// Monday, Reviewed in One Line — entrypoint.
// Writes the one-line review to the grader's output file.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const REVIEW =
  "One star: Monday showed up uninvited, booked a 9 AM meeting that should have been an email, and my inbox already held 214 unread before the coffee cooled.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
