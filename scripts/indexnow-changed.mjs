// CI 用：对比上一次提交与本次提交的构建结果，找出内容有变化的页面，
// 等 Cloudflare 部署生效后，只把这些页面提交给 IndexNow。
// 用法：node scripts/indexnow-changed.mjs <旧 dist 目录> <新 dist 目录>
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { site, pages } from "../src/data/publication.mjs";
import { changedPaths, fingerprint, indexablePaths, marker } from "./indexnow-release.mjs";

const [oldDir, newDir] = process.argv.slice(2);
const paths = indexablePaths(pages);
const changed = changedPaths(oldDir, newDir, paths);

if (!changed.length) {
  console.log("IndexNow: no page content changed, skip.");
  process.exit(0);
}

const urls = changed.map(route => site.origin + route);
console.log(`IndexNow: ${urls.length} changed pages\n${urls.join("\n")}`);

// Cloudflare rewrites HTML for email protection and analytics. Compare the build digest instead.
const probeUrl = new URL(marker, site.origin);
const expected = fingerprint(newDir, paths);
if (fs.readFileSync(path.join(newDir, marker), "utf8") !== expected) {
  throw new Error("IndexNow: inconsistent local release digest");
}
const deadline = Date.now() + 15 * 60 * 1000;
let live = false;
while (Date.now() < deadline) {
  try {
    const res = await fetch(`${probeUrl}?indexnow=${Date.now()}`, { cache: "no-store", redirect: "error", signal: AbortSignal.timeout(15000) });
    if (res.ok && (await res.text()) === expected) {
      live = true;
      break;
    }
  } catch {}
  await new Promise((resolve) => setTimeout(resolve, 20000));
}
if (!live) {
  console.error(`IndexNow: ${probeUrl} not updated after 15 minutes, abort.`);
  process.exit(1);
}

execFileSync("node", [path.join("scripts", "indexnow.mjs"), ...urls], { stdio: "inherit" });
