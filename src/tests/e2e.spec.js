import { expect, test } from "../fixtures/page.fixture";
import data from "../testdata/data";

test("e2e", async ({ page, homepage }) => {
  const { userdata } = data;
  await homepage.gotopage();

  await expect(homepage.firstname).toBeVisible();
  await expect(homepage.lastname).toBeEnabled();

  await homepage.fillform(
    userdata.firstname,
    userdata.lastname,
    userdata.email,
    userdata.password,
    userdata.confirmpassword
  );

  await expect(homepage.checkterms).toBeChecked();

  await homepage.submitform();

  await expect(homepage.formmessage).toContainText("Account created");

  await expect(homepage.latebtn).toBeVisible();

});

test("iframe handle", async ({ page, homepage }) => {
  await homepage.gotopage();

  const frame = page.frameLocator("#inner-iframe");

  await frame.getByPlaceholder("iframe name").fill("vamsee");
  await frame.getByRole("button", { name: "Submit" }).click();

  await expect(frame.locator("#if-msg")).toContainText("vamsee");
  await expect(page.getByTestId("iframe-result")).toContainText("vamsee");
});

test("shawdow dom handle", async ({ page, homepage }) => {
  await homepage.gotopage();

  const mybadhe = page.locator("#badge");

  mybadhe.getByRole("button", { name: "Shadow Click" }).click();

  expect(mybadhe).toHaveAttribute("data-state", "clicked");

});

test("content editable", async ({ page, homepage }) => {
  await homepage.gotopage();

  const textarea = page.getByTestId("rich");

  await textarea.clear();

  await textarea.fill("vamsee");

  await page.keyboard.press("Enter");

  await expect(page.locator("#rich-val")).toHaveText("vamsee");

});

test("fileupload", async ({ page, homepage }) => {
  await homepage.gotopage();

  await page
    .getByTestId("file-input")
    .setInputFiles("src\\tests\\vamseedhar (1).pdf");

  expect(page.locator("#file-name")).toHaveText("vamseedhar (1).pdf");

});

test("lazy list loads more items on scroll", async ({
  page,
  homepage,
}) => {
  await homepage.gotopage();

  const lazylist = page.getByTestId("lazy-list");
  const loadmsg = page.getByTestId("lazy-loading");

  await expect(lazylist.locator("div").nth(1)).toBeVisible();

  const count = await lazylist.locator("div").count();

  console.log(count);

  lazylist.evaluate(ev => {
    ev.scrollTop = ev.scrollHeight;
    ev.dispatchEvent(new Event("scroll"));
  });

 await expect(loadmsg).toBeVisible();
 await expect(loadmsg).toBeHidden({timeout:3000});

  const count2 = await lazylist.locator("div").count();

  console.log(count2);

  expect(count2).toBeGreaterThan(count);
});
