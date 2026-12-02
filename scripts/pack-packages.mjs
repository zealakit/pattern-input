import { execFileSync, spawnSync } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readdir,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join, posix, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const output = join(root, "artifacts");
const packages = [
  "@zealakit/pattern-input",
  "@zealakit/pattern-input-vanilla",
  "@zealakit/pattern-input-react",
  "@zealakit/pattern-input-vue",
  "@zealakit/pattern-input-svelte",
];

async function walk(dir) {
  const entries = await readdir(dir);
  const files = [];
  for (const name of entries) {
    const full = join(dir, name);
    const info = await stat(full);
    if (info.isDirectory()) {
      files.push(...(await walk(full)));
    } else {
      files.push(full);
    }
  }
  return files;
}

async function sanitizeTarball(tarball) {
  const stage = await mkdtemp(join(tmpdir(), "pattern-input-pack-"));
  try {
    execFileSync("tar", ["-xzf", tarball, "-C", stage]);
    const pkgDir = join(stage, "package");
    const files = await walk(pkgDir);
    for (const file of files) {
      const rel = relative(pkgDir, file).replaceAll("\\", "/");
      if (rel.startsWith("dist/vendor/core")) {
        throw new Error(`${tarball}: unexpected ${rel}`);
      }
    }

    const manifestPath = join(pkgDir, "package.json");
    const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
    delete manifest.devDependencies;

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
          throw new Error(
            `${tarball}: ${field}.${dep} contains forbidden protocol "${range}"`,
          );
        }
      }
    }

    await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
    const packFiles = (await walk(pkgDir))
      .map((file) => relative(stage, file).split(sep).join(posix.sep))
      .sort();
    const listFile = join(stage, ".tar-files");
    await writeFile(listFile, `${packFiles.join("\n")}\n`);
    await rm(tarball, { force: true });
    execFileSync("tar", ["-czf", tarball, "-C", stage, "-T", listFile], {
      env: { ...process.env, COPYFILE_DISABLE: "1" },
    });
  } finally {
    await rm(stage, { recursive: true, force: true });
  }
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const name of packages) {
  const result = spawnSync(
    "pnpm",
    ["--filter", name, "pack", "--pack-destination", output],
    { cwd: root, stdio: "inherit" },
  );
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

for (const file of await readdir(output)) {
  if (file.endsWith(".tgz")) {
    await sanitizeTarball(join(output, file));
    console.log(`packed ${file}`);
  }
}
