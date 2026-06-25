import { cp, mkdir, rm, writeFile } from "node:fs/promises";

await rm("dist", { recursive: true, force: true });
await mkdir("dist", { recursive: true });
await cp("src", "dist", { recursive: true });
await writeFile(
  "dist/build-info.json",
  JSON.stringify(
    {
      createdAt: new Date().toISOString(),
      commit: process.env.GITHUB_SHA || "local"
    },
    null,
    2
  )
);

console.log("Build erfolgreich: dist/ wurde erzeugt.");
