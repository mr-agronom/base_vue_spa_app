import axios from 'axios'
import router from '@/router'
import { useAuth } from '@/composables/useAuth'
import { useErrorStore } from '@/stores/error'

export const api = axios.create({
    baseURL: '/api',
})

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('accessToken')
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const errorStore = useErrorStore()

        // Сетевая ошибка (сервер недоступен)
        if (!error.response) {
            errorStore.setError({
                message: 'Ошибка сети: сервер недоступен',
                status: 0,
                details: error.message,
                retryFn: () => api.request(error.config), // ← повтор запроса
            })
            router.push('/error')
            return Promise.reject(error)
        }

        const { status, data } = error.response

        // 401 Unauthorized
        if (status === 401) {
            const auth = useAuth()
            auth.logout()
            errorStore.setError({
                message: 'Сессия истекла, пожалуйста, войдите снова',
                status,
                details: data,
            })
            router.push('/error')
            return Promise.reject(error)
        }

        // Ошибки 500 — непредвиденные
        if (status >= 500) {
            errorStore.setError({
                message: data?.message || 'Произошла внутренняя ошибка сервера',
                status,
                details: data,
            })
            router.push('/error')
            return Promise.reject(error)
        }

        // Остальные ошибки
        errorStore.setError({
            message: data?.message || `Ошибка ${status}`,
            status,
            details: data.errors || null,
        })
        router.push('/error')
        return Promise.reject(error)
    }
)
