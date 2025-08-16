<script setup lang="ts">
// 定数の定義
const descText404 = 'お探しのページは見つかりませんでした。'
const descTextOthers = 'エラーが発生しました。'

type ErrorObject = {
  statusCode: number
  message: string
}

const props = withDefaults(
  defineProps<{
    error?: ErrorObject
  }>(),
  {
    error: () => ({ statusCode: 500, message: 'Unknown error' }),
  },
)

const isNotFound = computed(() => {
  return props.error.statusCode === 404 || props.error.message === '404'
})

// コンピューテッドプロパティの定義
const message = computed(() => {
  return isNotFound.value ? descText404 : descTextOthers
})

// ページタイトルの設定
useHead({
  title: computed(() =>
    props.error.statusCode === 404 ? descText404 : descTextOthers,
  ),
  titleTemplate: null,
})

const { $notifyError } = useNuxtApp()

// エラーログの通知
onMounted(async () => {
  console.error(props.error)
  // 404エラーの通知回避 2025.04.11
  if (!isNotFound.value) {
    await $notifyError(props.error, '共通')
  }
})
</script>

<template>
  <!-- nuxt3からlayouts/default.vueを通さなくなったので、自身でv-app宣言必要 -->
  <v-app id="root">
    <div>
      <GlobalHeader />
      <v-main>
        <div class="pa-4 text-center">
          <h1>エラーが発生しました</h1>
          <p>{{ message }}</p>
        </div>
      </v-main>
      <GlobalFooter />
      <CopyRight />
    </div>
  </v-app>
</template>

<style scoped lang="scss">
h1 {
  font-size: fluid(19, 23);
}
p {
  font-size: fluid(15, 16);
}
</style>
