import { expect, test } from 'vitest'
import { render } from 'vitest-browser-react'
import HelloWorld from './HelloWorld'

test('renders container', async () => {
  const { container } = await render(<HelloWorld />)

  await expect(container).toMatchScreenshot()
})

test('renders container full page', async () => {
  const { container } = await render(<HelloWorld />)

  await expect(container).toMatchScreenshot({ screenshotOptions: { fullPage: true }})
})
