<template>
  <el-card>
    <el-form :model="form" label-width="80px">
      <el-form-item label="环境">
        <el-select v-model="currentEnv" @change="handleEnvChange">
          <el-option 
            v-for="env in envList" 
            :key="env.name" 
            :label="env.name" 
            :value="env.name" 
          />
        </el-select>
      </el-form-item>
      <el-form-item label="方法">
        <el-select v-model="form.method">
          <el-option label="GET" value="GET" />
          <el-option label="POST" value="POST" />
        </el-select>
      </el-form-item>
      <el-form-item label="URL">
        <el-input v-model="form.url" placeholder="输入接口路径（如/api/test）" />
      </el-form-item>
      <el-form-item label="Header">
        <el-input 
          type="textarea" 
          v-model="form.header" 
          rows="3" 
          placeholder='JSON格式，如{"Content-Type":"application/json"}' 
        />
      </el-form-item>
      <el-form-item label="参数">
        <el-input 
          type="textarea" 
          v-model="form.data" 
          rows="5" 
          placeholder="JSON格式（POST用）" 
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="sendRequest">发送请求</el-button>
      </el-form-item>
    </el-form>
    <el-divider>响应结果</el-divider>
    <pre v-if="responseData">{{ JSON.stringify(responseData, null, 2) }}</pre>
  </el-card>
</template>

<script setup lang="ts">
import type { AxiosRequestConfig } from 'axios' // 新增这行，导入Axios配置类型
import { ref, computed } from 'vue'
import { useMainStore } from '../store'
import service from '../api/request'
import type { EnvItem } from '../store'

const store = useMainStore()
const currentEnv = computed(() => store.currentEnv)
const envList = computed<EnvItem[]>(() => store.envList)

// 定义表单类型
interface FormData {
  method: 'GET' | 'POST'
  url: string
  header: string
  data: string
}

const form = ref<FormData>({
  method: 'GET',
  url: '',
  header: '',
  data: ''
})

const responseData = ref<any>(null)

const handleEnvChange = () => {
  const currentEnvObj = envList.value.find(env => env.name === currentEnv.value)
  if (currentEnvObj) {
    // 替换baseUrl
    form.value.url = form.value.url.replace(/^https?:\/\/.*?(\/|$)/, '$1')
    form.value.url = currentEnvObj.baseUrl + form.value.url
  }
}

const sendRequest = async () => {
  try {
    const header = form.value.header ? JSON.parse(form.value.header) : {}
    const data = form.value.data ? JSON.parse(form.value.data) : {}

    const config: AxiosRequestConfig  = {
      url: form.value.url,
      method: form.value.method,
      headers: header,
      data: form.value.method === 'POST' ? data : undefined // 直接包含data属性
    }
    
    const res = await service(config)
    responseData.value = res.data
    
    // 保存历史（TS类型校验）
    store.addHistory({
      time: new Date().toLocaleString(),
      ...form.value,
      response: res.data
    })
  } catch (err: any) {
    responseData.value = err.message
  }
}
</script>