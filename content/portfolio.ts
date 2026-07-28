import { audioProject } from "@/content/audio-project";

export type Proof = { value: string; label: string; detail: string };
export type SupportingProject = {
  name: string;
  description: string;
  stack: readonly string[];
  url: string;
};

export type PortfolioContent = {
  person: {
    name: string;
    englishName: string;
    graduation: string;
    major: string;
    location: string;
    roles: readonly string[];
  };
  hero: { eyebrow: string; title: string; summary: string };
  about: {
    positioning: string;
    focus: readonly string[];
  };
  proofs: readonly Proof[];
  featuredProject: {
    name: string;
    title: string;
    url: string;
    scope: string;
    summary: string;
    features: readonly string[];
    stack: readonly string[];
    image: { src: string; alt: string };
  };
  internship: {
    role: string;
    project: string;
    period: string;
    summary: string;
    evidence: readonly string[];
    judgmentPath: readonly string[];
  };
  caseStudies: readonly {
    title: string;
    scenario: string;
    approach: readonly string[];
    takeaway: string;
  }[];
  supportingProjects: readonly SupportingProject[];
  skills: readonly { group: string; level: string; items: readonly string[] }[];
  roadmap: readonly { stage: string; focus: string; status: string }[];
  contact: { email: string; github: string };
};

export const portfolio: PortfolioContent = {
  person: {
    name: "郭逢盛",
    englishName: "GUO FENGSHENG",
    graduation: "2027 届本科生",
    major: "计算机科学与技术",
    location: "地点不限",
    roles: ["接口测试", "初级测试开发", "智能硬件测试"],
  },
  hero: {
    eyebrow: "2027 届 · 计算机科学与技术 · 地点不限",
    title: "把测试过程，变成可追踪的质量证据。",
    summary: "具备消费电子音频产品 App 与设备联调经验的软件测试实习生，正在向接口自动化与测试开发方向发展。",
  },
  about: {
    positioning: "以需求、前置条件和日志证据为起点，形成可复现、可定位、可回归的测试闭环。",
    focus: ["智能硬件 / App 联调", "接口自动化", "测试开发"],
  },
  proofs: [
    { value: "200+", label: "实习 checklist 用例", detail: "覆盖耳机、充电盒与 App 联动场景" },
    { value: audioProject.quality.tests, label: "项目自动化测试", detail: "当前 Python 3.12 CI 通过" },
    { value: audioProject.quality.coverage, label: "项目测试覆盖率", detail: `覆盖率门槛为 ${audioProject.quality.coverageGate}` },
  ],
  featuredProject: {
    name: audioProject.slug,
    title: "消费电子音频产品测试管理与自动化辅助平台",
    url: audioProject.repository,
    scope: "个人求职展示项目，仅使用 mock/demo/sample 数据",
    summary:
      "围绕 Project、Version、TestCase、TestExecution、Defect 与 TestRun 抽象测试流程，并用 Dashboard 呈现执行与缺陷指标；公开演示仅使用 mock/demo/sample 数据。",
    features: [
      "测试执行与缺陷快照保留历史事实",
      "JUnit XML 安全解析、严格匹配、幂等导入与事务回滚",
      "AI 用例质量审查与 AI 辅助测试设计：默认离线 mock，需人工审核后才能形成正式用例",
      "Ruff、pytest、覆盖率门槛、迁移检查、Docker 与 GitHub Actions",
    ],
    stack: ["Python", "Flask", "SQLAlchemy", "Flask-Migrate", "pytest", "GitHub Actions"],
    image: {
      src: "/images/audio-dashboard.png",
      alt: "使用 mock 数据生成的音频测试管理平台 Dashboard 截图",
    },
  },
  internship: {
    role: "软件测试实习生",
    project: "头部消费电子品牌音频产品测试项目（驻场参与）",
    period: "2026.06 - 至今",
    summary:
      "以驻场软件测试实习生身份参与耳机、充电盒及配套 App 的版本测试，执行用例、提交并跟踪缺陷、完成回归验证。",
    evidence: [
      "覆盖功能、兼容性、回归、稳定性以及 App 与设备联调；涉及蓝牙耳机、充电盒、助听设备与睡眠耳机等对象",
      "使用 Android ADB / AppLog、左右耳串口日志、充电盒日志、刷机、抓包 / Mock 等方式辅助分析",
      "使用内部自动化测试平台执行 OTA 循环稳定性测试，完成设备配置、任务执行和日志采集。",
      "通过复测、跨设备对比和前置条件核对，区分产品、环境、用例和前置问题后再跟进缺陷归属",
    ],
    judgmentPath: ["核对用例与前置条件", "复现与记录", "日志检索", "跨设备对比", "判断归属", "回归验证"],
  },
  caseStudies: [
    {
      title: "通话异常的跨手机复现",
      scenario: "通话中出现异常，需要先排除手机、连接状态和环境差异。",
      approach: ["核对用例与连接前置", "在不同手机上复现对比", "结合日志记录共同条件"],
      takeaway: "用跨设备对比缩小问题边界，再提交可复现证据，避免把测试环境误判为产品问题。",
    },
    {
      title: "App 与设备状态不一致",
      scenario: "App 显示状态与耳机或充电盒的实际响应不一致。",
      approach: ["关联 UI 操作与 AppLog", "比对左右耳与充电盒日志", "核对指令、上报和最终状态"],
      takeaway: "把 UI、App 参数与设备侧响应串起来，定位不一致发生在哪一段链路。",
    },
    {
      title: "用例前置条件不满足",
      scenario: "执行中发现版本、配置或设备状态不满足用例前提。",
      approach: ["回看需求与用例预期", "确认版本、配置和设备状态", "决定阻塞、暂缓或提交缺陷"],
      takeaway: "先区分前置问题与产品问题，再选择处理方式，避免为了完成用例而给出失真的结论。",
    },
  ],
  supportingProjects: [
    {
      name: "软件测试学习与接口实训平台",
      description: "毕业设计：课程学习、题库、错题管理、内置模拟接口实训与用户数据隔离。",
      stack: ["Python", "Flask", "MySQL", "pytest"],
      url: "https://github.com/hzyufu-del/software-testing-platform",
    },
    {
      name: "自动化测试学习项目",
      description: "使用 Playwright + pytest POM 完成 UI 流程测试，并使用 requests 覆盖基础接口场景。",
      stack: ["Python", "Playwright", "pytest", "requests"],
      url: "https://github.com/hzyufu-del/AI-Powered-Testing-Framework",
    },
  ],
  skills: [
    { group: "实习测试实践", level: "实习中使用", items: ["功能 / 兼容性 / 回归测试", "App 与设备联调", "缺陷跟踪与回归", "日志辅助判断"] },
    { group: "测试平台项目", level: "个人项目实践", items: ["Flask", "SQLAlchemy", "pytest", "Docker", "GitHub Actions"] },
    { group: "能力建设", level: "正在学习", items: ["SQL GROUP BY / HAVING / INNER JOIN", "HTTP / REST", "requests", "pytest", "项目讲解与面试表达"] },
  ],
  roadmap: [
    { stage: "当前", focus: "智能硬件 / App 测试与联调", status: "实习中积累" },
    { stage: "下一步", focus: "接口自动化与测试开发", status: "正在学习" },
    { stage: "长期", focus: "AI 应用测试与 Agent 评测", status: "职业发展方向" },
  ],
  contact: {
    email: "hzyufu@gmail.com",
    github: "https://github.com/hzyufu-del",
  },
};
