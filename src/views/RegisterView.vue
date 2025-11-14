<template>
    <div>
        <h1>Регистрация</h1>
        <form @submit.prevent="submit">
            <div>
                <label>Имя:</label>
                <input v-model="name" type="text" required />
            </div>
            <div>
                <label>Почта:</label>
                <input v-model="email" type="email" required />
            </div>
            <div>
                <label>Пароль:</label>
                <input v-model="password" type="password" required />
            </div>
            <div>
                <label>Подтверждение пароля:</label>
                <input v-model="confirmPassword" type="password" required />
            </div>
            <button type="submit">Зарегистрироваться</button>
        </form>

        <p>
            Уже есть аккаунт?
            <router-link to="/login">Войти</router-link>
        </p>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'

const name = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const router = useRouter()
const auth = useAuth()

async function submit() {
    if (password.value !== confirmPassword.value) {
        alert('Пароли не совпадают')
        return
    }

    try {
        await auth.register(email.value, password.value)
        alert('Регистрация успешна!')
        router.push({ name: 'login' })
    } catch (e) {
        console.error(e)
        alert('Ошибка регистрации')
    }
}
</script>
