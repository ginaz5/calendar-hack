import { test, expect, type Page } from "@playwright/test";
import {
  gotoApp,
  htmlDragDrop,
  readDownload,
  weekRows,
  weekWorkouts,
  futureRaceDate,
} from "./helpers";

// Baseline plan used for most checks: a stable, content-rich marathon plan.
const PLAN = "higdon_int_mara1";

const undoButton = (page: Page) => page.getByRole("button", { name: /Undo|復原/ });

test.describe("Calendar Hack — existing functionality regression", () => {
  test("units toggle converts every distance (mi <-> km)", async ({ page }) => {
    await gotoApp(page, { p: PLAN, u: "mi", s: 1 });

    const inMi = await weekWorkouts(page, 0);
    expect(inMi).toContain("3 mi run");
    expect(inMi).toContain("8 mi");

    await page.locator('label[for="radio-km"]').click();
    await expect(page).toHaveURL(/[?&]u=km/);

    const inKm = await weekWorkouts(page, 0);
    expect(inKm).toContain("4.8 km run"); // 3 mi -> 4.8 km
    expect(inKm).toContain("12.9 km"); // 8 mi -> 12.9 km
    expect(inKm.join(" ")).not.toMatch(/\bmi\b/);
  });

  test("week-starts-on reorders the day headers", async ({ page }) => {
    await gotoApp(page, { p: PLAN, s: 1 });

    await expect(page.locator(".day-header").first()).toHaveText("Monday");

    await page.locator(".week-start-picker select").selectOption("0");
    await expect(page).toHaveURL(/[?&]s=0/);

    const headers = await page.locator(".day-header").allInnerTexts();
    expect(headers).toEqual([
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ]);
  });

  test("drag-swap two workouts, then undo reverts", async ({ page }) => {
    await gotoApp(page, { p: PLAN, u: "km", s: 1 });
    await expect(undoButton(page)).toBeDisabled();

    const week1 = weekRows(page).nth(0);
    const cross = week1.locator(".day-cell", { hasText: "Cross" });
    const run = week1.locator(".day-cell", { hasText: "8.1 km run" });

    await htmlDragDrop(page, cross.locator('[draggable="true"]'), run);

    // Monday (idx 0) was Cross, Wednesday (idx 2) was 8.1 km run — now swapped.
    const after = await weekWorkouts(page, 0);
    expect(after[0]).toBe("8.1 km run");
    expect(after[2]).toBe("Cross");
    await expect(undoButton(page)).toBeEnabled();

    await undoButton(page).click();
    const reverted = await weekWorkouts(page, 0);
    expect(reverted[0]).toBe("Cross");
    expect(reverted[2]).toBe("8.1 km run");
    await expect(undoButton(page)).toBeDisabled();
  });

  test("day-of-week swap moves a column across all weeks", async ({ page }) => {
    await gotoApp(page, { p: PLAN, u: "km", s: 1 });

    const monday = page.locator(".day-header", { hasText: "Monday" });
    const friday = page.locator(".day-header", { hasText: "Friday" });

    const before1 = await weekWorkouts(page, 0); // Mon idx0=Cross, Fri idx4=Rest
    expect(before1[0]).toBe("Cross");
    expect(before1[4]).toBe("Rest");

    await htmlDragDrop(page, monday, friday);

    const after1 = await weekWorkouts(page, 0);
    expect(after1[0]).toBe("Rest");
    expect(after1[4]).toBe("Cross");

    // The swap applies to every week, not just the first.
    const after2 = await weekWorkouts(page, 1);
    expect(after2[0]).toBe("Rest");
    expect(after2[4]).toBe("Cross");

    // Headers themselves stay put (only workouts move).
    await expect(page.locator(".day-header").first()).toHaveText("Monday");
  });

  test("changing the plan reloads the grid and details", async ({ page }) => {
    await gotoApp(page, { p: PLAN, s: 1 });
    const before = await weekRows(page).count();
    expect(before).toBeGreaterThan(15);

    await page.locator(".plan-and-date select").selectOption("Couch to 5K");
    await expect(page).toHaveURL(/[?&]p=c25k/);

    const after = await weekRows(page).count();
    expect(after).toBeLessThan(12);
    await expect(page.locator(".plan-details-content p").first()).toContainText(
      "Couch to 5K",
    );
    await expect(page.locator(".plan-details-content a")).toHaveAttribute(
      "href",
      /coachmag/,
    );
  });

  test("changing the goal date re-anchors the plan", async ({ page }) => {
    await gotoApp(page, { p: PLAN, s: 1 });
    const dateBtn = page.locator(".react-datepicker__input-container button");
    const before = await dateBtn.innerText();

    await dateBtn.click();
    await expect(page.locator(".react-datepicker")).toBeVisible();
    await page
      .locator(
        ".react-datepicker__day--015:not(.react-datepicker__day--outside-month)",
      )
      .click();

    // Picking a new race date updates the control, rewrites the `d` param, and
    // rebuilds the grid (without crashing).
    const after = await dateBtn.innerText();
    expect(after).not.toBe(before);
    expect(after).toContain("15");
    await expect(page).toHaveURL(/[?&]d=\d{4}-\d{2}-15/);
    expect(await weekRows(page).count()).toBeGreaterThan(15);
  });

  test("exports (English): iCal + CSV download with correct content", async ({
    page,
  }) => {
    await gotoApp(page, { p: PLAN, u: "km", s: 1, l: "en" });

    const ical = await readDownload(
      page,
      page.getByRole("button", { name: "Download iCal" }),
    );
    expect(ical).toContain("BEGIN:VCALENDAR");
    expect(ical).toContain("SUMMARY:Training Week 1");

    const csv = await readDownload(
      page,
      page.getByRole("button", { name: "Download CSV" }),
    );
    expect(csv.split("\n")[0]).toBe(
      "Week,Distance,Monday,Tuesday,Wednesday,Thursday,Friday,Saturday,Sunday",
    );
  });

  test("exports (Traditional Chinese): translated titles + headers", async ({
    page,
  }) => {
    await gotoApp(page, { p: PLAN, u: "km", s: 1, l: "zh-TW" });

    const ical = await readDownload(
      page,
      page.getByRole("button", { name: "下載 iCal" }),
    );
    expect(ical).toContain("SUMMARY:訓練第 1 週");
    expect(ical).toContain("SUMMARY:休息");

    const csv = await readDownload(
      page,
      page.getByRole("button", { name: "下載 CSV" }),
    );
    expect(csv.split("\n")[0]).toBe(
      "週,距離,星期一,星期二,星期三,星期四,星期五,星期六,星期日",
    );
  });

  test("switching language preserves units/plan/date/week-start", async ({
    page,
  }) => {
    const d = futureRaceDate();
    await gotoApp(page, { p: "c25k", u: "km", s: 0, d, l: "en" });

    await page.locator('label[for="radio-lang-zh"]').click();

    await expect(page).toHaveURL(/[?&]l=zh-TW/);
    await expect(page).toHaveURL(/[?&]p=c25k/);
    await expect(page).toHaveURL(/[?&]u=km/);
    await expect(page).toHaveURL(/[?&]s=0/);
    await expect(page).toHaveURL(new RegExp(`[?&]d=${d}`));
    // UI actually switched language (no reload needed).
    await expect(page.getByRole("heading", { name: "每週起始日" })).toBeVisible();
  });

  test("removed plan degrades gracefully", async ({ page }) => {
    await gotoApp(page, { p: "pfitz_18_55", l: "zh-TW" });

    await expect(page.locator(".plan-removed-message")).toBeVisible();
    await expect(page.locator(".week-grid")).toHaveCount(0);
  });

  test("no console errors during a typical session", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() !== "error") return;
      const t = msg.text();
      // Ignore environment noise unrelated to app logic.
      if (/favicon|manifest\.json|fonts\.g(oogle|static)/i.test(t)) return;
      errors.push(t);
    });
    page.on("pageerror", (e) => errors.push(String(e)));

    await gotoApp(page, { p: PLAN, u: "mi", s: 1, l: "en" });
    await page.locator('label[for="radio-km"]').click();
    await page.locator('label[for="radio-lang-zh"]').click();
    await expect(page.locator(".week-grid").first()).toBeVisible();

    expect(errors).toEqual([]);
  });
});
