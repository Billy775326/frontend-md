import { chromium } from 'playwright'

// The runner executes modules sequentially. Direct CLI invocations own their browser.
let shared
export async function acquireBrowser() {
  return shared ?? chromium.launch()
}

export async function releaseBrowser(browser) {
  if (browser !== shared) return browser.close()
  await Promise.all(browser.contexts().map(context => context.close()))
}

export async function withBrowser(run) {
  if (shared) throw new Error('Browser sessions cannot overlap')
  shared = await chromium.launch()
  try {
    await run()
  } finally {
    const browser = shared
    shared = undefined
    await browser.close()
  }
}
