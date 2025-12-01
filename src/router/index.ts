import { createRouter, createWebHistory } from 'vue-router';
import type { RouteRecordRaw } from 'vue-router'; // 单独导入类型
// 在文件顶部导入页面组件
import RequestPage from '../pages/RequestPage.vue';
import HistoryPage from '../pages/HistoryPage.vue';
import MockPage from '../pages/MockPage.vue';

// 定义路由类型
const routes: Array<RouteRecordRaw> = [
  { path: '/', redirect: '/request' },
  { path: '/request', component: RequestPage },
  { path: '/history', component: HistoryPage },
  { path: '/mock', component: MockPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router