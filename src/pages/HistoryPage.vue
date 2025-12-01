<template>
  <el-card>
    <el-button type="danger" @click="store.clearHistory()" style="margin-bottom: 10px">清空历史</el-button>
    <el-table :data="store.requestHistory" border>
      <el-table-column prop="time" label="时间" />
      <el-table-column prop="method" label="方法" />
      <el-table-column prop="url" label="URL" />
      <el-table-column label="操作">
        <template #default="scope">
          <el-button type="text" @click="viewDetail(scope.row)">查看</el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-dialog v-model="dialogVisible" title="请求详情">
      <pre>{{ JSON.stringify(currentItem, null, 2) }}</pre>
    </el-dialog>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useMainStore } from '../store'
import type { RequestHistoryItem } from '../store'

const store = useMainStore()
const dialogVisible = ref(false)
const currentItem = ref<RequestHistoryItem>({} as RequestHistoryItem)

const viewDetail = (item: RequestHistoryItem) => {
  currentItem.value = item
  dialogVisible.value = true
}
</script>