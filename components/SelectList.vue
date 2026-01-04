<template>
  <ul v-bind="$attrs">
    <li v-for="option in options" :class="{ active: selected == option }"
        @click="() => {
          if (selected == option && deselect) $emit('update:selected', null);
          else $emit('update:selected', option);
        }">
      {{ option }}
    </li>
  </ul>
</template>

<script setup lang="ts">
defineProps<{
  options: (string | null)[],
  selected: string | null,
  deselect: boolean
}>();

defineEmits(['update:selected']);
</script>

<style scoped>
li {
  font-family: 'JBMusic', monospace;
  display: inline-block;
  border-bottom: 1px solid black;
  margin-left: 0.25rem;
  min-width: 1.25rem;
  cursor: pointer;
}

li.active {
  font-weight: 700;
  border-bottom-width: 2px;
  cursor: default;
}
</style>
