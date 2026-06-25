import { readdir } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

async function collectJavaScriptFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    const fullPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      files.push(...(await collectJavaScriptFiles(fullPath)));
    } else if (entry.isFile() && entry.name.endsWith(".js")) {
      files.push(fullPath);
    }
  }

  return files;
}

const files = [];

for (const directory of ["src", "test", "scripts"]) {
  files.push(...(await collectJavaScriptFiles(directory)));
}

for (const file of files) {
  const result = spawnSync(process.execPath, ["--check", file], {
    encoding: "utf8"
  });

  if (result.status !== 0) {
    console.error(`Syntaxfehler in ${file}`);
    console.error(result.stderr);
    process.exit(result.status || 1);
  }
}

console.log(`${files.length} JavaScript-Dateien erfolgreich geprüft.`);
