import { test, expect } from '@playwright/test';
const base='http://127.0.0.1:4173';
test.beforeEach(async ({page})=>{
 await page.route('https://esm.sh/**',r=>r.fulfill({contentType:'application/javascript',headers:{'access-control-allow-origin':'*'},body:`export function createClient(){return {auth:{getUser:async()=>({data:{user:null}}),signOut:async()=>({error:null}),signInWithPassword:async()=>({error:new Error('Identifiants invalides')})},from:()=>({insert:async()=>({error:null}),select:()=>({eq:()=>({single:async()=>({data:{base_fdj:250,km_fdj:225,min_fdj:5,discount:10,accepting_bookings:true}})})})})}}`}));
 await page.route('https://unpkg.com/**',r=>r.abort());
});
test('client: tariffs, quick destination, assistant, no overflow on mobile',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/index.html');
 await expect(page.locator('#estimate')).toHaveText('1 899 FDJ'.replace(' ','\u202f'));
 await page.locator('#km').fill('10');await page.locator('#mins').fill('20');
 await expect(page.locator('#estimate')).toHaveText(/2[\s\u202f]340 FDJ/);
 await page.locator('[data-dest="Plage de Douda"]').click();await expect(page.locator('[name=destination]')).toHaveValue('Plage de Douda');
 await page.locator('#assistantToggle').click();await page.locator('[data-help=price]').click();await expect(page.locator('#chatReply')).toContainText('225');
 await page.locator('#assistantToggle').click();
 await expect(page.locator('#auth')).toHaveCount(0);await page.locator('[name=guest_phone]').fill('77000000');await page.locator('[name=pickup]').fill('Centre-ville');await page.locator('#submitRide').click();await expect(page.locator('#message')).toContainText('Demande enregistrée');
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy();
});
test('owner: logged-out workspace hidden and login failure handled',async({page})=>{
 await page.setViewportSize({width:390,height:844});await page.goto(base+'/admin.html');await expect(page.locator('#workspace')).toBeHidden();
 await page.locator('[name=email]').fill('test@example.invalid');await page.locator('[name=password]').fill('fake-password');await page.locator('#auth button').click();await expect(page.locator('#message')).toContainText('Action impossible');await expect(page.locator('#workspace')).toBeHidden();
});