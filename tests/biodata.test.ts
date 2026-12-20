import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { INSPIRATIONS } from "../lib/biodata/inspirations.ts";
import { ageFrom, displayValue, FIELDS, initials, sanitizeProfile, sectionRows } from "../lib/biodata/schema.ts";
import { isStepComplete, STEPS } from "../lib/biodata/steps.ts";

const TODAY = new Date(2026, 11, 19);

describe("age", () => {
  it("counts whole years and respects birthdays", () => {
    assert.equal(ageFrom("1998-12-19", TODAY), 28);
    assert.equal(ageFrom("1998-12-20", TODAY), 27);
    assert.equal(ageFrom("not-a-date", TODAY), null);
    assert.equal(ageFrom("2030-01-01", TODAY), null);
  });
});

describe("display values", () => {
  it("hides empty fields", () => {
    assert.equal(displayValue("father", { father: "   " }, "en", TODAY), null);
    assert.deepEqual(sectionRows("family", {}, "en", TODAY), []);
  });

  it("shows date of birth with age, and translated select labels", () => {
    assert.equal(displayValue("dateOfBirth", { dateOfBirth: "1998-03-12" }, "en", TODAY), "12 Mar 1998 · 28 years");
    assert.equal(displayValue("dateOfBirth", { dateOfBirth: "1998-03-12" }, "hi", TODAY), "12 मार्च 1998 · 28 वर्ष");
    assert.equal(displayValue("maritalStatus", { maritalStatus: "never-married" }, "hi", TODAY), "अविवाहित");
    assert.equal(displayValue("timeOfBirth", { timeOfBirth: "18:05" }, "en", TODAY), "6:05 PM");
  });

  it("makes initials for the photo placeholder", () => {
    assert.equal(initials("Ananya Sharma"), "AS");
    assert.equal(initials(""), "♥");
  });
});

describe("stored profile (untrusted)", () => {
  it("keeps known string fields only, capped to their max length", () => {
    const p = sanitizeProfile({ values: { fullName: "x".repeat(500), evil: "<script>", phone: 12345 }, photoId: "../../secret", photoCrop: { y: 900, zoom: "big" } });
    assert.equal(p.values.fullName?.length, FIELDS.find((f) => f.key === "fullName")!.maxLength);
    assert.equal((p.values as Record<string, unknown>).evil, undefined);
    assert.equal(p.values.phone, undefined);
    assert.equal(p.photoId, null);
    assert.deepEqual(p.photoCrop, { y: 100, zoom: 1 });
  });

  it("survives garbage", () => {
    assert.deepEqual(sanitizeProfile("nope").values, {});
    assert.deepEqual(sanitizeProfile(null).values, {});
  });
});

describe("steps", () => {
  it("marks a step complete only when its key fields are filled", () => {
    const personal = STEPS[0];
    assert.equal(isStepComplete(personal, { fullName: "A" }), false);
    assert.equal(isStepComplete(personal, { fullName: "A", dateOfBirth: "1998-01-01" }), true);
    assert.equal(isStepComplete(STEPS.find((s) => s.id === "design")!, {}), false);
  });
});

describe("inspiration samples", () => {
  it("have a name and at least four filled sections", () => {
    for (const x of INSPIRATIONS) {
      assert.ok(x.profile.values.fullName, x.id);
      const filled = (["personal", "career", "family", "lifestyle", "about", "partner"] as const).filter((s) => sectionRows(s, x.profile.values, x.design.language, TODAY).length);
      assert.ok(filled.length >= 4, x.id);
    }
  });
});
