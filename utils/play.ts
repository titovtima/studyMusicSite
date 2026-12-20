import musicTheory from '@titovtima/music-theory';

const audios: HTMLAudioElement[] = [];
if (import.meta.client) {
  for (let i = 0; i < 48; i++) {
    audios.push(new Audio(`/sounds/${i}.mp3`));
    audios[i].preload = 'auto';
  }
}

export function playNotes(notesIds: number[]) {
  for (let note = 0; note < 48; note++) {
    audios[note].pause();
    audios[note].currentTime = 0;
  }
  for (let note of notesIds) {
    audios[note].play();
  }
}

export function playChord(chord: musicTheory.Chord, bass: boolean) {
  let notesIds = musicTheory.getChordNotes(chord).map(note => note.noteId);
  notesIds = notesIds.map(id => id + 12);
  playNotes(notesIds);
}


