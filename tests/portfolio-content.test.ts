import { describe, expect, it } from "vitest";
import { audioProject } from "@/content/audio-project";
import { portfolio } from "@/content/portfolio";

describe("portfolio content boundaries", () => {
  it("contains the approved identity and evidence", () => {
    expect(portfolio.person.name).toBe("郭逢盛");
    expect(portfolio.person.graduation).toContain("2027 届");
    expect(portfolio.proofs.map((proof) => proof.value)).toEqual([
      "200+",
      "622",
      "94.01%",
    ]);
  });

  it("publishes only the approved contact channels", () => {
    const serialized = JSON.stringify(portfolio);
    expect(portfolio.contact.email).toBe("hzyufu@gmail.com");
    expect(portfolio.contact.github).toBe("https://github.com/hzyufu-del");
    expect(serialized).not.toMatch(/\b1[3-9]\d{9}\b/);
    expect(portfolio.internship.project).toBe("头部消费电子品牌音频产品测试项目（驻场参与）");
    expect(portfolio.internship.summary).toContain("驻场软件测试实习生");
  });

  it("keeps flagship claims mock scoped and excludes API as a flagship feature", () => {
    const serialized = JSON.stringify({ portfolio, audioProject });
    expect(portfolio.featuredProject.scope).toContain("mock/demo/sample");
    expect(portfolio.featuredProject.features.join(" ")).not.toContain("接口测试");
    expect(portfolio.supportingProjects).toHaveLength(2);
    expect(serialized).not.toContain("Web-UI-AutoTest");
  });

  it("uses current project quality evidence and rejects stale or unsafe public copy", () => {
    expect(audioProject.quality.tests).toBe("622");
    expect(audioProject.quality.coverage).toBe("94.01%");
    expect(audioProject.quality.migrationHead).toBe("c5d8a9e4f2b1");
    expect(audioProject.capabilities.restApi).toBe(
      "提供版本化 REST API，用于 TestCase、TestExecution 与 Defect 的受控读写。",
    );
    expect(audioProject.capabilities.restApi).not.toMatch(/\b(?:Project|Version)\b/);

    const publicCopy = JSON.stringify({ portfolio, audioProject });
    for (const forbidden of [
      "297",
      "92.48%",
      "生产级平台",
      "独立手写了全部代码",
      "AI 自动执行测试",
      "生产环境认证",
      "JWT",
      "OAuth",
      "RBAC",
      "Appium",
      "Agent execution",
      "Agent 执行",
      "Agent 自动执行",
      "真实企业数据",
    ]) {
      expect(publicCopy).not.toContain(forbidden);
    }
  });

  it("separates internship, project, and learning skill levels with three sanitized cases", () => {
    expect(portfolio.skills.map((group) => group.level)).toEqual([
      "实习中使用",
      "个人项目实践",
      "正在学习",
    ]);
    expect(portfolio.caseStudies.map((study) => study.title)).toEqual([
      "通话异常的跨手机复现",
      "App 与设备状态不一致",
      "用例前置条件不满足",
    ]);
  });
});
