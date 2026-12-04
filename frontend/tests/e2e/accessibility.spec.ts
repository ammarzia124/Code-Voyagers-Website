import { test, expect } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test.describe('Accessibility (WCAG 2.2 AA)', () => {
  test('homepage should not have violations', async ({ page }) => {
    await page.goto('/')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('services page should not have violations', async ({ page }) => {
    await page.goto('/services')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('pricing page should not have violations', async ({ page }) => {
    await page.goto('/pricing')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('contact page should not have violations', async ({ page }) => {
    await page.goto('/contact')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })

  test('about page should not have violations', async ({ page }) => {
    await page.goto('/about')
    const results = await new AxeBuilder({ page }).analyze()
    expect(results.violations).toEqual([])
  })
})

test.describe('Keyboard Navigation', () => {
  test('can navigate header with keyboard', async ({ page }) => {
    await page.goto('/')

    // Skip link first
    await page.keyboard.press('Tab')
    await expect(page.locator('a:has-text("Skip to main content")')).toBeFocused()

    // Tab to logo
    await page.keyboard.press('Tab')
    await expect(page.locator('header a:has-text("CODE VOYAGERS")')).toBeFocused()
  })

  test('mobile menu opens with keyboard', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 })
    await page.goto('/')

    // Tab to mobile menu button
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')

    // Open menu
    await page.keyboard.press('Enter')
    await expect(page.locator('#mobile-menu')).toBeVisible()

    // Close with Escape
    await page.keyboard.press('Escape')
    await expect(page.locator('#mobile-menu')).not.toBeVisible()
  })

  test('contact form is keyboard accessible', async ({ page }) => {
    await page.goto('/contact')

    // Fill form with keyboard
    await page.keyboard.press('Tab') // Skip link
    await page.keyboard.press('Tab') // Logo

    // Find name input
    await page.locator('input[name="name"]').focus()
    await page.keyboard.type('Test User')

    await page.keyboard.press('Tab')
    await page.keyboard.type('test@example.com')

    await page.keyboard.press('Tab')
    await page.keyboard.press('ArrowDown') // Open select
    await page.keyboard.press('ArrowDown') // Select first service
    await page.keyboard.press('Enter')

    await page.keyboard.press('Tab')
    await page.keyboard.type('Test message')

    // Submit button is accessible
    const submitButton = page.locator('button[type="submit"]')
    await expect(submitButton).toBeEnabled()
  })
})

test.describe('Focus Indicators', () => {
  test('links show focus rings', async ({ page }) => {
    await page.goto('/')

    const link = page.locator('header nav a').first()
    await link.focus()

    // Check focus-visible outline exists
    const outline = await link.evaluate((el) => {
      return window.getComputedStyle(el, ':focus-visible').outline
    })
    expect(outline).toContain('2px')
  })

  test('buttons show focus rings', async ({ page }) => {
    await page.goto('/')

    const button = page.locator('a:has-text("Book a free 30-min call")')
    await button.focus()

    const outline = await button.evaluate((el) => {
      return window.getComputedStyle(el, ':focus-visible').outline
    })
    expect(outline).toContain('2px')
  })
})

test.describe('Color Contrast', () => {
  test('text meets AA contrast ratio', async ({ page }) => {
    await page.goto('/')

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2aa', 'wcag21aa'])
      .analyze()

    const contrastViolations = results.violations.filter(v =>
      v.id === 'color-contrast'
    )

    expect(contrastViolations).toEqual([])
  })
})

test.describe('Zoom and Reflow', () => {
  test('page works at 200% zoom', async ({ page }) => {
    await page.goto('/')

    // Simulate 200% zoom by halving viewport
    await page.setViewportSize({ width: 640, height: 480 })

    // Key elements should still be visible and functional
    await expect(page.locator('h1')).toBeVisible()
    await expect(page.locator('header')).toBeVisible()
    await expect(page.locator('footer')).toBeVisible()
  })
})
