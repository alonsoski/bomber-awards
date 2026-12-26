import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Rutas relativas: el sitio funciona igual en la raíz de un dominio
  // (Netlify, Vercel, usuario.github.io) que en un subdirectorio
  // (usuario.github.io/nombre-del-repo/).
  base: './',
  plugins: [react()],
  server: {
    // Escucha en todas las interfaces (0.0.0.0) para que otros dispositivos
    // de la red local puedan entrar usando la IP de este equipo.
    host: true,
    port: 5173,
    strictPort: true,
    // El servidor de desarrollo no tiene una API propia; la página se sirve
    // desde la misma IP, así que las peticiones ya son del mismo origen.
    // Se deja CORS abierto por si se prueba desde otro origen o herramienta.
    cors: true,
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
    cors: true,
  },
});
