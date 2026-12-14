#!/usr/bin/env node
// AC-9 / FR-27..FR-29 release gates, run against the packed tarballs.
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const artifacts = join(root, "artifacts");
const targets = ["core", "vanilla", "react", "vue", "svelte"];
const expectedPeersByTarget = {
  core: ["@zealakit/ui-engine"],
  vanilla: ["@zealakit/pattern-input", "@zealakit/ui-engine"],
  react: [
    "@zealakit/pattern-input",
    "@zealakit/ui-engine",
    "react",
    "react-dom",
  ],
  vue: ["@zealakit/pattern-input", "@zealakit/ui-engine", "vue"],
  svelte: ["@zealakit/pattern-input", "@zealakit/ui-engine", "svelte"],
};

const errors = [];
const fail = (message) => errors.push(message);

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

function checkManifest(dir, target) {
  const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  const name = manifest.name;

  if (manifest.private === true) fail(`${name}: must not be private`);
  if (manifest.type !== "module") fail(`${name}: type must be module`);
  if (target === "svelte") {
    if (
      JSON.stringify(manifest.sideEffects) !== JSON.stringify(["**/*.svelte"])
    ) {
      fail(`${name}: sideEffects must be ["**/*.svelte"]`);
    }
  } else if (manifest.sideEffects !== false) {
    fail(`${name}: sideEffects must be false`);
  }
  if (manifest.files?.join(",") !== "dist,README.md,LICENSE") {
    fail(`${name}: files must be dist, README.md, LICENSE`);
  }
  if (!manifest.exports?.["."]?.types || !manifest.exports["."].import) {
    fail(`${name}: exports must provide types + import`);
  }
  if (target === "core") {
    if (
      !manifest.exports?.["./attach"]?.types ||
      !manifest.exports["./attach"].import
    ) {
      fail(`${name}: exports["./attach"] must provide types + import`);
    }
    if (manifest.exports?.["./dom"]) {
      fail(`${name}: exports["./dom"] must not be exposed`);
    }
  }
  if (!(manifest.engines?.node ?? "").includes("20")) {
    fail(`${name}: engines.node must require >=20`);
  }
  const deps = Object.keys(manifest.dependencies ?? {});
  if (deps.length > 0) {
    fail(`${name}: runtime dependencies must be empty, got ${deps}`);
  }
  if (
    manifest.devDependencies &&
    Object.keys(manifest.devDependencies).length > 0
  ) {
    fail(`${name}: devDependencies must be stripped from packed tarball`);
  }
  const peers = Object.keys(manifest.peerDependencies ?? {}).sort();
  const expectedPeers = [...expectedPeersByTarget[target]].sort();
  if (JSON.stringify(peers) !== JSON.stringify(expectedPeers)) {
    fail(
      `${name}: peerDependencies must be ${expectedPeers.join(", ") || "none"}, got ${peers.join(", ") || "none"}`,
    );
  }
  for (const field of [
    "dependencies",
    "peerDependencies",
    "optionalDependencies",
  ]) {
    for (const [dep, range] of Object.entries(manifest[field] ?? {})) {
      if (
        typeof range === "string" &&
        /^(workspace:|link:|file:)/.test(range)
      ) {
        fail(`${name}: ${field}.${dep} has forbidden protocol "${range}"`);
      }
    }
  }
}

function checkContents(dir, name) {
  const files = walk(dir);
  for (const file of files) {
    const rel = relative(dir, file).replaceAll("\\", "/");
    if (rel.startsWith("dist/vendor/core")) {
      fail(`${name}: unexpected bundled vendor/core file ${rel}`);
    }
    if (/\.(css|scss|less)$/.test(file)) {
      fail(`${name}: unexpected stylesheet ${rel}`);
    }
  }
  for (const file of files.filter((entry) => entry.endsWith(".js"))) {
    const source = readFileSync(file, "utf8");
    if (source.includes("@zealakit/pattern-input-core")) {
      fail(
        `${name}: unresolved legacy core specifier in ${relative(dir, file)}`,
      );
    }
    if (/\bclassName\s*=|\bclassList\.|\.style\./.test(source)) {
      fail(`${name}: style/class write in ${relative(dir, file)}`);
    }
  }
}

function checkImport(target, packageDir) {
  const entry =
    target === "svelte"
      ? join(packageDir, "dist/fields/number-input.js")
      : join(packageDir, "dist/index.js");
  const script = `
    const mod = await import(${JSON.stringify(pathToFileURL(entry).href)});
    const hasWindow = typeof window !== "undefined";
    console.log(Object.keys(mod).length > 0, hasWindow);
  `;
  const output = execFileSync(
    process.execPath,
    ["--input-type=module", "--eval", script],
    { cwd: packageDir, encoding: "utf8" },
  ).trim();
  if (output !== "true false") {
    fail(`${target}: import check failed (${output})`);
  }
}

const stagingRoot = mkdtempSync(join(tmpdir(), "pattern-input-check-"));
try {
  const rootNodeModules = join(root, "node_modules");
  if (existsSync(rootNodeModules)) {
    symlinkSync(rootNodeModules, join(stagingRoot, "node_modules"));
  }
  for (const target of targets) {
    const pkgJson = JSON.parse(
      readFileSync(join(root, "packages", target, "package.json"), "utf8"),
    );
    const slug = pkgJson.name.replace(/^@/, "").replace("/", "-");
    const tarball = join(artifacts, `${slug}-${pkgJson.version}.tgz`);
    const dir = join(stagingRoot, target);
    mkdirSync(dir, { recursive: true });
    execFileSync("tar", ["-xzf", tarball, "-C", dir]);
    const packageDir = join(dir, "package");
    const pkgNodeModules = join(root, "packages", target, "node_modules");
    if (existsSync(pkgNodeModules)) {
      symlinkSync(pkgNodeModules, join(dir, "node_modules"));
    }

    checkManifest(packageDir, target);
    checkContents(packageDir, pkgJson.name);
    checkImport(target, packageDir);
    console.log(`${pkgJson.name}: tarball checks passed`);
  }
} finally {
  rmSync(stagingRoot, { recursive: true, force: true });
}

if (errors.length > 0) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Package gates passed.");
