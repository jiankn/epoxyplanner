import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";

export const marker = "assets/indexnow-release.txt";

export function indexablePaths(pages) {
  return pages.filter(page => page.indexable !== false && page.includeInSitemap !== false)
    .map(page => page.slug ? `/${page.slug}/` : "/").sort();
}

export function fingerprint(dir, paths) {
  const hash = createHash("sha256");
  for (const route of paths) {
    hash.update(route).update("\0").update(fs.readFileSync(path.join(dir, route, "index.html"))).update("\0");
  }
  return hash.digest("hex");
}

export function changedPaths(oldDir, newDir, paths) {
  // The first release with a marker establishes a baseline after unverified deployments.
  if (!fs.existsSync(path.join(oldDir, marker))) return paths;
  return paths.filter(route => {
    const old = path.join(oldDir, route, "index.html");
    return !fs.existsSync(old) ||
      !fs.readFileSync(old).equals(fs.readFileSync(path.join(newDir, route, "index.html")));
  });
}
