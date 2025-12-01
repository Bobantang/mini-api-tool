import { createPinia, defineStore } from 'pinia'

// 定义状态类型
export interface EnvItem {
  name: string
  baseUrl: string
}

export interface RequestHistoryItem {
  time: string
  method: string
  url: string
  header: string
  data: string
  response: any
}

interface MainState {
  requestHistory: RequestHistoryItem[]
  envList: EnvItem[]
  currentEnv: string
  theme: 'light' | 'dark'
}

export const useMainStore = defineStore('main', {
  state: (): MainState => ({
    requestHistory: [],
    envList: [
      { name: '本地', baseUrl: 'http://localhost:3000' },
      { name: '测试', baseUrl: 'https://test-api.com' }
    ],
    currentEnv: '本地',
    theme: 'light'
  }),
  actions: {
    addHistory(item: RequestHistoryItem) {
      this.requestHistory.unshift(item)
      if (this.requestHistory.length > 10) this.requestHistory.pop()
    },
    clearHistory() {
      this.requestHistory = []
    },
    setTheme(theme: 'light' | 'dark') {
      this.theme = theme
    }
  }
})

export default createPinia()