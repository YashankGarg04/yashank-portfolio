import fs from "node:fs";
const kb = JSON.parse(fs.readFileSync("data/knowledge.json", "utf8"));
const arr = Array.isArray(kb) ? kb : kb.entries ?? [];
console.log("version:", kb.version, "| entries:", arr.length);
arr.forEach((e, i) => {
  const ok = e.id && e.title && Array.isArray(e.tags) && String(e.content ?? "").trim();
  console.log(ok ? "OK  " : "BAD ", i, e.id ?? "(no id)", e.core ? "[core]" : "");
});