// src/stores/error.js
import { defineStore } from 'pinia'

export const useErrorStore = defineStore('error', {
    state: () => ({
        message: '',
        status: null,
        details: null,
        retryFn: null, // <-- callback для повтора
    }),
    actions: {
        setError({ message, status, details, retryFn = null }) {
            this.message = message
            this.status = status
            this.details = details
            this.retryFn = retryFn
        },
        clear() {
            this.message = ''
            this.status = null
            this.details = null
            this.retryFn = null
        },
    },
})
