<template>
  <el-container style="height: 100vh;">
    <el-aside width="200px" style="background-color: #f5f5f5;">
      <el-menu :default-active="$route.path" class="el-menu-vertical-demo" router>
        <el-menu-item index="/request">
          <el-icon><Setting /></el-icon>
          <template #title>请求调试</template>
        </el-menu-item>
        <el-menu-item index="/history">
          <el-icon><Clock /></el-icon>
          <template #title>历史记录</template>
        </el-menu-item>
        <el-menu-item index="/mock">
          <el-icon><Document /></el-icon>
          <template #title>Mock工具</template>
        </el-menu-item>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header style="text-align: right; font-size: 12px">
        <el-dropdown>
          <i class="el-icon-setting" style="margin-right: 15px"></i>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="toggleTheme">
                {{ store.theme === 'light' ? '切换暗色' : '切换亮色' }}
              </el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
        <span>{{ store.currentEnv }}环境</span>
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup lang="ts">
import { useMainStore } from './store'
import { Setting, Clock, Document } from '@element-plus/icons-vue'

const store = useMainStore()

const toggleTheme = () => {
  const newTheme = store.theme === 'light' ? 'dark' : 'light'
  store.setTheme(newTheme)
  document.documentElement.className = newTheme
}
</script>

<style>
html.dark {
  background-color: #1e1e1e;
  color: #fff;
}
</style>