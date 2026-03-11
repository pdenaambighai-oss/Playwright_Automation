import {test, expect} from 'playwright/test'

test('Demo Login Test 1', async({page}) => {

    await page.goto('https://isha.sadhguru.org/in/en/inner-engineering')
    await page.locator('#ieo-register-banner-btn').click()
    await page.locator('#form-fname-input').fill('Denaamighai')
    await page.locator('[data-test-id="fname-input"]').fill('Prabha')
    await page.locator('[data-test-id="email-input"]').fill('dena@123')
    await page.getByRole('textbox', { name: 'Phone Number *' }).fill('9876543210')
    await page.locator('[data-test-id="step1-submit"]').submit()


})