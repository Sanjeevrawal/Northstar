import { spawnSync } from "node:child_process";

const mode = process.argv[2] ?? "check";
const port = process.env.PORT ?? "4321";
const env = {
  ...process.env,
  ASTRO_TELEMETRY_DISABLED: "1",
  CI: "1"
};

function run(command, args) {
  const isWindows = process.platform === "win32";
  const result = spawnSync(command, args, {
    stdio: "inherit",
    env,
    shell: false
  });

  if (result.error && isWindows) {
    const retry = spawnSync([command, ...args].join(" "), {
      stdio: "inherit",
      env,
      shell: true
    });

    if (retry.status !== 0) {
      process.exit(retry.status ?? 1);
    }
    return;
  }

  if (result.status !== 0 || result.error) {
    process.exit(result.status ?? 1);
  }
}

if (mode === "dev") {
  run("astro", ["dev", "--host", "127.0.0.1", "--port", port]);
  process.exit(0);
}

if (mode === "preview") {
  run("astro", ["preview", "--host", "127.0.0.1", "--port", port]);
  process.exit(0);
}

run("astro", ["check"]);

if (mode === "build") {
  run("astro", ["build"]);
}

run("node", ["scripts/validate-content.mjs"]);
