<template>
    <div>
        <h1>Профиль</h1>

        <form @submit.prevent="updateProfile">
            <div>
                <label>Имя:</label>
                <input v-model="name" type="text" required />
            </div>
            <div>
                <label>Почта:</label>
                <input v-model="email" type="email" required />
            </div>
            <div>
                <label>Новый пароль (необязательно):</label>
                <input v-model="password" type="password" />
            </div>

            <button type="submit">Сохранить</button>
        </form>

        <button @click="logout">Выйти</button>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuth } from '@/composables/useAuth'
import { api } from '@/api/auth' // <-- используем общий axios instance

const name = ref('')
const email = ref('')
const password = ref('')

const auth = useAuth()
const router = useRouter()

onMounted(async () => {
    const { data } = await api.get('/user/me')
    name.value = data.name
    email.value = data.email
})

async function updateProfile() {
    await api.put('/user/me', {
        name: name.value,
        email: email.value,
        password: password.value || undefined,
    })
}

function logout() {
    auth.logout()
    router.push({ name: 'login' })
}
</script>
