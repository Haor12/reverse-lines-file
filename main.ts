import * as fs from "node:fs";

function readInput(): string {
  const path = process.argv[2];
  if (!path || path === "-") {
    return fs.readFileSync(0, "utf8");
  }
  return fs.readFileSync(path, "utf8");
}

const input = readInput();
if (input.length > 0) {
  const lines = input.split("\n");
  if (lines[lines.length - 1] === "") {
    lines.pop();
  }
  lines.reverse();
  process.stdout.write(lines.join("\n") + "\n");
}
