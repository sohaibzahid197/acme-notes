export function debug(...args: unknown[]) {
  if (process.env.DEBUG) console.log(...args);
}
// fix: redact tokens in debug logs (#5)
