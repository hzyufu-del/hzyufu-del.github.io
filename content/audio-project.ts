export const audioProject = {
  slug: "audio-test-management-platform",
  name: "Audio Test Management Platform",
  subtitle: "面向消费电子音频测试场景的测试管理与 AI 辅助测试平台",
  status: "核心 V1 已完成 · 持续维护",
  repository: "https://github.com/hzyufu-del/audio-test-management-platform",
  capabilities: {
    restApi: "提供版本化 REST API，用于 TestCase、TestExecution 与 Defect 的受控读写。",
  },
  boundary: "个人求职展示项目，所有演示均使用 mock/demo/sample 数据。",
  workflows: [
    {
      title: "手工测试闭环",
      summary: "围绕项目、版本、用例、执行与缺陷组织手工测试，并通过回归结果确认问题闭环。",
    },
    {
      title: "JUnit XML 结果导入",
      summary: "先进行有边界的安全解析与版本内用例匹配，再以报告摘要保证幂等，整批写入失败时统一回滚。",
    },
    {
      title: "版本化 REST API",
      summary: "以严格输入结构、明确 HTTP 状态、历史快照和事务回滚支撑用例、执行与缺陷闭环。",
    },
    {
      title: "AI Test Design",
      summary: "从需求提取测试点和候选草稿，经 Human Review 编辑、接受或拒绝后，才把接受项转为正式 TestCase。",
    },
  ],
  decisions: [
    {
      title: "历史快照保留事实",
      summary: "执行与缺陷保存创建时的关键字段，后续修改用例不会重写历史证据。",
    },
    {
      title: "安全且幂等的结果导入",
      summary: "限制 XML 大小、深度与字段长度，阻止重复报告，并在单一事务中写入 TestRun 与执行结果。",
    },
    {
      title: "严格的接口契约",
      summary: "REST 层使用严格结构、清晰状态码、业务状态约束、快照与安全回滚测试。",
    },
    {
      title: "确定性日志分析",
      summary: "按固定规则在内存中分析等级、领域与风险，只保存元数据和有上限摘要，不持久化原始日志。",
    },
    {
      title: "人工审核后原子接受",
      summary: "AI 草稿默认由离线 mock 生成；人工编辑、接受或拒绝，接受时正式用例与审计状态在同一事务提交。",
    },
    {
      title: "受控的本地交付边界",
      summary: "Docker Compose 仅绑定本机回环地址，容器以非 root 用户运行，默认关闭外部 AI 并使用离线 mock。",
    },
  ],
  contribution: "开发过程使用 AI 辅助实现；本人负责代码审查、测试与结果验证，并对需求拆解、边界判断和最终交付负责。",
  limitations: [
    "未实现可用于线上环境的身份认证与权限控制。",
    "未实现多租户与分布式扩展。",
    "未实现移动设备端自动化。",
    "未实现智能体自主运行测试任务。",
    "不接入企业真实业务数据。",
    "定位为单机求职演示，不作为线上部署方案。",
  ],
  quality: {
    tests: "622",
    coverage: "94.01%",
    coverageGate: "90%",
    ci: "Python 3.12 CI passed",
    migrationHead: "c5d8a9e4f2b1",
  },
} as const;
