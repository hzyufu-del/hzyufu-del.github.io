# GitHub Pages 求职主页镜像设计

## 目标

为现有公开作品集增加一个独立的 GitHub Pages 访问入口：

- 主地址：`https://hzyufu-del.github.io`
- 面向无法稳定访问 `chatgpt.site` 的招聘人员
- 保留现有 Sites 地址和发布流程，两套站点互不替代
- 页面内容、视觉和公开项目链接保持一致

## 已确认的方案

创建公开仓库 `hzyufu-del/hzyufu-del.github.io`，仓库保存当前作品集源码，并使用 GitHub Actions 自动构建和发布 GitHub Pages。

相比只提交编译产物，这种方式保留源码、测试和更新记录；相比维护单独的 `gh-pages` 分支，它减少了人工同步和分支管理。

## 仓库与分支

- GitHub 仓库为公开仓库，这是公开访问账号级 Pages 地址的必要边界。
- GitHub 默认分支使用 `main`。
- 当前本地仓库保留 `sites` 远程，并新增 `github` 远程，避免改变现有 Sites 发布目标。
- 首次发布将当前已验证的源码提交推送到 GitHub 的 `main` 分支。
- `.openai/hosting.json` 中只有 Sites 项目标识，不包含访问令牌或运行密钥，可以继续随源码保留。

## 构建与发布架构

新增一个 GitHub Actions 工作流，触发条件为：

- 推送到 `main`
- 手动触发 `workflow_dispatch`

工作流按以下顺序运行：

1. 检出源码。
2. 安装 Node.js 和 pnpm。
3. 使用锁文件安装依赖。
4. 运行测试和 ESLint。
5. 执行现有 `pnpm build`。
6. 在 `dist/client` 中创建 `.nojekyll`，确保 `_next` 静态资源不会被忽略。
7. 使用 GitHub 官方 `configure-pages` Action 初始化 Pages 环境。
8. 将 `dist/client` 作为 Pages 构建产物上传。
9. 通过 GitHub 官方 `deploy-pages` Action 发布到 `github-pages` 环境。

账号级 Pages 使用站点根路径，因此现有以 `/_next/`、`/images/` 和 `/favicon.svg` 开头的资源地址不需要增加 `basePath`。

## 数据流与更新方式

```text
本地源码
  -> 推送 GitHub main
  -> 测试、检查与构建
  -> dist/client 静态产物
  -> GitHub Pages
  -> https://hzyufu-del.github.io
```

以后更新作品集时，推送新的 `main` 提交即可自动重新发布。Sites 仍使用自己的远程和版本部署，不会被 GitHub Pages 工作流修改。

## 权限与安全

- 工作流只申请 `contents: read`、`pages: write` 和 `id-token: write`。
- 发布不需要创建个人访问令牌或仓库 Secret。
- `.env*` 继续由 `.gitignore` 排除。
- 仓库只包含已经公开在作品集中的个人信息和项目材料。
- 不在本次工作中增加统计脚本、第三方追踪或表单后端。

## 失败处理

- 依赖安装、测试、Lint 或构建任一步失败时，部署步骤不会执行。
- 新部署失败时，GitHub Pages 保留上一个已发布版本。
- GitHub Pages 发布失败不会影响现有 Sites 站点。
- 若 GitHub Pages 尚未完成首次配置，则通过 GitHub API 将构建来源设为 GitHub Actions，再重试同一工作流。

## 验收标准

- 仓库 `hzyufu-del/hzyufu-del.github.io` 为公开状态，默认分支为 `main`。
- GitHub Actions 的测试、Lint、构建和 Pages 部署全部成功。
- `https://hzyufu-del.github.io` 返回成功页面。
- 页面标题和主标题与现有作品集一致。
- 两张项目截图完整加载，宽度不为零。
- CSS、JavaScript、favicon 和项目图片请求成功。
- 浏览器控制台没有错误或警告。
- 原 Sites 地址仍保持公开且不受影响。

## 不在本次范围内

- 自定义域名和 ICP 备案
- 国内云服务器或对象存储迁移
- 页面重新设计或文案调整
- 访问统计、联系表单或后端接口
- 删除或替换现有 Sites 部署
