import { type Page, type Locator } from "@playwright/test";
import { readFileSync } from "node:fs";

export type AppParams = {
  l?: "en" | "zh-TW";
  p?: string;
  u?: "mi" | "km";
  s?: 0 | 1 | 6;
  d?: string; // yyyy-MM-dd; defaults to a future date
};

// A race date safely in the future, so the app does not coerce a stale one.
// (App.tsx requires the end date to be after today.)
export function futureRaceDate(daysAhead = 140): string {
  const d = new Date();
  d.setDate(d.getDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

// Navigate to the app with a deterministic query state.
export async function gotoApp(page: Page, params: AppParams = {}): Promise<void> {
  const q = new URLSearchParams();
  q.set("l", params.l ?? "en");
  if (params.p) q.set("p", params.p);
  q.set("u", params.u ?? "mi");
  q.set("s", String(params.s ?? 1));
  q.set("d", params.d ?? futureRaceDate());
  await page.goto(`?${q.toString()}`);
  // Wait for the grid (or the removed-plan message) to render.
  await page
    .locator(".week-grid, .plan-removed-message")
    .first()
    .waitFor({ state: "visible" });
}

// react-dnd's HTML5 backend ignores Playwright's native mouse drag, so we dispatch a
// real HTML5 drag sequence (dragstart -> dragenter -> dragover -> drop -> dragend)
// sharing a single DataTransfer. `source` is the draggable element, `target` the drop zone.
export async function htmlDragDrop(
  page: Page,
  source: Locator,
  target: Locator,
): Promise<void> {
  const srcHandle = await source.elementHandle();
  const tgtHandle = await target.elementHandle();
  if (!srcHandle || !tgtHandle) throw new Error("drag source/target not found");
  await page.evaluate(
    ([src, tgt]) => {
      const dt = new DataTransfer();
      const fire = (type: string, el: Element) => {
        const r = el.getBoundingClientRect();
        el.dispatchEvent(
          new DragEvent(type, {
            bubbles: true,
            cancelable: true,
            composed: true,
            dataTransfer: dt,
            clientX: r.x + r.width / 2,
            clientY: r.y + r.height / 2,
          }),
        );
      };
      fire("dragstart", src as Element);
      fire("dragenter", tgt as Element);
      fire("dragover", tgt as Element);
      fire("drop", tgt as Element);
      fire("dragend", src as Element);
    },
    [srcHandle, tgtHandle],
  );
}

// Click a download trigger and return the downloaded file's text content.
export async function readDownload(
  page: Page,
  trigger: Locator,
): Promise<string> {
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    trigger.click(),
  ]);
  const path = await download.path();
  return readFileSync(path, "utf8");
}

// Week rows only. The first `.week-grid` is the day-of-week header row
// (CalendarGrid.getHeader); real weeks are the `.week-grid`s that contain a
// `.week-summary`.
export function weekRows(page: Page): Locator {
  return page.locator(".week-grid", { has: page.locator(".week-summary") });
}

// Texts of the workout paragraphs in each day cell of the Nth week (0-based).
export async function weekWorkouts(page: Page, weekIndex: number): Promise<string[]> {
  return weekRows(page)
    .nth(weekIndex)
    .locator(".day-cell")
    .evaluateAll((cells) =>
      cells.map((c) =>
        [...c.querySelectorAll("p")]
          .map((p) => p.textContent?.trim() ?? "")
          .filter(Boolean)
          .join(" "),
      ),
    );
}
