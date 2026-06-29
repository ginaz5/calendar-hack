import { normalizeTitle, translateTitle } from "./workoutI18n";

describe("workoutI18n", () => {
  describe("normalizeTitle", () => {
    it("collapses distance tokens to {}", () => {
      expect(normalizeTitle("Recovery {5:8}")).toEqual("Recovery {}");
      expect(normalizeTitle("Recovery {6:10}")).toEqual("Recovery {}");
      expect(normalizeTitle("Recovery {4-5:6-8}")).toEqual("Recovery {}");
    });

    it("collapses multiple tokens", () => {
      expect(
        normalizeTitle("Marathon-pace run {16} with {8} at marathon pace"),
      ).toEqual("Marathon-pace run {} with {} at marathon pace");
    });

    it("leaves token-free titles unchanged", () => {
      expect(normalizeTitle("Rest")).toEqual("Rest");
    });
  });

  describe("translateTitle", () => {
    it("returns the original string for English", () => {
      expect(translateTitle("Recovery {5:8}", "en")).toEqual("Recovery {5:8}");
    });

    it("translates a known title while preserving the distance token", () => {
      expect(translateTitle("Recovery {5:8}", "zh-TW")).toEqual("恢復跑 {5:8}");
      expect(translateTitle("Rest", "zh-TW")).toEqual("休息");
    });

    it("preserves multiple tokens in order", () => {
      expect(
        translateTitle("Marathon-pace run {16} with {8} at marathon pace", "zh-TW"),
      ).toEqual("馬拉松配速跑 {16}，其中 {8} 以馬拉松配速");
    });

    it("falls back to English for an untranslated title", () => {
      const exotic = "Quantum interval {42} on the moon";
      expect(translateTitle(exotic, "zh-TW")).toEqual(exotic);
    });

    it("handles empty input", () => {
      expect(translateTitle("", "zh-TW")).toEqual("");
    });
  });
});
