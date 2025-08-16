<script setup lang="ts">
export interface Props {
  isDisplay: boolean
}
const props = withDefaults(defineProps<Props>(), {
  isDisplay: false,
})
</script>

<template>
  <v-overlay :model-value="props.isDisplay" class="align-center justify-center">
    <v-progress-circular indeterminate size="64" color="white" />
  </v-overlay>
</template>
