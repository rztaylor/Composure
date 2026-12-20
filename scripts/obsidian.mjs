#!/usr/bin/env node
// The one way agents call the Obsidian command-line tool by hand (COM-90).
//
//   node scripts/obsidian.mjs [--timeout=<seconds>] [--retry] <command> [key=value ...]
//
// Always on the test vault. A call that gets no answer within the limit
// (default 20 s) is killed with SIGKILL, which the tool cannot ignore (it can
// ignore SIGTERM; see scripts/run.mjs), and the wrapper exits 124. Output that
// starts with "Error:" (the tool still exits 0 then) exits 1. `--retry` tries
// up to three times; it is off by default because an eval may change the app.
// Before `dev:screenshot` a minimised window is restored, since a screenshot
// of a minimised window never answers.

import { obsidian, showWindow } from "./run.mjs";

const args = process.argv.slice(2);
let seconds = 20;
let attempts = 1;
while (args[0]?.startsWith("--")) {
  const flag = args.shift();
  if (flag === "--retry") attempts = 3;
  else if (/^--timeout=\d+(\.\d+)?$/.test(flag)) seconds = Number(flag.slice("--timeout=".length));
  else fail(2, `unknown option ${flag}`);
}
if (args.length === 0) fail(2, "usage: node scripts/obsidian.mjs [--timeout=<seconds>] [--retry] <command> [key=value ...]");
if (args.some((a) => a.startsWith("vault="))) fail(2, "the vault is always composure-test-vault; leave vault= out");

let restore = () => {};
try {
  if (args[0] === "dev:screenshot") restore = showWindow();
  const out = obsidian(args, { timeout: seconds * 1000, attempts });
  if (out) console.log(out);
  if (/^Error\b/.test(out)) process.exitCode = 1;
} catch (error) {
  const timedOut = (error.cause ?? error).signal === "SIGKILL";
  console.error(`obsidian.mjs: ${error.message}`);
  process.exitCode = timedOut ? 124 : 1;
} finally {
  try {
    restore();
  } catch {
    // Leaving the window restored is harmless.
  }
}

function fail(code, message) {
  console.error(`obsidian.mjs: ${message}`);
  process.exit(code);
}
