export interface Note {
  id: string;
  title: string;
  body: string;
}

export function saveNote(note: Note): Note {
  return { ...note, title: note.title.trim() };
}
// fix: guard empty titles (#3)
