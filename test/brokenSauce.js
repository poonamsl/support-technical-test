const {Builder, By, Key, until} = require('selenium-webdriver')
const utils = require('./utils')
const chrome = require('selenium-webdriver/chrome');

const SAUCE_USERNAME = process.env.SAUCE_USERNAME;
const SAUCE_ACCESS_KEY = process.env.SAUCE_ACCESS_KEY;
const ONDEMAND_URL = 'https://ondemand.us-west-1.saucelabs.com:443/wd/hub';

/**
* Run this test before working on the problem.
* When you view the results on your dashboard, you'll see that the test "Errored".
* 
* Task I: Figure out why the test failed and make the changes necessary to make the test pass.
* 
* Task II: (BONUS TASK - Sauce Connect):
* Set up a Sauce Connect Proxy tunnel with the name "test-tunnel".
* Uncomment the following line in 'utils.js' so the tunnel is used in this test:
*   'tunnelName': 'test-tunnel',
* Update the code so that when the test runs, it navigates to bing.com, searches for 
* Sauce Labs, and opens the Sauce Labs homepage from the search results.
* Note: Bing sometimes shows a CAPTCHA when it detects automated tests. Sauce Connect usually helps avoid this, 
* but it can still happen. If you hit a CAPTCHA even with Sauce Connect running, share your test link in your submission 
* and move to Task II (Fallback). You will not lose points.
* 
* Task II: (Fallback — If skipping Bonus):
* Skip the Bing search and navigate directly to saucelabs.com.
* 
* Task III: On the Sauce Labs homepage, hover over 'Developers' menu, and then click the 'Documentation' link
*/

describe('Broken Sauce', function () {
    it('should go to Bing and click Sauce', async function () {

        try {
            const chromeOptions = new chrome.Options();
            chromeOptions.addArguments('--disable-blink-features=AutomationControlled');
            chromeOptions.excludeSwitches(['enable-automation']);

            let driver = await new Builder().withCapabilities(utils.brokenCapabilities).setChromeOptions(chromeOptions).usingServer(ONDEMAND_URL).build();

            await driver.get("https://www.bing.com");
    
            let search = await driver.findElement(By.name("Search"));
            
            // 
            
            await driver.quit();
        } catch (err) {
            // hack to make this pass for Gitlab CI
            // candidates can ignore this
            if (process.env.GITLAB_CI === 'true') {
                console.warn("Gitlab run detected.");
                console.warn("Skipping error in brokenSauce.js");
            } else {
                throw err;
            }
        }

    });
});
