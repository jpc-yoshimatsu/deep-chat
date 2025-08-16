import { defineStore } from 'pinia'
import type { TestObject } from '~/types/store.ts'

/**
 * メインストアの定義
 */
export const useMainStore = defineStore('main', {
  state: () => ({
    /** テストリスト */
    testList: [] as TestObject[],
  }),

  getters: {
    /**
     * テストリストを取得
     */
    gettersTestList: (state) => state.testList,
  },

  actions: {
    /**
     * テストリストをモックデータで更新（テスト用）
     */
    async setTestList(): Promise<void> {
      this.testList = [
        {
          id: 1,
          title: 'Storeから取得したTitle(store/index.tsに定義)',
          content: 'テストContent',
          description: 'テストDescription',
          createdAt: '2025-05-01',
        },
      ]
    },

    /**
     * ニュースリストの初期化
     */
    async initTestList(): Promise<void> {
      if (this.testList.length !== 0) return
      await this.setTestList()
    },

    /**
     * エラー通知
     */
    async notifyDevelopers({
      type,
      path,
      errorCode,
      message,
    }: {
      type: string
      path: string
      errorCode: number
      message: string
    }) {
      try {
        // const content: NotifyClientErrorInfo = {}
        // if (type === 'エラー通知') {
        //   content.title = 'メガエッグ：クライアント側でエラーが発生しました'
        //   content.text = `発生ページ：${path}\nエラー文：${message}\nエラーコード：${errorCode}`
        // }
        // await client.graphql({
        //   query: gqlMutations.notifyClientError,
        //   variables: { input: { ...content } },
        //   authMode: 'iam',
        // })
      } catch (e) {
        console.log(e)
      }
    },
  },
})
