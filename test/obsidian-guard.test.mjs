import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { runsObsidian } from "../scripts/hooks/obsidian-guard.mjs";

const refused = [
  "obsidian vault=composure-test-vault eval code='1'",
  "  obsidian help",
  "cd /x && obsidian reload",
  "true; obsidian dev:errors",
  "echo a | obsidian eval code=1",
  "(obsidian open path=a.md)",
  "x=$(obsidian eval code=1)",
  "O() { obsidian vault=composure-test-vault \"$@\"; }; O eval code=1",
  "FOO=1 obsidian reload",
  "/opt/homebrew/bin/obsidian reload",
  "for f in a b; do obsidian open path=$f; done",
  "sleep 1\nobsidian dev:errors",
  "obsidian",
];
const allowed = [
  "node scripts/obsidian.mjs eval code=1",
  "node /Users/robert/src/Composure/scripts/obsidian.mjs dev:errors",
  "grep -rn obsidian scripts/",
  "ls /Applications/Obsidian.app",
  "cat composure-test-vault/.obsidian/app.json",
  "echo obsidian",
  "git commit -m 'obsidian wrapper'",
  "npm run vault",
  "git commit -m 'Refuse `obsidian ` run directly'",
];

test("bare obsidian calls are refused", () => {
  for (const c of refused) assert.equal(runsObsidian(c), true, c);
});

test("the wrapper and mentions of the word are allowed", () => {
  for (const c of allowed) assert.equal(runsObsidian(c), false, c);
});

test("the hook prints a deny decision only for a bare call", () => {
  const hook = (command) =>
    execFileSync("node", ["scripts/hooks/obsidian-guard.mjs"], {
      input: JSON.stringify({ tool_name: "Bash", tool_input: { command } }),
      encoding: "utf8",
    });
  const out = JSON.parse(hook("obsidian reload"));
  assert.equal(out.hookSpecificOutput.permissionDecision, "deny");
  assert.match(out.hookSpecificOutput.permissionDecisionReason, /scripts\/obsidian\.mjs/);
  assert.equal(hook("node scripts/obsidian.mjs reload"), "");
  assert.equal(execFileSync("node", ["scripts/hooks/obsidian-guard.mjs"], { input: "not json", encoding: "utf8" }), "");
});
