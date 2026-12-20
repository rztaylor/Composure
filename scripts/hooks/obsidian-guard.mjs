#!/usr/bin/env node
// Claude Code PreToolUse hook for Bash (COM-90): refuses a command that runs
// the Obsidian command-line tool directly, and points to scripts/obsidian.mjs,
// which stops a call that hangs. Reads the hook's JSON on stdin. Anything it
// cannot read is let through: the hook guards against a habit, not an attack.
//
// Set up in .claude/settings.json (not in git; see "Agent hooks" in
// docs/dev/guides/Development.md):
//   "hooks": { "PreToolUse": [{ "matcher": "Bash", "hooks": [{ "type": "command",
//     "command": "node \"$CLAUDE_PROJECT_DIR/scripts/hooks/obsidian-guard.mjs\"" }] }] }

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

// `obsidian` (or its full path) as the word a shell runs: at the start of the
// command or of a line, after an operator, a subshell or a group, or after
// words that run the next word, with any VAR=value assignments in front.
// Not matched: a path or file that merely contains the name
// (scripts/obsidian.mjs, Obsidian.app), an argument (grep obsidian), or the
// name in backticks, which in prose (a commit message, a heredoc) is far more
// common than backtick command substitution.
const RUNS_OBSIDIAN =
  /(?:^|[\n;&|({]|\$\(|\b(?:then|do|else|exec|time|command|nohup|xargs|sudo|env)[ \t]+)[ \t]*(?:[A-Za-z_][A-Za-z0-9_]*=\S*[ \t]+)*(?:\/opt\/homebrew\/bin\/|\/usr\/local\/bin\/)?obsidian(?=[ \t\n;&|)]|$)/;

export const runsObsidian = (command) => RUNS_OBSIDIAN.test(command);

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  let command = "";
  try {
    command = JSON.parse(readFileSync(0, "utf8"))?.tool_input?.command ?? "";
  } catch {
    process.exit(0);
  }
  if (typeof command === "string" && runsObsidian(command)) {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason:
            "Don't run the obsidian CLI directly: it can hang forever. Use `node scripts/obsidian.mjs <command> [key=value ...]` " +
            "from the Composure repository (test vault, 20 s limit with --timeout=<s>, non-zero exit on Error:). See .agents/facts/testing.md.",
        },
      }),
    );
  }
}
