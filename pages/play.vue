<template>
  <Navbar style="margin-bottom: 0.5rem;"/>
  <!-- <h1 style="text-align: center;"></h1> -->
  <textarea ref="chordsInput"
        style="width: 100%; border: 1px solid black; min-height: 10rem; font-family: 'JBMusic'; field-sizing: content;"></textarea>
  <input ref="beatsNumInput" type="text"/>
  <input ref="rythmInput" type="text"/>
  <input ref="bpmInput" type="number" />
  <button @click="play()">Play</button>
  <button @click="stop()">Stop</button>
</template>

<script setup lang="ts">
import musicTheory from '@titovtima/music-theory';
import { playChord } from '~/utils/play';

const chordsInput: Ref<HTMLTextAreaElement | null> = ref(null);
const beatsNumInput: Ref<HTMLInputElement | null> = ref(null);
const rythmInput: Ref<HTMLInputElement | null> = ref(null);
const bpmInput: Ref<HTMLInputElement | null> = ref(null);

const intervals: number[] = [];
const timeouts: number[] = [];

function play() {
  if (!chordsInput.value) return
  if (!beatsNumInput.value) return
  if (!rythmInput.value) return
  if (!bpmInput.value) return
  let cInp = chordsInput.value.value.split('[');
  let chords = [];
  for (let i = 1; i < cInp.length; i += 2) {
    chords.push({chord: musicTheory.chordFromString(cInp[i]), beats: Number(cInp[i+1].substring(0, cInp[i+1].length - 1))});
  }
  let beatsNum = Number(beatsNumInput.value.value);
  let rythm = rythmInput.value.value.split(' ').map(it => Number(it));
  let beat = 60 * 1000 / Number(bpmInput.value.value);
  console.log(chords);
  let sumLength = chords.map(chord => chord.beats).reduce((p, c) => p + c, 0);
  let curChord = chords[0].chord;
  console.log(sumLength);

  let passBeats = 0;
  for (let chord of chords) {
    timeouts.push(setTimeout(() => {
      curChord = chord.chord;
      intervals.push(setInterval(() => {
        curChord = chord.chord;
      }, sumLength * beat));
    }, passBeats * beat));
    passBeats += chord.beats;
  }

  let delay = 50;

  for (let p of rythm) {
    timeouts.push(setTimeout(() => {
      if (curChord != null)
        playChord(curChord, true);
      intervals.push(setInterval(() => {
        if (curChord != null)
          playChord(curChord, true);
      }, beatsNum * beat));
    }, (p - 1) * beat + delay));
  }
}

function stop() {
  for (let t of timeouts) {
    clearTimeout(t);
  }
  for (let i of intervals) {
    clearInterval(i);
  }
}
</script>

<style scoped>
input {
  display: block;
  border: 1;
}
</style>
