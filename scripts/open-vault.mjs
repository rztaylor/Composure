#!/usr/bin/env node
// Opens the test vault in Obsidian with what was just installed in it (`make run`, COM-131).
// A window that was open before keeps the old plugin in memory, so it is reloaded; one that
// loaded after this script started has the new files already. Asking the window needs Obsidian's
// command-line interface; without an answer the script says what to do by hand.
import { obsidian, run } from "./run.mjs";

const started = Date.now();
const opener = { darwin: "open", linux: "xdg-open" }[process.platform];
if (!opener) {
  console.log("Open composure-test-vault in Obsidian. If it is open already, run the command \"Reload app without saving\".");
  process.exit(0);
}
run(opener, ["obsidian://open?vault=composure-test-vault"], { stdio: "ignore" });

// When the vault's window loaded, in ms, or null while Obsidian is starting or does not answer.
const loadedAt = () => {
  try {
    return Number(obsidian(["eval", "code=performance.timeOrigin"], { timeout: 5000, attempts: 1, quiet: true }).replace(/^=> /, "")) || null;
  } catch {
    return null;
  }
};

let loaded = loadedAt();
while (loaded === null && Date.now() - started < 10000) {
  await new Promise((r) => setTimeout(r, 1000));
  loaded = loadedAt();
}

if (loaded === null) {
  console.log("Opened composure-test-vault. Obsidian's command line does not answer, so if the vault was open already, run the command \"Reload app without saving\" there to load this build. Restarting Obsidian usually brings the command line back.");
} else if (loaded >= started) {
  console.log("Opened composure-test-vault with this build.");
} else {
  obsidian(["reload"], { timeout: 20000, attempts: 1 });
  console.log("Reloaded composure-test-vault with this build.");
}
