import { createApp } from 'vue'
import { inject } from '@vercel/analytics'
import './style.css'
import App from './App.vue'

createApp(App).mount('#app')

// Vercel's visitor stats: no cookies, and counted only on the live site.
if (import.meta.env.PROD) inject()
