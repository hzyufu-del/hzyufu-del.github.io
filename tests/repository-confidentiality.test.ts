import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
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
  it("keeps the repository description aligned with the public job targets", () => {
    const readme = readFileSync("README.md", "utf8");

    expect(readme).toContain("接口测试、初级测试开发和智能硬件测试");
    expect(readme).not.toContain("自动化测试岗位");
  });

  it("does not retain private identifiers, internal artifacts, or overstated employment claims", () => {
    const trackedFiles = execFileSync("git", ["ls-files", "-z"])
      .toString("utf8")
      .split("\0")
      .filter((file) => file && textExtensions.has(extname(file)));
    const internalPlanningFiles = trackedFiles.filter(
      (file) => file.startsWith("docs/superpowers/") && existsSync(file),
    );
    const mainlandMobile = /\b1[3-9]\d{9}\b/;
    const localWindowsUserPath = /[A-Za-z]:[\\/]+Users[\\/]+[^\\/\s`]+/;
    const forbiddenPhrases = [
      ["安克", "正式员工"].join(""),
      ["内部项目", "代号"].join(""),
      ["真实公司", "日志"].join(""),
      ["未脱敏内部", "截图"].join(""),
      ["独立开发 OTA", "自动化脚本"].join(""),
      ["搭建公司", "自动化框架"].join(""),
    ];
    const violations: string[] = [];

    expect(internalPlanningFiles).toEqual([]);

    for (const file of trackedFiles.filter(existsSync)) {
      const source = readFileSync(file, "utf8");
      if (mainlandMobile.test(source)) violations.push(`${file}: mobile number`);
      if (localWindowsUserPath.test(source)) violations.push(`${file}: local user path`);
      for (const phrase of forbiddenPhrases) {
        if (source.includes(phrase)) violations.push(`${file}: ${phrase}`);
      }
    }

    expect(violations).toEqual([]);
  });
});
