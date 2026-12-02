// Where the GPS Finally Gives Up — make.fun entry.
//
// Writes one line to /output/entry.txt: the thing a GPS navigation device
// says out loud at the moment it finally gives up on you.
//
// Deterministic, offline, Node standard library only. No network, no
// randomness, no file reads outside this repository.

import { mkdirSync, writeFileSync } from "node:fs";

// The line, spoken by the device itself: a flat, passive-aggressive
// surrender after forty minutes of being ignored, with one last parting
// shot at the driver. Exactly 131 characters, well inside the gate's
// 1-to-200 range, written with no trailing newline.
const LINE =
  "You're on your own now. I've watched you ignore me for forty minutes, and if you end up in a lake, that's between you and the lake.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
