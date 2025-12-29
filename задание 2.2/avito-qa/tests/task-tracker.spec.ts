import { test, expect } from '@playwright/test';

const BASE_URL = 'https://avito-tech-internship-psi.vercel.app/';

test.describe('Task tracker E2E', () => {
  const makeTitle = () => `NAME_${Date.now()}`;

  test('A) Создание задачи', async ({ page }) => {
    const title = makeTitle();
    const description = 'DESCRIPTION';

    await page.goto(`${BASE_URL}/issues`);

    await page.getByRole('banner').getByRole('button', { name: 'Создать задачу' }).click();

    await page.getByRole('textbox', { name: 'Название' }).fill(title);
    await page.getByRole('textbox', { name: 'Описание' }).fill(description);

    await page.getByRole('combobox', { name: 'Проект' }).first().click();
    await page.getByRole('option', { name: 'Редизайн карточки товара' }).click();

    await page.getByRole('combobox', { name: 'Проект' }).nth(1).click();
    await page.getByRole('option', { name: 'Medium' }).click();

    await page.getByRole('combobox', { name: 'Проект' }).nth(2).click();
    await page.getByRole('option', { name: 'Дмитрий Козлов' }).click();

    await page.getByRole('button', { name: 'Создать' }).click();

    await expect(page.getByText(title)).toBeVisible();

    await page.getByText(title).click();
    await expect(page.getByRole('textbox', { name: 'Название' })).toHaveValue(title);
    await expect(page.getByRole('textbox', { name: 'Описание' })).toHaveValue(description);

  });

  test('B) Открытие карточки задачи (из списка)', async ({ page }) => {
    const title = makeTitle();

    await page.goto(`${BASE_URL}/issues`);
    await page.getByRole('banner').getByRole('button', { name: 'Создать задачу' }).click();
    await page.getByRole('textbox', { name: 'Название' }).fill(title);
    await page.getByRole('textbox', { name: 'Описание' }).fill('DESCRIPTION');
    await page.getByRole('combobox', { name: 'Проект' }).first().click();
    await page.getByRole('option', { name: 'Редизайн карточки товара' }).click();
    await page.getByRole('combobox', { name: 'Проект' }).nth(1).click();
    await page.getByRole('option', { name: 'Medium' }).click();
    await page.getByRole('combobox', { name: 'Проект' }).nth(2).click();
    await page.getByRole('option', { name: 'Дмитрий Козлов' }).click();
    await page.getByRole('button', { name: 'Создать' }).click();

    await page.getByText(title).click();
    await expect(page.getByRole('textbox', { name: 'Название' })).toHaveValue(title);

  });

  test('C) Поиск задачи', async ({ page }) => {
    const title = makeTitle();

    await page.goto(`${BASE_URL}/issues`);
    await page.getByRole('banner').getByRole('button', { name: 'Создать задачу' }).click();
    await page.getByRole('textbox', { name: 'Название' }).fill(title);
    await page.getByRole('textbox', { name: 'Описание' }).fill('DESCRIPTION');
    await page.getByRole('combobox', { name: 'Проект' }).first().click();
    await page.getByRole('option', { name: 'Редизайн карточки товара' }).click();
    await page.getByRole('combobox', { name: 'Проект' }).nth(1).click();
    await page.getByRole('option', { name: 'Medium' }).click();
    await page.getByRole('combobox', { name: 'Проект' }).nth(2).click();
    await page.getByRole('option', { name: 'Дмитрий Козлов' }).click();
    await page.getByRole('button', { name: 'Создать' }).click();

    await page.getByRole('textbox', { name: 'Поиск' }).fill(title);

    await expect(page.getByText(title)).toBeVisible();
  });

  test('D) Переход на доску проекта из карточки задачи', async ({ page }) => {
    const title = makeTitle();

    await page.goto(`${BASE_URL}/issues`);
    await page.getByRole('banner').getByRole('button', { name: 'Создать задачу' }).click();
    await page.getByRole('textbox', { name: 'Название' }).fill(title);
    await page.getByRole('textbox', { name: 'Описание' }).fill('DESCRIPTION');
    await page.getByRole('combobox', { name: 'Проект' }).first().click();
    await page.getByRole('option', { name: 'Редизайн карточки товара' }).click();
    await page.getByRole('combobox', { name: 'Проект' }).nth(1).click();
    await page.getByRole('option', { name: 'Medium' }).click();
    await page.getByRole('combobox', { name: 'Проект' }).nth(2).click();
    await page.getByRole('option', { name: 'Дмитрий Козлов' }).click();
    await page.getByRole('button', { name: 'Создать' }).click();

    await page.getByText(title).click();
    await page.getByRole('link', { name: 'Перейти на доску' }).click();

    await expect(page).toHaveURL(/\/board/);
  });
});
