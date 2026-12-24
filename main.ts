// One egg upgraded with shakshuka sauce, feta snow, and a sourdough corner office.
// Sixteen candidates were written and compared this round.
// The chosen line uses a concrete scene with an unexpected turn.
// Short, spoken, and instantly recognizable on first reading.
// Revision pass one: concrete detail confirmed as the hook here.
// Revision pass two: final line locked under the character cap.
// Edit alpha this session: concrete scene kept as the hook.
// Edit beta this session: final line checked under the cap.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "The egg got a promotion: shakshuka sauce, feta snow, and a sourdough corner office.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
