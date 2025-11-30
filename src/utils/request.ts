import axios from 'axios'
import type {AxiosResponse} from "axios";

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_API_URL,
    timeout: 30 * 1000,
    headers: {
        'Content-Type': 'application/json',
    }
})

// 请求拦截器
axiosInstance.interceptors.request.use(
    (config) => {
        return config;
    },
    (err) => {
        return Promise.reject(err);
    }
)

// 响应拦截器
// 2xx 范围内的状态码都会触发该函数
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (err) => {
        return Promise.reject(err);
    }
)

const get = <T = any>(url: string): Promise<AxiosResponse<T>> => {
    return axiosInstance.get<T>(url);
};

const post = <T = any>(url: string, data?: Object): Promise<AxiosResponse<T>> => {
    return axiosInstance.post<T>(url, data);
};

export default {
    get,
    post
}