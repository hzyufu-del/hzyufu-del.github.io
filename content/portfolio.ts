import { audioProject } from "@/content/audio-project";

export type Proof = { value: string; label: string; detail: string };
export type ContentGroup = { label: string; items: readonly string[] };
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
    groups: readonly ContentGroup[];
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
    result: string;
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
    location: "可接受异地",
    roles: ["接口测试", "初级测试开发", "智能硬件测试"],
  },
  hero: {
    eyebrow: "安克创新软件测试实习生 · 2027 届 · 计算机科学与技术 · 可接受异地",
    title: "把测试过程，变成可追踪的质量证据。",
    summary:
      "具备消费电子音频产品 App、耳机、充电盒及助听类设备联调、日志分析和缺陷闭环经验，正在向接口自动化与初级测试开发方向发展。",
  },
  about: {
    positioning: "以需求、前置条件和日志证据为起点，形成可复现、可定位、可回归的测试闭环。",
    groups: [
      {
        label: "已用于实习",
        items: [
          "智能硬件 / App 与设备联调",
          "功能、兼容性、回归与稳定性测试",
          "日志辅助判断与缺陷闭环",
        ],
      },
      {
        label: "已用于个人项目",
        items: [
          "Python / Flask / SQLAlchemy",
          "pytest / SQLite",
          "Docker / GitHub Actions",
        ],
      },
      {
        label: "正在提升",
        items: [
          "SQL",
          "HTTP / REST API / requests",
          "接口自动化与初级测试开发",
        ],
      },
    ],
  },
  proofs: [
    {
      value: "20+",
      label: "真实缺陷提交与回归",
      detail: "覆盖 App、耳机、充电盒及设备联调场景",
    },
    {
      value: `${audioProject.quality.tests} passed`,
      label: "pytest 自动化测试",
      detail: "当前 Python 3.12 CI 通过",
    },
    {
      value: audioProject.quality.coverage,
      label: "项目测试覆盖率",
      detail: `CI 覆盖率门槛 ${audioProject.quality.coverageGate}`,
    },
  ],
  featuredProject: {
    name: audioProject.slug,
    title: "消费电子音频产品测试管理与自动化辅助平台",
    url: audioProject.repository,
    scope: "个人求职展示项目，仅使用 mock/demo/sample 数据",
    summary:
      "围绕 Project、Version、TestCase、TestExecution、Defect 与 TestRun 抽象测试流程，并通过 Dashboard 呈现执行、版本质量与缺陷指标。",
    features: [
      "Project、Version、TestCase、TestExecution、Defect 与 TestRun 组成可追踪的测试闭环，Dashboard 从数据库聚合质量指标。",
      "JUnit XML 经过安全解析、版本内用例匹配和幂等校验后，按 TestRun 批次导入 TestExecution。",
      "pytest 自动化测试、90% 覆盖率门槛与数据库迁移检查共同约束回归质量。",
      "Docker 支持本地演示交付，GitHub Actions 在 Python 3.12 下执行质量检查。",
    ],
    stack: [
      "Python",
      "Flask",
      "SQLAlchemy",
      "SQLite",
      "pytest",
      "Docker",
      "GitHub Actions",
    ],
    image: {
      src: "/images/audio-dashboard.png",
      alt: "使用 mock 数据生成的音频测试管理平台 Dashboard 截图",
    },
  },
  internship: {
    role: "安克创新",
    project: "软件测试实习生",
    period: "2026.06—至今",
    summary:
      "参与安克创新消费电子音频产品测试项目，涉及蓝牙耳机、充电盒、助听设备、睡眠耳机及配套 App。",
    evidence: [
      "参与功能、兼容性、回归、稳定性以及 App 与设备联调测试；",
      "根据需求、版本、配置及设备状态执行和维护测试用例；",
      "使用 Android ADB、AppLog、左右耳串口日志及充电盒日志辅助分析问题；",
      "结合刷机、抓包和 Mock 验证 App 参数下发、设备接收及实际响应；",
      "提交并跟踪缺陷，完成问题复现、日志采集、回归不通过打回及后续闭环；",
      "使用内部自动化测试平台执行 OTA 循环稳定性测试，完成设备配置、任务执行和日志采集；",
      "通过跨设备复现、前置条件核对和日志分析，区分产品、环境、用例及配置问题；",
      "协助新人熟悉测试环境、基础流程和用例执行要求。",
    ],
    judgmentPath: [
      "核对需求、用例与前置条件",
      "复现并记录现象",
      "采集 App 与设备日志",
      "跨设备、版本与配置对比",
      "判断问题归属",
      "回归验证并闭环",
    ],
  },
  caseStudies: [
    {
      title: "通话异常的跨手机复现",
      scenario: "通话中出现异常，需要先排除手机、连接状态和环境差异。",
      approach: [
        "核对用例和连接前置",
        "在不同手机上复现对比",
        "结合日志记录共同条件",
        "缩小问题边界，避免把环境问题误判为产品缺陷",
      ],
      result: "通过跨设备对比缩小异常范围，为后续判断产品问题或环境问题提供可复现证据。",
    },
    {
      title: "App 与设备状态不一致",
      scenario: "App 显示状态与耳机或充电盒的实际响应不一致。",
      approach: [
        "关联 UI 操作和 AppLog",
        "对比左右耳与充电盒日志",
        "核对指令、参数上报和设备最终状态",
        "判断异常位于 UI、App 参数下发、通信链路还是设备响应阶段",
      ],
      result: "将页面表现、App 参数和设备响应串联分析，定位状态不一致发生的链路阶段。",
    },
    {
      title: "用例前置条件不满足",
      scenario: "执行中发现版本、配置或设备状态不满足用例前提。",
      approach: [
        "回看需求和用例预期",
        "核对版本、配置和设备状态",
        "判断应该阻塞、暂停、修改用例还是提交缺陷",
        "避免为了完成用例而给出失真结论",
      ],
      result: "区分产品、环境、配置和用例问题，避免提交不准确的缺陷结论。",
    },
  ],
  supportingProjects: [
    {
      name: "软件测试学习与接口实训平台",
      description:
        "毕业设计：课程学习、题库练习、错题管理、内置模拟接口实训、学习统计与用户数据隔离。",
      stack: ["Python", "Flask", "SQLAlchemy", "MySQL", "pytest"],
      url: "https://github.com/hzyufu-del/software-testing-platform",
    },
    {
      name: "自动化测试学习项目",
      description:
        "使用 Playwright + pytest POM 完成登录与购物车 UI 流程测试，并使用 requests + pytest 覆盖 GET、POST 和 404 接口场景。",
      stack: ["Python", "Playwright", "pytest", "requests"],
      url: "https://github.com/hzyufu-del/AI-Powered-Testing-Framework",
    },
  ],
  skills: [
    {
      group: "实习测试实践",
      level: "实习中使用",
      items: [
        "功能 / 兼容性 / 回归 / 稳定性测试",
        "App 与设备联调",
        "Android ADB / AppLog",
        "设备串口及充电盒日志",
        "固件烧录",
        "抓包 / Mock",
        "缺陷跟踪与回归",
        "日志辅助判断",
      ],
    },
    {
      group: "测试平台项目",
      level: "个人项目实践",
      items: [
        "Python",
        "Flask",
        "SQLAlchemy",
        "SQLite",
        "pytest",
        "Docker",
        "GitHub Actions",
        "Git",
      ],
    },
    {
      group: "能力建设",
      level: "正在学习",
      items: [
        "SQL GROUP BY / HAVING / INNER JOIN",
        "HTTP / REST API",
        "requests",
        "pytest fixture、参数化和接口自动化整合",
        "项目讲解与面试表达",
      ],
    },
  ],
  roadmap: [
    {
      stage: "当前",
      focus: "智能硬件 / App 测试与联调",
      status: "实习中持续积累",
    },
    {
      stage: "下一步",
      focus: "接口自动化与测试开发",
      status: "发展目标（正在提升）",
    },
    {
      stage: "长期",
      focus: "AI 应用测试与 Agent 评测",
      status: "长期发展目标",
    },
  ],
  contact: {
    email: "hzyufu@gmail.com",
    github: "https://github.com/hzyufu-del",
  },
};
