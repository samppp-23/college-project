import { readdir, stat } from "node:fs/promises";
import path from "node:path";

const assetsDir = path.resolve("dist/assets");
const budgetBytes = 250 * 1024;
const files = await readdir(assetsDir);
const jsFiles = files.filter((file) => file.endsWith(".js"));

let failed = false;
for (const file of jsFiles) {
  const size = (await stat(path.join(assetsDir, file))).size;
  const sizeKB = (size / 1024).toFixed(2);
  const status = size <= budgetBytes ? "OK" : "FAIL";
  if (status === "FAIL") failed = true;
  console.log(`${status} ${file}: ${sizeKB} kB (budget: 250 kB)`);
}

if (failed) process.exit(1);
