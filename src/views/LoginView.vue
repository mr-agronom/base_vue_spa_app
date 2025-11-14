<template>
    <div>
        <h1>Вход</h1>
        <form @submit.prevent="submit">
            <input v-model="email" type="email" placeholder="Email" />
            <input v-model="password" type="password" placeholder="Пароль" />
            <button type="submit">Войти</button>
        </form>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useAuth } from '@/composables/useAuth'
import { useRouter } from 'vue-router'

const auth = useAuth()
const router = useRouter()

const email = ref('')
const password = ref('')

async function submit() {
    try {
        await auth.login(email.value, password.value)
        router.push({ name: 'profile' })
    } catch (e) {
        alert('Ошибка входа')
    }
}
</script>
