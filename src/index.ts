#!/usr/bin/env bun
import { Command } from "commander";
import { helloCommand } from "./commands/hello";
import { initCommand } from "./commands/init";

const commandNames = new Set(["init", "hello", "help"]);

export function createProgram() {
  const program = new Command();

  program
    .name("devtool")
    .description("Generate Bun + TypeScript CLI starter projects.")
    .version("0.1.0");

  program.addCommand(initCommand());
  program.addCommand(helloCommand());

  return program;
}

export function normalizeCreateArgv(argv: string[]) {
  const [, , firstArg] = argv;

  if (
    firstArg &&
    !firstArg.startsWith("-") &&
    !commandNames.has(firstArg.toLowerCase())
  ) {
    return [argv[0], argv[1], "init", ...argv.slice(2)];
  }

  return argv;
}

if (import.meta.main) {
  createProgram().parseAsync(normalizeCreateArgv(process.argv));
}
