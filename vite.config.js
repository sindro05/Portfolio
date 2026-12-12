import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base: './' permet d'héberger le site dans un sous-dossier (GitHub Pages, etc.)
export default defineConfig({ plugins: [react()], base: './' })
