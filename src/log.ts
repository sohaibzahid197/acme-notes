export function debug(...args: unknown[]) {
  if (process.env.DEBUG) console.log(...args);
}
