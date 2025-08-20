import { expect } from 'chai';

// Function to generate random string
function generateRandomString(length = 8) {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

describe('Appium DEMO App', () => {

  afterEach(async () => {
    // Terminate the app (if running)
    await browser.execute('mobile: terminateApp', { appId: 'io.appium.android.apis' });

    // Short delay to ensure app is closed
    await browser.pause(1000);

    // Start the app again
    await browser.execute('mobile: activateApp', { appId: 'io.appium.android.apis' });
  });
  
  it('Input ke elemen', async () => {
    // menu: App > Alert Dialogs > Text Entry dialog

    // locator-locator nya
    const appMenu = await $(`//android.widget.TextView[@content-desc="App"]`)
    const alertdialogMenu = await $(`//android.widget.TextView[@content-desc="Alert Dialogs"]`)
    const textentryMenu = await $(`//android.widget.Button[@content-desc="Text Entry dialog"]`)
    
    // action buat masuk ke popup nya 
    await appMenu.click();
    await alertdialogMenu.click();
    await textentryMenu.click();

    // press button back di device
    // await browser.back()
    

    // start input elemen
    const nameField = await $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/username_edit"]')
    const passField = await $('//android.widget.EditText[@resource-id="io.appium.android.apis:id/password_edit"]')

    const passwordRandom = generateRandomString(10);
    await nameField.setValue('admin_local');
    await passField.setValue('local_admin');

    const cancleDialog = await $('//android.widget.Button[@resource-id="android:id/button2"]')

    await cancleDialog.click();
  });
});
