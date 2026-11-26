import { fileURLToPath, URL } from 'node:url'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

import contentPlugin from './plugins/content.ts'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react(), tailwindcss(), contentPlugin()],
    resolve: {
        alias: {
            '~': fileURLToPath(new URL('./src', import.meta.url)),
        },
    },
})
