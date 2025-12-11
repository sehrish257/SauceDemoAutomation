import { test, expect } from '@playwright/test';

test('E2E Flow - Complete Purchase on Saucedemo', async ({ page }) => {
  // 1. OPEN LOGIN PAGE

  await page.goto('https://www.saucedemo.com/');
  await expect(page.getByText('Swag Labs')).toBeVisible(); // Homepage loaded

  // 2. LOGIN

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify login success
  await expect(page.getByText('Swag Labs')).toBeVisible();

  // 3. ADD FIRST PRODUCT TO CART
  
  const firstProduct = page.locator('[data-test="inventory-item-name"]').first();
  await expect(firstProduct).toBeVisible();
  await firstProduct.click(); // Open product detail page

  await page.getByRole('button', { name: 'Add to cart' }).click(); // Add to cart

  // Go to cart
  await page.locator('.shopping_cart_link').click();

  // 4. CONTINUE SHOPPING
 
  await page.getByRole('button', { name: 'Continue Shopping' }).click();

  // Sort products (Z → A)
  await page.locator('[data-test="product-sort-container"]').selectOption('za');

  // Add another product
  await page.getByText('Test.allTheThings() T-Shirt (Red)').click();
  await page.getByRole('button', { name: 'Add to cart' }).click();

  // Open cart again
  await page.locator('[data-test="shopping-cart-link"]').click();

  // 5. CHECKOUT PROCESS
  
  await page.getByRole('button', { name: 'Checkout' }).click();

  // Fill checkout information
  await page.locator('#first-name').fill('Shelley');
  await page.getByPlaceholder('Last Name').fill('Adrien');
  await page.getByPlaceholder('Zip/Postal Code').fill('50420');

  // Continue to overview
  await page.getByRole('button', { name: 'Continue' }).click();

  // Finish purchase
  await page.getByRole('button', { name: 'Finish' }).click();

  // 6. BACK TO HOME
 
  await page.getByRole('button', { name: 'Back Home' }).click();
});
