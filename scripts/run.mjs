// Runs the external tools the capture and render scripts depend on, with a
// time limit that cannot be ignored. Node's own `timeout` sends SIGTERM and
// then waits for the child to exit. The obsidian command-line tool usually
// exits on SIGTERM, but not always: on 2026-12-14 a guide run waited 14 hours
// on one call that had been sent SIGTERM after 30 s (COM-75). Here a call past
// its limit is killed with SIGKILL, which it cannot ignore.

import { execFileSync } from "node:child_process";

// Run a command and return its output, killing it after `timeout` ms.
export const run = (command, args, { timeout = 60000, ...options } = {}) =>
  execFileSync(command, args, { encoding: "utf8", ...options, timeout, killSignal: "SIGKILL" });

// Call the obsidian CLI on the test vault. A call that fails or runs past its
// limit is retried; after the last attempt the run stops with a clear message.
// `label` (such as the shot being taken) starts the retry and failure messages.
export const obsidian = (args, { timeout = 30000, attempts = 3, label } = {}) => {
  const what = `${label ? `${label}: ` : ""}obsidian ${args[0]}`;
  for (let attempt = 1; ; attempt++) {
    try {
      return run("obsidian", ["vault=composure-test-vault", ...args], { timeout }).trim();
    } catch (error) {
      const why = error.signal === "SIGKILL" ? `no answer within ${timeout / 1000} s` : error.message.split("\n")[0];
      if (attempt >= attempts) {
        throw new Error(`${what} failed ${attempts} times (${why}); stopping the run`, { cause: error });
      }
      console.log(`retrying ${what} (${why})`);
    }
  }
};

// Obsidian cannot screenshot a minimised window: dev:screenshot then never
// answers. Bring the window back for the run and return a function that
// minimises it again afterwards, if it was minimised to begin with.
export const showWindow = () => {
  const was = obsidian(["eval", "code=(() => { const m = electronWindow.isMinimized(); if (m) electronWindow.restore(); electronWindow.show(); return String(m); })()"]).replace(/^=> /, "") === "true";
  if (was) console.log("Obsidian was minimised; restored it for the capture");
  return () => {
    if (was) obsidian(["eval", "code=electronWindow.minimize(); 'ok'"]);
  };
};
