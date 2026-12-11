import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: '/website/',
  plugins: [react()],
  build: {
emptyOutDir: true,
rollupOptions: {
input: {
main: 'index.html',
page2: 'litterature.html',
page3: 'motionArt.html'
},

},
 }
})
