import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import ProfileView from '@/views/ProfileView.vue'
import { useAuth } from '@/composables/useAuth'

const router = createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', name: 'home', component: HomeView },
        { path: '/login', name: 'login', component: LoginView },
        { path: '/register', name: 'register', component: RegisterView },
        { path: '/profile', name: 'profile', component: ProfileView, meta: { requiresAuth: true } },
    ]
})

router.beforeEach(async (to, from, next) => {
    const auth = useAuth()

    if (to.meta.requiresAuth) {
        const isValid = await auth.ensureTokenValid()
        if (!isValid) return next({ name: 'login' })
    }
    next()
})

export default router
