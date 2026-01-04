<template>
  <Navbar style="margin-bottom: 0.5rem;"/>
  <h1 style="text-align: center;">Транспонировать</h1>
  <div style="display: flex; flex-direction: row; margin: 1rem; gap: 1rem;">
    <div style="flex: 1">
      <SelectList :deselect="true" :options="showOriginKeys" :selected="originKey ? keyName(originKey) : null" 
        @update:selected="value => originKey = value ? keyFromName(value): null"/>
      <textarea ref="originInput" @input="transpose"
        style="width: 100%; border: 1px solid black; min-height: 10rem; font-family: 'JBMusic'; field-sizing: content;"></textarea>
    </div>
    <div style="flex: 1">
      <SelectList :deselect="true" :options="showTargetKeys" :selected="targetKey ? keyName(targetKey) : null" 
        @update:selected="value => targetKey = value ? keyFromName(value) : null"/>
      <pre ref="resultText" style="font-family: 'JBMusic', Arial, Helvetica, sans-serif;"></pre>
    </div>
  </div>
</template>

<script setup lang="ts">
import pkg from '@titovtima/music-theory';
const {getCircleKeys, keyFromName, keyName, chordsTextFromPlainText, transposeChordsText, chordsTextToString} = pkg;

const originInput = useTemplateRef('originInput');
const resultText = useTemplateRef('resultText');

useHead({title: 'Транспонировать'});

const keysList = getCircleKeys();

const originKey: Ref<pkg.Key | null> = ref(null);
const targetKey: Ref<pkg.Key | null> = ref(null);

const showOriginKeys = computed(() => (targetKey.value ? keysList.filter(key => key.mode == targetKey.value!!.mode) : keysList)
  .map(key => keyName(key)));
const showTargetKeys = computed(() => (originKey.value ? keysList.filter(key => key.mode == originKey.value!!.mode) : keysList)
  .map(key => keyName(key)));

function transpose() {
  if (originInput.value == null || resultText.value == null) return;
  if (originKey.value && targetKey.value) {
    resultText.value.innerHTML = chordsTextToString(transposeChordsText(chordsTextFromPlainText(originInput.value.value), 
      originKey.value, targetKey.value));
  } else {
    resultText.value.innerHTML = "";
  }
}

watch([originKey, targetKey], transpose);
</script>
