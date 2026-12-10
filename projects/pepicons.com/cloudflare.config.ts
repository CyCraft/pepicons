import { defineConfig } from 'cf/config'

export default defineConfig({
  accountId: 'f783644c1d8156eecf7550f1c8ff7dda',
  worker: {
    name: 'pepicons',
    compatibilityDate: '2026-11-09',
    // Custom domains are managed in Cloudflare; scoped CI tokens cannot reconcile them.
    workersDev: false,
    assets: { htmlHandling: 'drop-trailing-slash', notFoundHandling: '404-page' },
  },
})
