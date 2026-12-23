// tests/login/positiveLogin.spec.js  (data-driven idea)
import { test, expect } from "../fixtures/baseFixture.js";
import { readJSON } from "../utils/data/dataReader.js";

const users = readJSON("login/users.json");

// One test PER valid user — generated from data
for (const [key, user] of Object.entries(users)) {
    if (!user.canLogin) {
        continue;
    }
    test(`valid user "${key}" can log in`, async ({
        loginPage,
        inventoryPage,
    }) => {
        await loginPage.open();
        await loginPage.login(user.username, user.password);
        expect(await inventoryPage.isLoaded()).toBeTruthy();
    });
}