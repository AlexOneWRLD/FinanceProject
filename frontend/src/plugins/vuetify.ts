import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import { aliases, mdi } from 'vuetify/iconsets/mdi'
import '@mdi/font/css/materialdesignicons.css'

export default createVuetify({
  components,
  directives,
  icons: {
    defaultSet: 'mdi',
    aliases,
    sets: {
      mdi,
    },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#2C3E50',
          secondary: '#FF6B35',
          accent: '#4ECDC4',
          error: '#E74C3C',
          info: '#3498DB',
          success: '#27AE60',
          warning: '#F39C12',
          background: '#F5F7FA',
        },
      },
    },
  },
})
