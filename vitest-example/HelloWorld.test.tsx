import { expect, test } from 'vitest'
import HelloWorld from './HelloWorld'
import {render} from "@testing-library/react";

test('renders container', async () => {
  const { container } = render(<HelloWorld />)

  await expect(container).toMatchScreenshot()
})

test('renders container full page', async () => {
  const { container } = render(<HelloWorld />)

  await expect(container).toMatchScreenshot({ screenshotOptions: { fullPage: true }})
})
