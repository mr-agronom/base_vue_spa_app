<template>
    <div id="app">
        <header>
            <nav>
                <router-link to="/">Главная</router-link> |
                <router-link v-if="!auth.isAuthenticated" to="/login">Вход</router-link> |
                <router-link v-if="!auth.isAuthenticated" to="/register">Регистрация</router-link> |
                <router-link v-if="auth.isAuthenticated" to="/profile">Профиль</router-link> |
                <button v-if="auth.isAuthenticated" @click="logout">Выйти</button>
            </nav>
        </header>

        <main>
            <router-view />
        </main>
    </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useAuth } from '@/composables/useAuth'

const auth = useAuth()

onMounted(async () => {
    // Проверяем токен при загрузке приложения
    await auth.ensureTokenValid()
})

function logout() {
    auth.logout()
}
</script>
