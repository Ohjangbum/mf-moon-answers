// The Moon Finally Answers Back — one line from the Moon, wry and old,
// replying at last to four billion years of wishes. The turn lands at the
// end: everyone wishes ON the Moon, nobody ever wished the Moon well back.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Four billion years of wishes, and not one of you has ever wished me a good night back.";

// Gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only whitespace. Refuse to write anything outside that range.
if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(
    `entry line must be 1-240 non-blank characters, got ${LINE.length}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
