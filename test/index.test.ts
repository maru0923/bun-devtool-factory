import { describe, expect, test } from "bun:test";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { initProject } from "../src/commands/init";
import { createProgram, normalizeCreateArgv } from "../src/index";

describe("devtool", () => {
  test("registers init and hello commands", () => {
    const program = createProgram();

    expect(program.name()).toBe("devtool");
    expect(program.commands.map((command) => command.name())).toContain("init");
    expect(program.commands.map((command) => command.name())).toContain(
      "hello",
    );
  });

  test("normalizes bun create positional usage to init", () => {
    expect(
      normalizeCreateArgv(["bun", "create-devtool", "sample-cli"]),
    ).toEqual(["bun", "create-devtool", "init", "sample-cli"]);
  });

  test("generates a Bun TypeScript CLI template", async () => {
    const cwd = process.cwd();
    const root = await mkdtemp(join(tmpdir(), "devtool-"));

    try {
      process.chdir(root);
      await initProject("sample-cli", { force: false, packageManager: "bun" });

      const packageJson = await Bun.file(
        join(root, "sample-cli", "package.json"),
      ).json();

      expect(packageJson.scripts.compile).toBe(
        "bun build src/index.ts --compile --outfile=dist/sample-cli",
      );
      expect(
        await Bun.file(join(root, "sample-cli", "src/index.ts")).exists(),
      ).toBe(true);
      expect(
        await Bun.file(
          join(root, "sample-cli", ".github/workflows/ci.yml"),
        ).exists(),
      ).toBe(true);
    } finally {
      process.chdir(cwd);
      await rm(root, { force: true, recursive: true });
    }
  });
});
