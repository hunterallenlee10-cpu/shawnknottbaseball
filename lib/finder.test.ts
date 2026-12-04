import { describe, expect, it } from "vitest";
import { getResult } from "./finder";

const ids = (r: ReturnType<typeof getResult>) => r.also.map((s) => s.id);

describe("getResult", () => {
  it("1. Young pitcher who just wants to get better: 60 minute pitching lesson, pitcher gear, no extras", () => {
    const r = getResult({ age: "8-10", skill: "pitching", concern: "better", timing: "spring" });
    expect(r.complete).toBe(true);
    expect(r.bookFirst).toBe("60 minute pitching lesson");
    expect(r.bookNote).toMatch(/switch to 30 minutes or keep 60/);
    expect(ids(r)).toEqual([]);
    expect(r.bring).toContain("Glove");
    expect(r.bring.at(-1)).toBe("No cleats or Crocs. Water. Arrive 15 minutes early.");
    expect(r.armNote).toBeUndefined();
  });

  it("2. High school pitcher with arm pain in the fall: Arm Care Plus and the calm arm note", () => {
    const r = getResult({ age: "hs", skill: "pitching", concern: "arm", timing: "fallwinter" });
    expect(ids(r)).toEqual(["armcare"]);
    expect(r.armNote).toMatch(/see a doctor first/);
    expect(r.message).toContain("Going on: Arm or shoulder hurts when throwing.");
  });

  it("3. Age 11 to 13 hitter getting ready for tryouts before spring: BP Days and Nuke Nights", () => {
    const r = getResult({ age: "11-13", skill: "hitting", concern: "tryouts", timing: "spring" });
    expect(r.bookFirst).toBe("60 minute hitting lesson");
    expect(ids(r)).toEqual(["bp"]);
    expect(r.bring).toEqual(
      expect.arrayContaining(["Bat", "Helmet (C-flap strongly encouraged)", "Batting gloves"]),
    );
  });

  it("4. College player wanting both skills: 90 minute combo, Arm Care Plus and video analysis", () => {
    const r = getResult({ age: "college", skill: "combo", concern: "velo", timing: "now" });
    expect(r.bookFirst).toBe("90 minute pitch and hit combo (or the Pitch/Hit Combo Hour)");
    expect(ids(r)).toEqual(["armcare", "video"]);
    expect(r.bring).toEqual(expect.arrayContaining(["Glove", "Bat"]));
  });

  it("5. Family more than an hour away, right away, softball hitter age 8 to 10: video analysis only", () => {
    const r = getResult({ age: "8-10", skill: "softball", concern: "contact", timing: "now", far: true });
    expect(r.bookFirst).toBe("60 minute softball hitting lesson");
    expect(ids(r)).toEqual(["video"]);
    expect(r.steps.map((s) => s.label)).toEqual([
      "Fill out the New Player Info Form",
      "Book it on Swift",
    ]);
    expect(r.message).toContain("We're more than an hour away.");
    expect(r.message).not.toMatch(/--|—/);
  });
});
