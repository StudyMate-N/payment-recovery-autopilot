import {test,expect} from '@playwright/test';
test('manual reversal persists and remains explicitly unverified',async({page})=>{
 await page.goto('/');
 const row=page.getByRole('row').filter({hasText:'INV-001'});
 page.once('dialog',d=>d.accept());
 await row.getByRole('button',{name:'Mark invoice INV-001 as paid (unverified)'}).click();
 await expect(row.getByText('paid · unverified',{exact:true})).toBeVisible();
 await expect(page.locator('#outstanding')).toHaveText('$760.00');
 page.once('dialog',d=>d.dismiss());
 await row.getByRole('button',{name:'Reopen invoice INV-001 as unpaid'}).click();
 await expect(page.locator('#outstanding')).toHaveText('$760.00');
 page.once('dialog',d=>d.accept());
 await row.getByRole('button',{name:'Reopen invoice INV-001 as unpaid'}).click();
 await page.reload();
 await expect(page.locator('#outstanding')).toHaveText('$2,010.00');
 await expect(page.locator('#paid')).toHaveText('$425.00');
 await expect(row.getByRole('button',{name:'Mark invoice INV-001 as paid (unverified)'})).toBeVisible();
});
