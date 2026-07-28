import { describe, expect, it } from "vitest";
import { metadata } from "@/app/layout";

describe("portfolio metadata", () => {
  it("describes the approved job-seeking identity for sharing", () => {
    expect(metadata.openGraph).toMatchObject({
      title: "郭逢盛｜测试开发与软件测试作品集",
      type: "website",
      locale: "zh_CN",
    });
  });

  it("provides a site icon without relying on the missing favicon.ico", () => {
    expect(metadata.icons).toEqual({ icon: "/favicon.svg" });
  });
});
