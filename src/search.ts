export function search(notes: { body: string }[], q: string) {
  return notes.filter((n) => n.body.includes(q));
}
