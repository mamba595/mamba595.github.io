import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        perfil: resolve(import.meta.dirname, 'perfil/index.html'),
        proyectos: resolve(import.meta.dirname, 'proyectos/index.html'),
        capacidades: resolve(import.meta.dirname, 'capacidades/index.html'),
        formacion: resolve(import.meta.dirname, 'formacion/index.html'),
        contacto: resolve(import.meta.dirname, 'contacto/index.html'),
      },
    },
  },
})
