<template>
  <el-card>
    <el-form label-width="80px">
      <el-form-item label="Mock模板">
        <el-select v-model="mockType" @change="generateMock">
          <el-option label="用户列表" value="user" />
          <el-option label="商品列表" value="product" />
        </el-select>
      </el-form-item>
      <el-form-item label="结果">
        <el-input type="textarea" v-model="mockResult" rows="10" />
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup lang="ts">
import { ref } from 'vue'

type MockType = 'user' | 'product'
const mockType = ref<MockType>('user')
const mockResult = ref<string>('')

const generateMock = () => {
  if (mockType.value === 'user') {
    mockResult.value = JSON.stringify([
      { id: 1, name: '张三', age: 20 },
      { id: 2, name: '李四', age: 25 }
    ], null, 2)
  } else if (mockType.value === 'product') {
    mockResult.value = JSON.stringify([
      { id: 1, name: '手机', price: 2999 },
      { id: 2, name: '电脑', price: 5999 }
    ], null, 2)
  }
}

// 初始化生成
generateMock()
</script>