import type { CapacitorConfig } from '@capacitor/cli'

const config: CapacitorConfig = {
  appId: 'com.example.geonotes',
  appName: 'Geo Notes',
  webDir: 'dist',
  bundledWebRuntime: false,
  server: { androidScheme: 'https' }
}

export default config
