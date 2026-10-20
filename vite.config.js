import { resolve } from 'path'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { devServerPlugin } from '@openc3/js-common/viteDevServerPlugin'

const DEFAULT_EXTENSIONS = ['.mjs', '.js', '.ts', '.jsx', '.tsx', '.json']

export default defineConfig((options) => {
  return {
    build: {
      outDir: 'tools',
      emptyOutDir: true,
      sourcemap: true, // plugin installer expects <widget>.umd.min.js.map
      rollupOptions: {
        input: {
          'videoplayer/main': resolve(__dirname, 'src/main.js'),
          'widgets/VideoplayerWidget/VideoplayerWidget': resolve(__dirname, 'src/widgets/VideoplayerWidget.vue'),
        },
        output: {
          format: 'systemjs',
          hashCharacters: 'hex',
          // DynamicWidget in @openc3/vue-common imports widgets as <name>.umd.min.js
          entryFileNames: (chunk) => (chunk.name.startsWith('widgets/') ? '[name].umd.min.js' : '[name].js'),
          chunkFileNames: 'videoplayer/[name]-[hash:20].js',
          assetFileNames: 'assets/[name]-[hash][extname]',
        },
        external: ['single-spa', 'vue', 'vuex', 'vue-router', 'vuetify'],
        preserveEntrySignatures: 'strict',
      },
    },
    server: {
      port: 3301,
    },
    plugins: [
      vue({
        template: {
          compilerOptions: {
            isCustomElement: (tag) => tag.startsWith('rux-'),
          },
        },
      }),
      devServerPlugin(options),
    ],
    resolve: {
      alias: {
        '@': resolve(__dirname, './src'),
      },
      extensions: [...DEFAULT_EXTENSIONS, '.vue'], // not recommended but saves us from having to change every SFC import
    },
    define: {
      __BASE_URL__: JSON.stringify('/tools/videoplayer'),
    },
    optimizeDeps: {
      entries: [], // https://github.com/vituum/vituum/issues/25#issuecomment-1690080284
    },
  }
})
