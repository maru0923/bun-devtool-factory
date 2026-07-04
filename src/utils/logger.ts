export const logger = {
  info(message: string) {
    console.log(message);
  },
  success(message: string) {
    console.log(`Success: ${message}`);
  },
  warn(message: string) {
    console.warn(`Warning: ${message}`);
  },
  error(message: string) {
    console.error(`Error: ${message}`);
  },
};
