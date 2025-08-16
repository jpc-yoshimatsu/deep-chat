<script setup lang="ts">
/* props */
export interface Props {
  to?: string
  href?: string
  iconLeft?: string
  iconRight?: string
  text?: string
  color?: string
  maxWidth?: string
  width?: string
  height?: string
  iconColor?: string
  iconSize?: string
  type?: string // 通常class
  size?: string // x-small, small, large, x-large
  theme?: string // x-small, small, large, x-large
  rounded?: string // 0, xs, sm, x-large, lg, xl
  block?: boolean
  disabled?: boolean
  exact?: boolean
}
const props = withDefaults(defineProps<Props>(), {
  to: '',
  href: '',
  iconLeft: '',
  iconRight: '',
  text: '',
  color: '',
  maxWidth: '',
  width: '',
  height: '',
  iconColor: '',
  iconSize: '',
  type: '', // 通常class
  size: '', // x-small, small, large, x-large
  theme: 'light', // dark, light
  rounded: 'sm', // 0, xs, sm, x-large, lg, xl
  block: false,
  disabled: false,
  exact: true,
})

// いつか統一したい
const isExact = computed(() => {
  const route = useRoute()
  const fullPath = route.fullPath
  const link = props.to
  if (fullPath === link) return true
})
</script>

<template>
  <v-btn
    v-if="href"
    :href="href"
    :width="width"
    :max-width="maxWidth"
    :height="height"
    :color="color"
    :block="block"
    :size="size"
    :theme="theme"
    :rounded="rounded"
    :exact="exact"
    target="_blank"
    nuxt
    flat
    rel="noopener"
    :class="type"
  >
    <v-icon
      v-if="iconLeft"
      class="mr-1 icon-left"
      :color="iconColor"
      :size="iconSize"
    >
      {{ iconLeft }}
    </v-icon>
    <span v-if="text" class="inner-text">{{ text }}</span>
    <v-icon
      v-if="iconRight"
      class="ml-1 icon-right"
      :color="iconColor"
      :size="iconSize"
    >
      {{ iconRight }}
    </v-icon>
    <slot name="content" />
  </v-btn>
  <v-btn
    v-else
    v-bind="$attrs"
    :to="to"
    :max-width="maxWidth"
    :width="width"
    :height="height"
    :color="color"
    :block="block"
    :size="size"
    :theme="theme"
    :exact="exact"
    nuxt
    flat
    :rounded="rounded"
    :class="[{ 'common-active': isExact }, type]"
  >
    <v-icon
      v-if="iconLeft"
      class="mr-1 icon-left"
      :color="iconColor"
      :size="iconSize"
    >
      {{ iconLeft }}
    </v-icon>
    <span v-if="text" class="inner-text">{{ text }}</span>
    <v-icon
      v-if="iconRight"
      class="ml-1 icon-right"
      :color="iconColor"
      :size="iconSize"
    >
      {{ iconRight }}
    </v-icon>
    <slot name="content" />
  </v-btn>
</template>

<style lang="scss" scoped>
.v-btn {
  font-weight: 600;
  box-shadow: none;
  min-height: 36px;
  padding: 4px 16px;
  i {
    position: relative;
    top: 0;
  }
  &::before {
    display: none;
  }
  :deep(.v-btn__content) {
    height: 100%;
  }
}
</style>
