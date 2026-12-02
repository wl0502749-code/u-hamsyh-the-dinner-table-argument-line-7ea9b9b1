import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const line =
  "Mom spent six hours cooking this meal and Dad ruined it in six seconds — can we at least pretend the turkey is the only thing getting carved tonight?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
chmodSync("/output/entry.txt", 0o644);
console.log(line);
