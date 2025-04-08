<template>
  <div style="padding: 2rem; display: flex; align-items: center; flex-direction: column;">
    <NuxtLink v-if="route.path != '/chords'" to="/chords"><h1 style="margin-bottom: 0;">Построить аккорд</h1></NuxtLink>
    <h1 v-else style="margin-bottom: 0;">Построить аккорд</h1>
    <div>
      <label>Нота:</label>
      <input ref="noteInput" list="chooseNoteDatalist"/>
      <datalist id="chooseNoteDatalist">
        <option v-for="note of notes">{{ note }}</option>
      </datalist>
      <!-- <span style="@media screen and (max-width: 800px) { display: block; }"></span> -->
      <span class="span-sep"></span>
      <!-- <br v-if="!isWideScreen"/> -->
      <label>Тип:</label>
      <input ref="chordTypeInput" list="chooseChordTypeDatalist"/>
      <datalist id="chooseChordTypeDatalist">
        <option v-for="chordType of chordTypes">{{ chordType }}</option>
      </datalist>
    </div>
    <div>или</div>
    <div style="margin-bottom: 1rem; align-items: center;">
      <label>Аккорд целиком:</label>
      <span class="span-sep"></span>
      <input ref="chordInput" list="chooseChordDatalist"/>
      <datalist id="chooseChordDatalist">
        <option v-for="chord of allChords">{{ chord }}</option>
      </datalist>
    </div>
  </div>
  <div style="display: flex; align-items: center; flex-direction: column;">
    <Piano :octaves="octaves" :pressed="pressed"/>
  </div>
  <div v-if="playButton" style="display: flex; align-items: center; flex-direction: column;">
    <!-- <div ref="playButtonRef" style="cursor: pointer;">Сыграть</div> -->
    <button ref="playButtonRef">Сыграть</button>
  </div>
</template>

<script setup lang="ts">
import musicTheory from '@titovtima/music-theory';

defineProps({
  'playButton': {
    type: Boolean,
    default: false
  }
});

const noteInput: Ref<any> = ref(null);
const chordTypeInput: Ref<any> = ref(null);
const chordInput: Ref<any> = ref(null);
const playButtonRef: Ref<any> = ref(null);

const route = useRoute();

let notes = ['C', 'C♭', 'C♯', 'D♭', 'D', 'D♯', 'E♭', 'E', 'E♯', 'F♭', 'F', 'F♯', 'G♭', 'G', 'G♯', 'A♭', 'A', 'A♯', 'B♭', 'B', 'B♯'];
let chordTypes = musicTheory.allChordTypes().map(value => value.name);

let allChords: string[] = [];
for (let note of notes) {
  for (let type of chordTypes) {
    allChords.push(note + type);
  }
}

const octaves = ref(1);
const pressed: Ref<number[]> = ref([]);

let chord: musicTheory.Chord | null = null;
let chordNotes: musicTheory.Note[] = [];

const audios: HTMLAudioElement[] = [];
if (import.meta.client) {
  for (let i = 0; i < 36; i++) {
    audios.push(new Audio(`/sounds/${i}.mp3`));
    audios[i].preload = 'auto';
  }
}

function playChord() {
  for (let note of chordNotes) {
    audios[note.noteId].pause();
    audios[note.noteId].currentTime = 0;
    audios[note.noteId].play();
  }
}

onMounted(() => {
  noteInput.value.oninput = () => { buildChord(); };
  chordTypeInput.value.oninput = () => { buildChord(); };
  chordInput.value.oninput = () => { buildChord(false); };
  chordInput.value.onkeyup = (e: KeyboardEvent) => {
    if (e.key == 'Enter') {
      playChord();
    }
  }
  if (playButtonRef.value) {
    playButtonRef.value.onmousedown = (e: Event) => {
      e.preventDefault();
      playChord();
    }
  }
});

function buildChord(fromNoteInput: boolean = true) {
  if (fromNoteInput) {
    chordInput.value.value = noteInput.value.value + chordTypeInput.value.value;
  } else {
    let note = musicTheory.noteFromString(chordInput.value.value.replace(/#/, '♯').replace(/b/, '♭'));
    let noteString = '';
    if (note != undefined)
      noteString = musicTheory.noteName(note);
    noteInput.value.value = noteString;
    chordTypeInput.value.value = chordInput.value.value.substr(noteString.length);
  }
  let chordString = chordInput.value.value.replace(/#/, '♯').replace(/b/, '♭');
  if (allChords.includes(chordString)) {
    try {
      chord = musicTheory.chordFromName(chordString, 'English');
      chordNotes = musicTheory.getChordNotes(chord);
      pressed.value = chordNotes.map(note => note.noteId);
      octaves.value = Math.max(1, ...chordNotes.map(note => Math.floor(note.noteId / 12) + 1));
    } catch(e) {
      pressed.value = [];
      octaves.value = 1;
      chord = null;
      chordNotes = [];
    }
  } else {
    pressed.value = [];
    octaves.value = 1;
  }
}
</script>

<style scoped>
input {
  border: 1px solid #000;
  margin: 0 0.5rem 0 0;
}

@media screen and (max-width: 800px) {
  .span-sep {
    display: block;
  }
}
</style>
