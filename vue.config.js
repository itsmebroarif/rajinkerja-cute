const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  transpileDependencies: true,
  publicPath: './',
  pwa: {
    name: 'RajinKerja.id',
    themeColor: '#ec4899',
    manifestOptions: {
      name: 'RajinKerja.id Work Suite',
      short_name: 'RajinKerja',
      description: 'Organizer pekerjaan, tugas harian, dan produktivitas karyawan profesional. Semangat coding, terus berkarya!',
      theme_color: '#ec4899',
      background_color: '#ffffff',
      display: 'standalone',
      start_url: '.'
    }
  },
  devServer: {
    port: 3000,
    host: '0.0.0.0',
    allowedHosts: 'all'
  }
})
