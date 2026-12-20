<template>
  <Navbar style="margin-bottom: 0.5rem;"/>
  <PlayPart v-for="value in arr"/>
  <div><button @click="() => { arr.push(1) }">+</button></div>
</template>

<script setup lang="ts">
import PlayPart from '~/components/PlayPart.vue';

const arr = ref([1]);
</script>
