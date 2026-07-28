import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const guidePath = "docs/learning/testing-study-guide.md";

describe("personal testing study guide", () => {
  it("contains verified creator links without copied media", () => {
    expect(existsSync(guidePath)).toBe(true);
    const guide = readFileSync(guidePath, "utf8");

    expect(guide).toContain("https://space.bilibili.com/390023005");
    expect(guide).toContain("https://www.wangdanatest.top/");
    for (const videoId of [
      "BV1H62qYPEvi",
      "BV1rDHbz4EXg",
      "BV11FNy6UE2t",
      "BV1HY2CBkE3z",
      "BV1T9N86jEpw",
      "BV1KaQfYmEYy",
      "BV11Ca4zSE6u",
      "BV1PHUhBJEe6",
    ]) {
      expect(guide).toContain(videoId);
    }

    expect(guide).toContain("抖音账号");
    expect(guide).toContain("未能独立确认");
    expect(guide).toContain("第 2 周：接口测试");
    expect(guide).toContain("第 3 周：requests、pytest 与 SQL");
    expect(guide).toContain("20–30 条");
    expect(guide).toContain("12–20 条");
    expect(guide).toContain("不下载、复制或转载视频");
  });
});
