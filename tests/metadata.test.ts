import { describe, expect, it } from "vitest";
import { metadata } from "@/app/layout";

describe("portfolio metadata", () => {
  it("describes the approved job-seeking identity for sharing", () => {
    expect(metadata.openGraph).toMatchObject({
      title: "郭逢盛｜测试开发与软件测试作品集",
      type: "website",
      locale: "zh_CN",
    });
    expect(metadata.description).toContain("安克创新软件测试实习生");
    expect(metadata.description).toContain("2027 届");
    expect(metadata.openGraph?.description).toContain("智能硬件");
    expect(metadata.openGraph?.description).toContain("接口测试");
  });

  it("provides a site icon without relying on the missing favicon.ico", () => {
    expect(metadata.icons).toEqual({ icon: "/favicon.svg" });
  });
});
