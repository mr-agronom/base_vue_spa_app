<template>
    <div>
        <h1>Ошибка</h1>
        <p><strong>Сообщение:</strong> {{ error.message }}</p>
        <p v-if="error.status"><strong>Код:</strong> {{ error.status }}</p>

        <div v-if="error.details">
            <h3>Детали:</h3>
            <pre>{{ error.details }}</pre>
        </div>

        <div style="margin-top: 1rem;">
            <!-- Повторить -->
            <button v-if="canRetry" @click="retry">Повторить</button>

            <!-- Сообщить об ошибке -->
            <button v-if="canReport" @click="reportError">Сообщить об ошибке</button>

            <!-- На главную -->
            <button @click="goHome">На главную</button>
        </div>
    </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useErrorStore } from '@/stores/error'

const router = useRouter()
const error = useErrorStore()

const canRetry = computed(() => !!error.retryFn)
const canReport = computed(() => error.status >= 500)

async function retry() {
    try {
        await error.retryFn()
        error.clear()
        router.back() // возвращаем пользователя туда, где он был
    } catch {
        alert('Повтор не удался')
    }
}

function reportError() {
    // В реальном приложении тут можно отправить запрос на сервер логирования
    console.log('Отправлен отчёт об ошибке:', {
        message: error.message,
        status: error.status,
        details: error.details,
    })
    alert('Отчёт об ошибке отправлен!')
}

function goHome() {
    error.clear()
    router.push('/')
}
</script>
