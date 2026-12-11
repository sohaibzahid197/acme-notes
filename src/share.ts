let next = 1;
export function shareId(): string {
  return String(next++);
}
// fix: random share ids (#6)
