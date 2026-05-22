const { test, expect } = require('@playwright/test');

async function clickSequence(page, sequence) {
  for (const key of sequence) {
    await page.getByRole('button', { name: key, exact: true }).click();
  }
}

test.beforeEach(async ({ page }) => {
  await page.goto('/calculator.html');
});

test('adds 2 + 3 = 5', async ({ page }) => {
  await clickSequence(page, ['2', '+', '3', '=']);
  await expect(page.locator('.display')).toHaveValue('5');
});

test('subtracts 9 - 4 = 5', async ({ page }) => {
  await clickSequence(page, ['9', '-', '4', '=']);
  await expect(page.locator('.display')).toHaveValue('5');
});

test('multiplies 6 * 7 = 42', async ({ page }) => {
  await clickSequence(page, ['6', '*', '7', '=']);
  await expect(page.locator('.display')).toHaveValue('42');
});

test('divides 8 / 2 = 4', async ({ page }) => {
  await clickSequence(page, ['8', '/', '2', '=']);
  await expect(page.locator('.display')).toHaveValue('4');
});

test('invalid expression shows Error', async ({ page }) => {
  await clickSequence(page, ['+', '=']);
  await expect(page.locator('.display')).toHaveValue('Error');
});

test('clear button resets display', async ({ page }) => {
  await clickSequence(page, ['1', '2', 'C']);
  await expect(page.locator('.display')).toHaveValue('');
});
