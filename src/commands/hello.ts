import { Command } from "commander";
import { logger } from "../utils/logger";

export function helloCommand() {
  return new Command("hello")
    .description("Print a quick smoke-test greeting.")
    .argument("[name]", "name to greet", "developer")
    .action((name: string) => {
      logger.success(`Hello, ${name}!`);
    });
}
