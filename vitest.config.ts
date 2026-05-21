import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  test: {
    browser: {
      enabled: true,
      provider: playwright({ contextOptions: { viewport: { width: 1920, height: 1280 }}}),
      // https://vitest.dev/config/browser/playwright
      instances: [
        { browser: 'chromium', viewport: { width: 1920, height: 1280 }},
        { browser: 'firefox', viewport: { width: 1920, height: 1280 }},
      ],
    },
  },
})
