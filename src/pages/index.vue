<script setup lang="ts">
/* ページ情報 */
const config = useRuntimeConfig()
useHead({
  title: config.public.title,
  titleTemplate: '%s',
})

/* ストア */
const store = useMainStore()
const testList = computed(() => store.gettersTestList)

onMounted(async () => {
  await store.setTestList()
})
</script>

<template>
  <div class="max-w-[800px] mx-auto px-4">
    <h1 class="mt-3">TOP(pages/index.vue)</h1>
    <!-- Storeデータ呼び出しテスト -->
    <div v-for="item in testList" :key="item.id" class="mt-4">
      <h2>{{ item.title }}</h2>
      <p>{{ item.content }}</p>
      <p>{{ item.description }}</p>
      <p>{{ item.createdAt }}</p>
    </div>
    <!-- NuxtPictureCard使用テスト -->
    <NuxtPictureCard
      src="img_lazy.jpg"
      alt="テストイメージ"
      widths="xs:30px md:60px lg:90px"
      class="mt-2"
    >
      <template #content>
        <div class="flex align-center text-center">asdf</div>
      </template>
    </NuxtPictureCard>
  </div>
</template>
