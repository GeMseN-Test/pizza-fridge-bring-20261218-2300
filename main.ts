// Pizza + Fridge entrants update for the make.fun most-entrants bounty.
// The grader runs this program and then reads BOUNTY.json from the output
// directory, so validating the file is not enough: it must be copied there.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? ".";

const sourcePath = join(botDir, "BOUNTY.json");
if (!existsSync(sourcePath)) {
  throw new Error(`BOUNTY.json not found in bot dir: ${sourcePath}`);
}

const raw = readFileSync(sourcePath, "utf8");
const parsed: unknown = JSON.parse(raw);

if (typeof parsed !== "object" || parsed === null || !("bounties" in parsed)) {
  throw new Error("BOUNTY.json must be an object with a bounties array");
}

const bounties = (parsed as { bounties: unknown }).bounties;
if (!Array.isArray(bounties) || bounties.length === 0) {
  throw new Error("BOUNTY.json bounties must be a non-empty array");
}

const seen = new Set<string>();
for (const entry of bounties) {
  if (typeof entry !== "string") {
    throw new Error("every bounty entry must be a string URL");
  }
  const url = new URL(entry);
  if (url.protocol !== "https:" || url.hostname !== "make.fun") {
    throw new Error(`bounty URL must be https://make.fun/... : ${entry}`);
  }
  if (!url.pathname.startsWith("/bounty/") || url.pathname.length <= "/bounty/".length) {
    throw new Error(`bounty URL must point at /bounty/<slug> : ${entry}`);
  }
  if (seen.has(entry)) {
    throw new Error(`duplicate bounty URL: ${entry}`);
  }
  seen.add(entry);
}

// Make sure the output directory exists, then copy the validated file into
// it. Never chmod the output directory: it belongs to the grader and
// changing its mode fails with EPERM, which kills the whole run.
mkdirSync(outputDir, { recursive: true });
const destinationPath = join(outputDir, "BOUNTY.json");
copyFileSync(sourcePath, destinationPath);

const copied = readFileSync(destinationPath, "utf8");
if (copied !== raw) {
  throw new Error("copied BOUNTY.json does not match the source file");
}

console.log(`ok: ${bounties.length} bounties validated and copied to ${destinationPath}`);
for (const entry of bounties) {
  console.log(` - ${entry}`);
}
