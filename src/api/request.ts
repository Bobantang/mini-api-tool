import axios from 'axios';
// 导入Axios内部类型
import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import { ElMessage } from 'element-plus';

const service = axios.create({
  timeout: 5000
})

// 请求拦截器（带TS类型）
service.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    ElMessage.info('请求中...')
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器
service.interceptors.response.use(
  (response: AxiosResponse) => {
    ElMessage.success('请求成功')
    return response
  },
  (error) => {
    ElMessage.error(`请求失败：${error.message}`)
    return Promise.reject(error)
  }
)

export default service