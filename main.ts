import { mkdirSync, writeFileSync } from "node:fs";

function joke(): string {
  const parts = [
    "I told the lights to stay on until I finished the chapter,",
    "and they switched off at ten sharp,",
    "because the house held a vote and I lost the election to my own lamps.",
  ];
  return parts.join(" ");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", joke(), "utf8");
