export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: false,
  server: {
    port:3000
  },
  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    title: 'Sunshine Telecom',
    htmlAttrs: {
      lang: 'en'
    },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { hid: 'description', name: 'description', content: '' },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      { rel: 'icon', type: 'image/x-icon', href: '/logo2.ico' }
    ]
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: ["@/assets/css/app.scss",'@fortawesome/fontawesome-free/css/all.min.css', 'bootstrap/dist/css/bootstrap.min.css'],

  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: [
    '@/plugins/elementUi.js',
    { src: '~/plugins/vue-carousel.js', mode: 'client' },
    { src: '~/plugins/bootstrap.js', mode: 'client' },
    { src: '~/plugins/axios.js' },
    "@/plugins/hc-canvas-luckwheel.js",
    "@/plugins/facebook-sdk.js",
  ],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/bootstrap
    'bootstrap-vue/nuxt',
    'nuxt-i18n',
    '@nuxtjs/axios'
  ],

  axios: {
    baseURL: process.env.API_BASE_URL || 'http://localhost:3000',
    timeout: parseInt(process.env.API_TIMEOUT) || 10000,
  },

  publicRuntimeConfig: {
    apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3000',
    appName: process.env.APP_NAME || "Lucky Master",
    appVersion: process.env.APP_VERSION || "1.0.0",
  },
  i18n: {
    locales: [
      { code: 'vi', name: 'Tiếng Việt', file: 'vi.js' },
      { code: 'en', name: 'English', file: 'en.js' },
      { code: 'ja', name: '日本語', file: 'ja.js' }
    ],
    lazy: true,
    langDir: 'lang/',
    defaultLocale: 'vi',
    escapeParameterHtml: false,
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'
    }
  },

  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {
    transpile: ['bootstrap',/^element-ui/]
  },
  privateRuntimeConfig: {
    apiSecret: process.env.API_SECRET || "",
  },
}
