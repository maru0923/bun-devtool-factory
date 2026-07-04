import { mkdir, rm, writeFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";
import { Command } from "commander";
import { createTemplateFiles } from "../templates";
import { logger } from "../utils/logger";

type InitOptions = {
  force?: boolean;
  packageManager: string;
};

const supportedPackageManagers = new Set(["bun"]);

export async function initProject(name: string, options: InitOptions) {
  const targetDir = resolve(process.cwd(), name);
  const projectName = basename(targetDir);
  const packageManager = options.packageManager ?? "bun";

  if (!supportedPackageManagers.has(packageManager)) {
    throw new Error(`Unsupported package manager: ${packageManager}`);
  }

  if (options.force) {
    await rm(targetDir, { force: true, recursive: true });
  }

  await mkdir(targetDir, { recursive: false });

  const files = createTemplateFiles({ name: projectName, packageManager });

  for (const [filePath, content] of files) {
    const destination = join(targetDir, filePath);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, content, "utf8");
  }

  logger.success(`Created ${projectName}`);
  logger.info("");
  logger.info("Next steps:");
  logger.info(`  cd ${name}`);
  logger.info("  bun install");
  logger.info("  bun run dev");
  logger.info("  bun run build");
}

export function initCommand() {
  return new Command("init")
    .description("Create a new Bun + TypeScript CLI project.")
    .argument("<name>", "project directory name")
    .option(
      "-f, --force",
      "overwrite the target directory if it already exists",
    )
    .option("--package-manager <manager>", "package manager to use", "bun")
    .action(async (name: string, options: InitOptions) => {
      try {
        await initProject(name, options);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        logger.error(message);
        process.exitCode = 1;
      }
    });
}
