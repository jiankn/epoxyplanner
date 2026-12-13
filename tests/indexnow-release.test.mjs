import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { changedPaths, fingerprint, indexablePaths, marker } from "../scripts/indexnow-release.mjs";

test("IndexNow ignores excluded URLs and detects a single edit even outside the probe page", t => {
  const paths = indexablePaths([{slug:"fr"}, {slug:""}, {slug:"faq",indexable:false},
    {slug:"embed",includeInSitemap:false}]);
  assert.deepEqual(paths, ["/", "/fr/"]);
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "indexnow-test-"));
  t.after(() => fs.rmSync(root, {recursive:true, force:true}));
  const old = path.join(root, "old");
  const current = path.join(root, "current");
  for (const dir of [old, current]) {
    fs.mkdirSync(path.join(dir, "fr"), {recursive:true});
    fs.writeFileSync(path.join(dir, "index.html"), "hello@example.com");
    fs.writeFileSync(path.join(dir, "fr/index.html"), "Bonjour");
  }
  assert.deepEqual(changedPaths(old, current, paths), paths);
  fs.mkdirSync(path.join(old, "assets"));
  fs.writeFileSync(path.join(old, marker), fingerprint(old, paths));
  assert.deepEqual(changedPaths(old, current, paths), []);
  assert.equal(fingerprint(old, paths), fingerprint(current, paths));
  fs.writeFileSync(path.join(current, "fr/index.html"), "Bonjour !");
  assert.notEqual(fingerprint(old, paths), fingerprint(current, paths));
  assert.deepEqual(changedPaths(old, current, paths), ["/fr/"]);
});
