<script setup lang="ts">
const { globalFooterList } = useSitemap()
const { $analyticsCount } = useNuxtApp()
</script>
<template>
  <v-footer>
    <div class="limiter-1000 mx-auto d-flex">
      <NuxtLink
        v-for="(item, i) in globalFooterList"
        :key="i"
        v-ripple
        :to="item.to"
        class="d-flex align-center pa-3"
        @click="$analyticsCount(`${item.to}`, `${item.text}/フッター`)"
      >
        <span class="en">{{ item.enText }}</span>
        <span class="ja">{{ item.text }}</span>
        <v-icon color="grey-900" size="24">mdi-light:arrow-right</v-icon>
      </NuxtLink>
    </div>
  </v-footer>
</template>

<style lang="scss" scoped>

</style>
