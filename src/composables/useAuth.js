// src/composables/useAuth.js
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'
import { useRouter } from 'vue-router'

export function useAuth() {
    const store = useAuthStore()
    const router = useRouter()

    async function login(email, password) {
        const { data } = await axios.post('/api/auth/login', { email, password })
        setTokens(data.accessToken, data.refreshToken)
    }

    async function register(email, password) {
        const { data } = await axios.post('/api/auth/register', { email, password })
        setTokens(data.accessToken, data.refreshToken)
        router.push('/profile')
    }

    function setTokens(access, refresh) {
        store.accessToken = access
        store.refreshToken = refresh
        localStorage.setItem('accessToken', access)
        localStorage.setItem('refreshToken', refresh)
    }

    function logout() {
        store.accessToken = null
        store.refreshToken = null
        store.user = null
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        router.push('/')
    }

    async function refreshAccessToken() {
        if (!store.refreshToken) return false
        try {
            const { data } = await axios.post('/api/auth/refresh', {
                refreshToken: store.refreshToken,
            })
            setTokens(data.accessToken, data.refreshToken)
            return true
        } catch {
            logout()
            return false
        }
    }

    async function ensureTokenValid() {
        if (!accessToken.value) return false
        const payload = JSON.parse(atob(accessToken.value.split('.')[1]))
        const isExpired = payload.exp * 1000 < Date.now()
        if (isExpired) {
            return await refreshAccessToken()
        }
        return true
    }

    return {
        login,
        register,
        logout,
        refreshAccessToken,
        ensureTokenValid,
        setTokens,
        store, // для доступа к isAuthenticated и user
    }
}
