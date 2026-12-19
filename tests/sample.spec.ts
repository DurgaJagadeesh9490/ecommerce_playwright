import { Page, expect, test } from "@playwright/test";

test.describe("login case", ()=>{

    test("valid login", async ({page}) =>{

        await page.goto('https::goole');
        await page.getByRole("checkbox", {name:"terms"}).click();
        await expect(page.getByPlaceholder("name")).toContainText('jaga');
        //Changes in the code - code changes from prB
        //Changes in the code - Code changes from PR-A
        //Pull practice change..
    })
})
