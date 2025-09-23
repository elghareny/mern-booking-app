/** @format */

import test, {expect} from "@playwright/test";
import path from "path";
const UI_URL = "http://localhost:5173/";

test.beforeEach(async ({page}) => {
	await page.goto(UI_URL);

	await page.getByRole("link", {name: "login"}).click();

	await page.locator("[name=email]").fill("mohamed1192000@gmail.com");
	await page.locator("[name=password]").fill("1192000");
	await page.getByRole("button", {name: "Sign In"}).click();
	await expect(page.getByText("Signin successful!")).toBeVisible();
});

test("should allow user to add hotel", async ({page}) => {
	await page.goto(`${UI_URL}add-hotel`);
	await page.locator("[name=name]").fill("Test Hotel");
	await page.locator("[name=city]").fill("Test City");
	await page.locator("[name=country]").fill("Test Country");
	await page
		.locator("[name=description]")
		.fill("This is Description of Test Hotel");
	await page.locator("[name=pricePerNight]").fill("100");
	await page.selectOption("[name=starRating]", "3");

	await page.getByText("Budget").click();
	await page.getByText("Free Wifi").check();
	await page.getByText("Parking").check();

	await page.locator("[name=adultCount]").fill("2");
	await page.locator("[name=childCount]").fill("3");

	await page.setInputFiles("[name='imageFiles']", [
		path.join(__dirname, "files", "1.jpg"),
		path.join(__dirname, "files", "2.jpg"),
	]);
	await page.getByRole("button", {name: "Save"}).click();
	// await expect(page.getByText("Hotel Created Successfully!")).toBeVisible();
});

test("should display hotels", async ({page}) => {
	page.goto(`${UI_URL}my-hotels`);
	await expect(page.getByText("mohamed said")).toBeVisible();
	await expect(page.getByText("mmmmmmmmmm")).toBeVisible();
});
