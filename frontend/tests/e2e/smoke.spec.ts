import { test, expect } from '@playwright/test'

test.describe('Smoke Tests', () => {
  test('homepage loads with hero', async ({ page }) => {
    await page.goto('/')

    // Hero visible
    await expect(page.locator('h1')).toContainText('We build AI agents that do the work')
    await expect(page.locator('text=Fixed scope. Fixed price. You own the code.')).toBeVisible()

    // All sections present
    await expect(page.locator('text=The Work That Piles Up')).toBeVisible()
    await expect(page.locator('text=What We Build')).toBeVisible()
    await expect(page.locator('text=Fixed-Price Packages')).toBeVisible()
  })

  test('services page shows 4 services', async ({ page }) => {
    await page.goto('/services')

    await expect(page.locator('h1')).toContainText('What We Build')

    // All 4 services visible
    await expect(page.locator('text=AI Agents')).toBeVisible()
    await expect(page.locator('text=Workflow Automation')).toBeVisible()
    await expect(page.locator('text=AI-Powered Web & Apps')).toBeVisible()
    await expect(page.locator('text=AI Audit')).toBeVisible()
  })

  test('pricing page shows 3 plans', async ({ page }) => {
    await page.goto('/pricing')

    await expect(page.locator('h1')).toContainText('Fixed-Price Packages')

    // All 3 pricing cards visible
    const cards = page.locator('[class*="border"]').filter({ hasText: 'From $' })
    await expect(cards).toHaveCount(3)
  })

  test('contact form renders with all fields', async ({ page }) => {
    await page.goto('/contact')

    await expect(page.locator('h1')).toContainText('Start Your AI Project')

    // Form fields present
    await expect(page.locator('input[name="name"]')).toBeVisible()
    await expect(page.locator('input[name="email"]')).toBeVisible()
    await expect(page.locator('select[name="service"]')).toBeVisible()
    await expect(page.locator('textarea[name="message"]')).toBeVisible()
    await expect(page.locator('button[type="submit"]')).toBeVisible()
  })

  test('about page loads with founder section', async ({ page }) => {
    await page.goto('/about')

    await expect(page.locator('h1')).toContainText('About Code Voyagers')
    await expect(page.locator('text=Based in Peshawar')).toBeVisible()
  })

  test('404 page shows for invalid route', async ({ page }) => {
    await page.goto('/this-page-does-not-exist')

    await expect(page.locator('h1')).toContainText('Page not found')
    await expect(page.locator('text=looking for')).toBeVisible()

    // Back to home link works
    const homeLink = page.locator('a:has-text("Back to home")')
    await expect(homeLink).toBeVisible()
  })
})
