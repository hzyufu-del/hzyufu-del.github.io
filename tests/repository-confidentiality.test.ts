import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { extname } from "node:path";
import { describe, expect, it } from "vitest";

const textExtensions = new Set([
  ".css",
  ".json",
  ".md",
  ".mjs",
  ".ts",
  ".tsx",
  ".yaml",
  ".yml",
]);

describe("tracked repository confidentiality", () => {
  it("does not retain a mobile number, a named internship brand, or a local user path", () => {
    const trackedFiles = execFileSync("git", ["ls-files", "-z"])
      .toString("utf8")
      .split("\0")
      .filter((file) => file && textExtensions.has(extname(file)));
    const namedInternshipBrand = new RegExp(["An", "ker"].join(""), "i");
    const mainlandMobile = /\b1[3-9]\d{9}\b/;
    const localWindowsUserPath = /[A-Za-z]:[\\/]+Users[\\/]+[^\\/\s`]+/;
    const violations: string[] = [];

    for (const file of trackedFiles) {
      const source = readFileSync(file, "utf8");
      if (mainlandMobile.test(source)) violations.push(`${file}: mobile number`);
      if (namedInternshipBrand.test(source)) violations.push(`${file}: named internship brand`);
      if (localWindowsUserPath.test(source)) violations.push(`${file}: local user path`);
    }

    expect(violations).toEqual([]);
  });
});
