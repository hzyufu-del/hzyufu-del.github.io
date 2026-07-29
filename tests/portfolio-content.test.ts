import { describe, expect, it } from "vitest";
import { audioProject } from "@/content/audio-project";
import { portfolio } from "@/content/portfolio";

describe("portfolio content boundaries", () => {
  it("contains the approved autumn recruiting identity and evidence", () => {
    expect(portfolio.person.name).toBe("郭逢盛");
    expect(portfolio.person.graduation).toContain("2027 届");
    expect(portfolio.hero.eyebrow).toBe(
      "安克创新软件测试实习生 · 2027 届 · 计算机科学与技术 · 可接受异地",
    );
    expect(portfolio.hero.summary).toBe(
      "具备消费电子音频产品 App、耳机、充电盒及助听类设备联调、日志分析和缺陷闭环经验，正在向接口自动化与初级测试开发方向发展。",
    );
    expect(portfolio.proofs.map((proof) => proof.value)).toEqual([
      "20+",
      "622 passed",
      "94.01%",
    ]);
    expect(portfolio.proofs.map((proof) => proof.label)).toEqual([
      "真实缺陷提交与回归",
      "pytest 自动化测试",
      "项目测试覆盖率",
    ]);
    expect(portfolio.proofs[2]?.detail).toBe("CI 覆盖率门槛 90%");
  });

  it("publishes only the approved contact channels", () => {
    const serialized = JSON.stringify(portfolio);
    expect(portfolio.contact.email).toBe("hzyufu@gmail.com");
    expect(portfolio.contact.github).toBe("https://github.com/hzyufu-del");
    expect(serialized).not.toMatch(/\b1[3-9]\d{9}\b/);
    expect(portfolio.internship.role).toBe("安克创新");
    expect(portfolio.internship.project).toBe("软件测试实习生");
    expect(portfolio.internship.period).toBe("2026.06—至今");
    expect(portfolio.internship.summary).toContain("参与安克创新消费电子音频产品测试项目");
    expect(portfolio.internship.evidence).toContain(
      "协助新人熟悉测试环境、基础流程和用例执行要求。",
    );
  });

  it("keeps flagship claims mock scoped and grounded in verified repository features", () => {
    const serialized = JSON.stringify({ portfolio, audioProject });
    expect(portfolio.featuredProject.scope).toContain("mock/demo/sample");
    expect(portfolio.featuredProject.summary).toContain(
      "Project、Version、TestCase、TestExecution、Defect 与 TestRun",
    );
    expect(portfolio.featuredProject.features.join(" ")).toContain("JUnit XML");
    expect(portfolio.featuredProject.features.join(" ")).toContain("pytest");
    expect(portfolio.featuredProject.features.join(" ")).toContain("数据库迁移检查");
    expect(portfolio.featuredProject.features.join(" ")).toContain("Docker");
    expect(portfolio.featuredProject.features.join(" ")).toContain("GitHub Actions");
    expect(portfolio.supportingProjects).toHaveLength(2);
    expect(portfolio.supportingProjects[0]?.description).toContain("内置模拟接口实训");
    expect(portfolio.supportingProjects[0]?.description).toContain("用户数据隔离");
    expect(portfolio.supportingProjects[1]?.description).toContain(
      "Playwright + pytest POM",
    );
    expect(portfolio.supportingProjects[1]?.description).toContain("requests");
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
    expect(portfolio.about.groups.map((group) => group.label)).toEqual([
      "已用于实习",
      "已用于个人项目",
      "正在提升",
    ]);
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
    expect(portfolio.caseStudies.every((study) => Boolean(study.result))).toBe(true);
    expect(portfolio.roadmap[1]?.status).toContain("发展目标");
    expect(portfolio.roadmap[2]?.status).toContain("发展目标");
  });

  it("does not overstate internship or automation ownership", () => {
    const publicCopy = JSON.stringify({ portfolio, audioProject });
    const forbidden = [
      ["安克", "正式员工"].join(""),
      ["负责安克产品", "整体质量"].join(""),
      ["独立开发 OTA", "自动化脚本"].join(""),
      ["搭建公司", "自动化框架"].join(""),
      ["熟练掌握", "接口自动化"].join(""),
      ["自动化测试开发", "工程师"].join(""),
    ];

    for (const phrase of forbidden) {
      expect(publicCopy).not.toContain(phrase);
    }
  });
});
