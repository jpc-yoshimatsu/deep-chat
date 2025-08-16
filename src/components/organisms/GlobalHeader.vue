<script lang="ts" setup>
/* データ準備 */
import { useDisplay } from 'vuetify'
const { $analyticsCount } = useNuxtApp()
// const route = useRoute();
/* 画像データ */

/* 各データ */
// ヘッダー開閉変数
const drawer = ref(false)
// sitemap情報
const { drawerMenuList, globalHeaderList } = useSitemap()
// ページ最上部へ移動
const returnTop = (): void => {
  window.scrollTo({ left: 0, top: 0, behavior: 'smooth' })
}
const { smAndUp } = useDisplay() // Vuetifyのbreakpointオブジェクトを取得
</script>

<template>
  <v-navigation-drawer
    v-model="drawer"
    app
    temporary
    dark
    color="primary"
    location="end"
    width="300"
    class="navigation-drawer"
  >
    <div class="drawer-header px-4 py-4">
      <div class="d-flex align-center justify-space-between">
        <div class="title">
          <v-icon color="white" class="mr-1"> mdi-menu </v-icon>
          MENU
        </div>
        <v-btn
          icon
          size="36"
          color="rgba(0, 56, 181, 0.2)"
          @click="drawer = false"
        >
          <v-icon color="white">mdi-close</v-icon>
        </v-btn>
      </div>
    </div>
    <v-list dense text class="pt-0">
      <v-divider class="mb-4" />
      <template v-for="(item, i) in drawerMenuList" :key="i">
        <v-list-item
          :to="item.to"
          exact
          nuxt
          class="drawer-item"
          @click="$analyticsCount(item.to, item.text)"
        >
          <v-list-item-title class="navigation-drawer-text">
            <div class="d-flex align-center justify-space-between px-2">
              {{ item.text }}
              <v-icon>mdi-light:arrow-right</v-icon>
            </div>
          </v-list-item-title>
        </v-list-item>
      </template>
    </v-list>
  </v-navigation-drawer>
  <v-app-bar
    app
    absolute
    :height="smAndUp ? '80' : '64'"
    class="global-header px-2 px-md-8"
  >
    <div class="pl-2 pl-md-0 d-flex align-end">
      <nuxt-link class="site-logo d-block" to="/" @click="returnTop">
        LOGO
      </nuxt-link>
    </div>
    <v-spacer />
    <div class="global-header-menu align-stretch d-none d-md-flex">
      <template v-for="(item, i) in globalHeaderList" :key="i">
        <v-btn
          :to="item.to"
          :text="item.text"
          variant="text"
          rounded="0"
          exact
          type="px-4 px-lg-6 header-btn"
          color="primary"
          height="64"
          @click="$analyticsCount(item.to, `ヘッダー/${item.text}`)"
        />
      </template>
    </div>
    <v-btn
      icon
      rounded
      large
      class="mr-0"
      @click.stop="
        ;(drawer = !drawer),
          $analyticsCount(
            'ドロワーメニュー開閉',
            'ヘッダードロワー/メニューボタン',
          )
      "
    >
      <v-icon color="grey-900"> mdi-menu </v-icon>
    </v-btn>
  </v-app-bar>
</template>

<style lang="scss" scoped>
.global-header {
  border-bottom: 1px solid tc(grey-100); // 任意
  @include link {
    text-decoration: none;
  }
}

.drawer-header {
  background: rgba(0, 56, 181, 0.4);
  font-weight: 700;
  letter-spacing: ls(100);
  // ハンバーガーメニューアイコンの微調整
  .title .v-icon {
    font-size: 22px; // 決め打ちにする
    top: -2px;
  }
}
.navigation-drawer {
  background: linear-gradient(
    50deg,
    #5500c7 5%,
    #0038b5 30%,
    #0038b5 57%,
    #00c7b3 100%
  );
  z-index: 20;
  .navigation-drawer-text {
    font-size: fluid(16, 17);
    .v-icon {
      color: rgba(white, 0.4);
    }
  }
}
// v-list上書き
#root .drawer-item {
  min-height: 64px;
  border-bottom: solid 1px rgba(white, 0.04);
}
</style>
