# Personal Job Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a responsive, evidence-led personal job portfolio for 郭逢盛 and save a verified source version through Sites.

**Architecture:** Implement a static Next.js App Router page composed from a typed local content module. The page has no backend, database, runtime API calls, analytics, or contact form; project assets are packaged locally and all facts render at build time.

**Tech Stack:** Node.js 24, pnpm 11, Next.js, React, TypeScript, CSS, Vitest, Testing Library, Sites source hosting.

## Global Constraints

- Target roles: 测试开发、软件测试、自动化测试。
- Identity: 郭逢盛，2027 届计算机科学与技术本科生，地点不限。
- Public contacts: `hzyufu@gmail.com` and `https://github.com/hzyufu-del` only; never publish the phone number from the resume.
- Flagship project claims must match `hzyufu-del/audio-test-management-platform` and remain explicitly mock/demo/sample scoped.
- Do not present API testing as a current flagship-project module or present planned features as complete.
- Do not display `Web-UI-AutoTest` in V1; the supporting-project list contains exactly the two approved repositories.
- Use only repository-owned public mock/demo screenshots; never use internship screenshots, logs, defects, credentials, or internal data.
- Use the approved palette: `#17324D`, `#397B74`, `#E16A3D`, `#F5F2EA`.
- No backend, login, database, contact form, analytics, live GitHub API, AI chat, blog, admin area, or custom domain in V1.
- Every external link opens in a new tab with `rel="noreferrer noopener"`; email uses `mailto:`.
- Public Sites access or an open-world deployment requires explicit user approval after a saved version exists.
- Use the bundled Node and pnpm paths returned by the workspace dependency loader; commit the generated lockfile.

---

## Planned File Structure

- `.gitignore`: exclude dependency, build, QA, visual-companion, and scratch artifacts.
- `package.json`: scripts and locked runtime/test dependencies.
- `pnpm-lock.yaml`: exact resolved dependency graph.
- `tsconfig.json`, `next-env.d.ts`, `next.config.ts`: Next.js TypeScript configuration.
- `eslint.config.mjs`: flat ESLint configuration for Next.js and TypeScript.
- `vitest.config.ts`, `vitest.setup.ts`: jsdom test harness.
- `app/layout.tsx`: metadata, language, viewport, and global stylesheet.
- `app/page.tsx`: page composition only.
- `app/globals.css`: approved visual system, responsive rules, focus styles, reduced motion, and image fallback styling.
- `components/site-header.tsx`: desktop anchors and CSS-only mobile navigation.
- `components/hero-section.tsx`: identity, target role, actions, and proof cards.
- `components/featured-project.tsx`: flagship project evidence and public mock screenshot.
- `components/internship-evidence.tsx`: internship scope and testing judgment path.
- `components/supporting-projects.tsx`: two supporting project cards.
- `components/skills-map.tsx`: grouped skills.
- `components/contact-footer.tsx`: public email and GitHub only.
- `content/portfolio.ts`: typed, centralized, verified content and links.
- `public/images/audio-dashboard.png`: public mock/demo dashboard screenshot from the flagship repository.
- `public/images/junit-import.png`: public mock/demo JUnit import screenshot from the flagship repository.
- `tests/portfolio-content.test.ts`: factual and privacy boundaries.
- `tests/page.test.tsx`: semantic structure, links, images, and visible portfolio content.
- `README.md`: local run, verification, content provenance, and privacy boundary.
- `.openai/hosting.json`: exact opaque Sites project ID persisted after site creation.

---

### Task 1: Create the testable Next.js baseline and verified content model

**Files:**
- Create: `.gitignore`
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `next-env.d.ts`
- Create: `next.config.ts`
- Create: `eslint.config.mjs`
- Create: `vitest.config.ts`
- Create: `vitest.setup.ts`
- Create: `tests/portfolio-content.test.ts`
- Create: `content/portfolio.ts`

**Interfaces:**
- Consumes: approved design spec and verified resume/GitHub facts.
- Produces: `portfolio: PortfolioContent`, the only content source consumed by page components.

- [ ] **Step 1: Add repository hygiene and package scripts**

Create `.gitignore` exactly as follows:

```gitignore
node_modules/
.next/
coverage/
*.log
.superpowers/
work/
outputs/
.env*
!.env.example
```

Create `package.json` with scripts before installing packages:

```json
{
  "name": "guo-fengsheng-portfolio",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint . --max-warnings=0",
    "test": "vitest run",
    "test:watch": "vitest"
  }
}
```

Install exact resolved versions and write them to `package.json` plus `pnpm-lock.yaml`:

```powershell
$pnpm = (Get-Command pnpm).Source
& $pnpm add --save-exact next@latest react@latest react-dom@latest
& $pnpm add -D --save-exact typescript@latest @types/node@latest @types/react@latest @types/react-dom@latest eslint@latest eslint-config-next@latest vitest@latest jsdom@latest @vitejs/plugin-react@latest @testing-library/react@latest @testing-library/jest-dom@latest
```

Expected: both commands exit 0 and `pnpm-lock.yaml` exists.

- [ ] **Step 2: Add TypeScript and Vitest configuration**

Create `tsconfig.json`:

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": false,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

Create `next-env.d.ts`:

```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />
```

Create `next.config.ts`:

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
};

export default nextConfig;
```

Create `eslint.config.mjs`:

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypeScript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypeScript,
  { rules: { "@next/next/no-img-element": "off" } },
  globalIgnores([".next/**", "coverage/**", "next-env.d.ts"]),
]);
```

Create `vitest.config.ts`:

```ts
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": fileURLToPath(new URL("./", import.meta.url)) } },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
  },
});
```

Create `vitest.setup.ts`:

```ts
import "@testing-library/jest-dom/vitest";
```

- [ ] **Step 3: Write the failing content-boundary test**

Create `tests/portfolio-content.test.ts`:

```ts
import { describe, expect, it } from "vitest";
import { portfolio } from "@/content/portfolio";

describe("portfolio content boundaries", () => {
  it("contains the approved identity and evidence", () => {
    expect(portfolio.person.name).toBe("郭逢盛");
    expect(portfolio.person.graduation).toContain("2027 届");
    expect(portfolio.proofs.map((proof) => proof.value)).toEqual([
      "200+",
      "297",
      "92.48%",
    ]);
  });

  it("publishes only the approved contact channels", () => {
    const serialized = JSON.stringify(portfolio);
    expect(portfolio.contact.email).toBe("hzyufu@gmail.com");
    expect(portfolio.contact.github).toBe("https://github.com/hzyufu-del");
    expect(serialized).not.toMatch(/\b1[3-9]\d{9}\b/);
  });

  it("keeps flagship claims mock scoped and excludes API as a flagship feature", () => {
    const serialized = JSON.stringify(portfolio);
    expect(portfolio.featuredProject.scope).toContain("mock/demo/sample");
    expect(portfolio.featuredProject.features.join(" ")).not.toContain("接口测试");
    expect(portfolio.supportingProjects).toHaveLength(2);
    expect(serialized).not.toContain("Web-UI-AutoTest");
  });
});
```

- [ ] **Step 4: Run the content test and verify red**

Run:

```powershell
& $pnpm test -- tests/portfolio-content.test.ts
```

Expected: FAIL because `@/content/portfolio` does not exist.

- [ ] **Step 5: Implement the typed content module**

Create `content/portfolio.ts` with these exported types and values:

```ts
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
  supportingProjects: readonly SupportingProject[];
  skills: readonly { group: string; items: readonly string[] }[];
  contact: { email: string; github: string };
};

export const portfolio: PortfolioContent = {
  person: {
    name: "郭逢盛",
    englishName: "GUO FENGSHENG",
    graduation: "2027 届本科生",
    major: "计算机科学与技术",
    location: "地点不限",
    roles: ["测试开发", "软件测试", "自动化测试"],
  },
  hero: {
    eyebrow: "2027 届 · 计算机科学与技术 · 地点不限",
    title: "把测试过程，变成可追踪的质量证据。",
    summary:
      "具备消费电子音频产品测试执行经验，并通过个人项目实践测试闭环、自动化结果导入与质量工程化。",
  },
  proofs: [
    { value: "200+", label: "实习 checklist 用例", detail: "覆盖耳机、充电盒与 App 联动场景" },
    { value: "297", label: "项目自动化测试", detail: "GitHub Actions 当前通过" },
    { value: "92.48%", label: "项目测试覆盖率", detail: "覆盖率门槛为 90%" },
  ],
  featuredProject: {
    name: "audio-test-management-platform",
    title: "消费电子音频产品测试管理与自动化辅助平台",
    url: "https://github.com/hzyufu-del/audio-test-management-platform",
    scope: "个人求职展示项目，仅使用 mock/demo/sample 数据",
    summary:
      "围绕 Project、Version、TestCase、TestExecution、Defect 与 TestRun 抽象测试流程，并用 Dashboard 呈现执行与缺陷指标。",
    features: [
      "测试执行与缺陷快照保留历史事实",
      "JUnit XML 安全解析、严格匹配、幂等导入与事务回滚",
      "可选 AI 用例质量审查，默认离线 mock、严格校验且结果不落库",
      "Ruff、pytest、覆盖率门槛、迁移检查与 GitHub Actions",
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
      "参与耳机、充电盒及配套 App 的版本功能测试，使用 CODING DevOps 记录结果并跟踪缺陷状态。",
    evidence: [
      "覆盖蓝牙连接、通话、多点连接、EQ、空间音频、OTA、低电提醒、盒子 UI 与充电显示等场景",
      "使用 Log、Downloader / Log&Debug 类工具辅助检索连接、充电、关机和断连线索",
      "通过复测和跨设备对比排除测试环境问题，避免误提缺陷",
    ],
    judgmentPath: ["核对用例与前置条件", "复现与记录", "日志检索", "跨设备对比", "判断归属", "回归验证"],
  },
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
    { group: "测试基础", items: ["功能测试", "缺陷跟踪与回归", "日志辅助判断", "跨设备验证"] },
    { group: "自动化与工程化", items: ["pytest", "Playwright", "requests", "Ruff", "GitHub Actions"] },
    { group: "开发与数据", items: ["Python", "Flask", "SQLAlchemy", "Flask-Migrate", "SQLite / MySQL"] },
  ],
  contact: {
    email: "hzyufu@gmail.com",
    github: "https://github.com/hzyufu-del",
  },
};
```

- [ ] **Step 6: Run the content test and commit**

Run:

```powershell
& $pnpm test -- tests/portfolio-content.test.ts
```

Expected: 3 tests PASS.

Commit:

```powershell
git add .gitignore package.json pnpm-lock.yaml tsconfig.json next-env.d.ts next.config.ts eslint.config.mjs vitest.config.ts vitest.setup.ts tests/portfolio-content.test.ts content/portfolio.ts
git commit -m "feat: add verified portfolio content model"
```

---

### Task 2: Build the semantic page structure with test-first component coverage

**Files:**
- Create: `tests/page.test.tsx`
- Create: `app/layout.tsx`
- Create: `app/page.tsx`
- Create: `components/site-header.tsx`
- Create: `components/hero-section.tsx`
- Create: `components/featured-project.tsx`
- Create: `components/internship-evidence.tsx`
- Create: `components/supporting-projects.tsx`
- Create: `components/skills-map.tsx`
- Create: `components/contact-footer.tsx`

**Interfaces:**
- Consumes: `portfolio: PortfolioContent` from `content/portfolio.ts`.
- Produces: a single semantic page with `#projects`, `#experience`, `#skills`, and `#contact` anchors.

- [ ] **Step 1: Write the failing semantic page test**

Create `tests/page.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "@/app/page";

describe("portfolio page", () => {
  it("renders the approved information hierarchy", () => {
    render(<Page />);
    expect(screen.getByRole("heading", { level: 1, name: "把测试过程，变成可追踪的质量证据。" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "消费电子音频产品测试管理与自动化辅助平台" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "实习经历" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "能力图谱" })).toBeInTheDocument();
  });

  it("exposes approved links without publishing the phone number", () => {
    const { container } = render(<Page />);
    expect(screen.getByRole("link", { name: "发送邮件" })).toHaveAttribute("href", "mailto:hzyufu@gmail.com");
    const githubLinks = screen.getAllByRole("link", { name: /GitHub/ });
    expect(githubLinks[0]).toHaveAttribute("target", "_blank");
    expect(githubLinks[0]).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(container.textContent).not.toMatch(/\b1[3-9]\d{9}\b/);
  });

  it("renders a descriptive project image", () => {
    render(<Page />);
    expect(screen.getByRole("img", { name: /mock 数据生成/ })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the page test and verify red**

Run:

```powershell
& $pnpm test -- tests/page.test.tsx
```

Expected: FAIL because `app/page.tsx` does not exist.

- [ ] **Step 3: Implement layout and composition**

Create `app/layout.tsx`:

```tsx
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "郭逢盛｜测试开发与软件测试作品集",
  description: "郭逢盛的测试开发、软件测试与自动化测试求职作品集。",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
```

Create `app/page.tsx`:

```tsx
import { ContactFooter } from "@/components/contact-footer";
import { FeaturedProject } from "@/components/featured-project";
import { HeroSection } from "@/components/hero-section";
import { InternshipEvidence } from "@/components/internship-evidence";
import { SiteHeader } from "@/components/site-header";
import { SkillsMap } from "@/components/skills-map";
import { SupportingProjects } from "@/components/supporting-projects";

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#main">跳到主要内容</a>
      <SiteHeader />
      <main id="main">
        <HeroSection />
        <FeaturedProject />
        <InternshipEvidence />
        <SupportingProjects />
        <SkillsMap />
      </main>
      <ContactFooter />
    </>
  );
}
```

- [ ] **Step 4: Implement the seven content components**

Create `components/site-header.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

const links = [
  { href: "#projects", label: "项目" },
  { href: "#experience", label: "实习" },
  { href: "#skills", label: "能力" },
  { href: "#contact", label: "联系" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#main" aria-label="返回页面顶部">
          {portfolio.person.name} / {portfolio.person.englishName}
        </a>
        <nav className="desktop-nav" aria-label="主要导航">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
      </div>
    </header>
  );
}
```

Create `components/hero-section.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

export function HeroSection() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div>
          <p className="eyebrow">{portfolio.hero.eyebrow}</p>
          <h1 id="hero-title">{portfolio.hero.title}</h1>
          <p className="hero-summary">{portfolio.hero.summary}</p>
          <ul className="role-list" aria-label="目标岗位">
            {portfolio.person.roles.map((role) => <li key={role}>{role}</li>)}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">查看旗舰项目</a>
            <a className="button" href="#contact">联系我</a>
          </div>
        </div>
        <div className="proof-grid" aria-label="快速证据">
          {portfolio.proofs.map((proof) => (
            <article className="proof-card" key={proof.label}>
              <strong className="proof-value">{proof.value}</strong>
              <span>{proof.label}</span>
              <p>{proof.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
```

Create `components/featured-project.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

export function FeaturedProject() {
  const project = portfolio.featuredProject;
  return (
    <section id="projects" className="featured-project" aria-labelledby="featured-title">
      <div className="section-shell">
        <div>
          <p className="section-kicker">01 / 旗舰项目</p>
          <h2 id="featured-title">{project.title}</h2>
          <p className="scope">{project.scope}</p>
          <p>{project.summary}</p>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <ul className="stack-list" aria-label="旗舰项目技术栈">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a href={project.url} target="_blank" rel="noreferrer noopener">在 GitHub 查看旗舰项目</a>
        </div>
        <figure className="project-visual">
          <img src={project.image.src} alt={project.image.alt} />
          <figcaption>使用公开 mock 数据生成的 Dashboard。</figcaption>
        </figure>
      </div>
    </section>
  );
}
```

Create `components/internship-evidence.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

export function InternshipEvidence() {
  const internship = portfolio.internship;
  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-title">
      <p className="section-kicker">02 / 真实测试经历</p>
      <h2 id="experience-title">实习经历</h2>
      <div className="evidence-grid">
        <article>
          <h3>{internship.role}｜{internship.project}</h3>
          <p>{internship.period}</p>
          <p>{internship.summary}</p>
          <ul>{internship.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <aside className="judgment-path" aria-label="测试判断路径">
          <h3>测试判断路径</h3>
          <ol>{internship.judgmentPath.map((step) => <li key={step}>{step}</li>)}</ol>
        </aside>
      </div>
    </section>
  );
}
```

Create `components/supporting-projects.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

export function SupportingProjects() {
  return (
    <section className="section-shell" aria-labelledby="supporting-title">
      <p className="section-kicker">03 / 其他实践</p>
      <h2 id="supporting-title">其他实践</h2>
      <div className="supporting-grid">
        {portfolio.supportingProjects.map((project) => (
          <article className="project-card" key={project.url}>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <ul className="stack-list" aria-label={`${project.name} 技术栈`}>
              {project.stack.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <a href={project.url} target="_blank" rel="noreferrer noopener">在 GitHub 查看项目</a>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Create `components/skills-map.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

export function SkillsMap() {
  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-title">
      <p className="section-kicker">04 / 能力图谱</p>
      <h2 id="skills-title">能力图谱</h2>
      <div className="skills-grid">
        {portfolio.skills.map((skill) => (
          <article className="skill-card" key={skill.group}>
            <h3>{skill.group}</h3>
            <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
```

Create `components/contact-footer.tsx`:

```tsx
import { portfolio } from "@/content/portfolio";

export function ContactFooter() {
  return (
    <footer id="contact" className="contact-footer">
      <div className="contact-inner">
        <p className="section-kicker">05 / 联系</p>
        <h2>期待参与真实质量问题的解决。</h2>
        <p>{portfolio.person.graduation} · {portfolio.person.location}</p>
        <div className="contact-links">
          <a className="button button-primary" href={`mailto:${portfolio.contact.email}`}>发送邮件</a>
          <a className="button" href={portfolio.contact.github} target="_blank" rel="noreferrer noopener">访问 GitHub</a>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 5: Add a minimal stylesheet so tests can import the page**

Create `app/globals.css` with the baseline tokens and no layout polish yet:

```css
:root {
  --navy: #17324d;
  --teal: #397b74;
  --orange: #e16a3d;
  --paper: #f5f2ea;
  --ink: #17324d;
  --muted: #52616c;
  --white: #ffffff;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif; }
a { color: inherit; }
.skip-link { position: absolute; left: -9999px; }
.skip-link:focus { left: 1rem; top: 1rem; z-index: 100; background: var(--white); padding: .75rem 1rem; }
```

- [ ] **Step 6: Run tests and commit**

Run:

```powershell
& $pnpm test
```

Expected: both test files PASS with 6 tests total.

Commit:

```powershell
git add app components tests/page.test.tsx
git commit -m "feat: add semantic portfolio page"
```

---

### Task 3: Apply the approved visual system and responsive behavior

**Files:**
- Modify: `app/globals.css`
- Modify: `components/site-header.tsx`
- Modify: `components/hero-section.tsx`
- Modify: `components/featured-project.tsx`

**Interfaces:**
- Consumes: semantic class names from Task 2.
- Produces: approved desktop and mobile layouts with visible focus and reduced-motion support.

- [ ] **Step 1: Add a failing structural assertion for mobile navigation**

Append to `tests/page.test.tsx`:

```tsx
it("provides a keyboard-operable mobile navigation disclosure", () => {
  const { container } = render(<Page />);
  expect(container.querySelector("details.mobile-menu summary")).toHaveTextContent("菜单");
});
```

Run:

```powershell
& $pnpm test -- tests/page.test.tsx
```

Expected: FAIL until `details.mobile-menu` exists.

- [ ] **Step 2: Implement the CSS-only mobile menu**

`components/site-header.tsx` must include:

```tsx
<details className="mobile-menu">
  <summary>菜单</summary>
  <nav aria-label="移动端导航">
    <a href="#projects">项目</a>
    <a href="#experience">实习</a>
    <a href="#skills">能力</a>
    <a href="#contact">联系</a>
  </nav>
</details>
```

- [ ] **Step 3: Replace the baseline CSS with the approved complete visual system**

Expand `app/globals.css` to include:

```css
:root {
  --navy: #17324d;
  --teal: #397b74;
  --orange: #e16a3d;
  --paper: #f5f2ea;
  --ink: #17324d;
  --muted: #52616c;
  --white: #ffffff;
  --line: #d8d3c8;
  --shell: min(1120px, calc(100% - 2.5rem));
  --shadow: 0 18px 55px rgb(23 50 77 / 12%);
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; background: var(--paper); color: var(--ink); font-family: "Segoe UI", "Microsoft YaHei", system-ui, sans-serif; line-height: 1.65; }
img { display: block; max-width: 100%; height: auto; }
a { color: inherit; text-underline-offset: .2em; }
button, summary, a { outline-offset: .25rem; }
:focus-visible { outline: 3px solid var(--orange); }
.skip-link { position: fixed; left: -9999px; top: 1rem; z-index: 200; }
.skip-link:focus { left: 1rem; background: var(--white); padding: .75rem 1rem; }
.site-header { position: sticky; top: 0; z-index: 50; border-bottom: 1px solid rgb(23 50 77 / 14%); background: rgb(245 242 234 / 92%); backdrop-filter: blur(12px); }
.header-inner, .section-shell, .hero-inner { width: var(--shell); margin-inline: auto; }
.header-inner { min-height: 4.5rem; display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.brand { font-weight: 850; letter-spacing: .04em; text-decoration: none; }
.desktop-nav { display: flex; gap: 1.5rem; font-size: .92rem; }
.desktop-nav a { text-decoration: none; }
.mobile-menu { display: none; }
.hero { padding: clamp(4rem, 9vw, 8rem) 0 3rem; }
.hero-inner { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(17rem, .65fr); gap: clamp(2rem, 6vw, 5rem); align-items: end; }
.eyebrow, .section-kicker { color: var(--teal); font-size: .78rem; font-weight: 800; letter-spacing: .1em; text-transform: uppercase; }
.hero h1 { max-width: 14ch; margin: .6rem 0 1.25rem; font-size: clamp(2.65rem, 7vw, 5.5rem); line-height: 1.03; letter-spacing: -.05em; }
.hero-summary { max-width: 42rem; color: var(--muted); font-size: clamp(1rem, 2vw, 1.18rem); }
.role-list, .stack-list { display: flex; flex-wrap: wrap; gap: .55rem; padding: 0; list-style: none; }
.role-list li, .stack-list li { border: 1px solid var(--line); padding: .35rem .65rem; font-size: .82rem; }
.hero-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.5rem; }
.button { display: inline-flex; min-height: 2.85rem; align-items: center; justify-content: center; padding: .65rem 1rem; border: 1px solid var(--navy); border-radius: .2rem; font-weight: 750; text-decoration: none; }
.button-primary { background: var(--navy); color: var(--white); }
.proof-grid { display: grid; gap: .75rem; }
.proof-card { background: var(--white); border-top: .28rem solid var(--teal); padding: 1rem; box-shadow: var(--shadow); }
.proof-card:first-child { border-top-color: var(--orange); }
.proof-value { display: block; font-size: clamp(1.75rem, 4vw, 2.6rem); font-weight: 900; line-height: 1; }
.section-shell { padding-block: clamp(3.5rem, 8vw, 7rem); }
.section-shell h2 { margin: .35rem 0 1.5rem; font-size: clamp(2rem, 4.5vw, 3.6rem); line-height: 1.1; letter-spacing: -.035em; }
.featured-project { width: 100%; background: var(--navy); color: var(--white); }
.featured-project .section-shell { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 5rem); align-items: center; }
.featured-project .section-kicker, .featured-project .scope { color: #9fc5bf; }
.featured-project p, .featured-project li { color: #d7e1e8; }
.project-visual { padding: .75rem; background: #e8efed; box-shadow: var(--shadow); }
.evidence-grid { display: grid; grid-template-columns: .85fr 1.15fr; gap: clamp(2rem, 5vw, 4rem); }
.judgment-path { border-left: .2rem solid var(--orange); padding-left: 1.5rem; }
.supporting-grid, .skills-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1rem; }
.skills-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.project-card, .skill-card { border: 1px solid var(--line); background: rgb(255 255 255 / 58%); padding: 1.35rem; }
.contact-footer { background: #e8dfd1; }
.contact-inner { width: var(--shell); margin-inline: auto; padding-block: clamp(3rem, 7vw, 5rem); }
.contact-links { display: flex; flex-wrap: wrap; gap: .75rem; }

@media (max-width: 760px) {
  :root { --shell: min(100% - 1.5rem, 42rem); }
  .desktop-nav { display: none; }
  .mobile-menu { display: block; }
  .mobile-menu summary { cursor: pointer; font-weight: 750; }
  .mobile-menu nav { position: absolute; right: .75rem; top: 3.8rem; display: grid; min-width: 10rem; background: var(--white); border: 1px solid var(--line); box-shadow: var(--shadow); }
  .mobile-menu nav a { padding: .7rem 1rem; text-decoration: none; }
  .hero-inner, .featured-project .section-shell, .evidence-grid { grid-template-columns: 1fr; }
  .supporting-grid, .skills-grid { grid-template-columns: 1fr; }
  .hero { padding-top: 3.5rem; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  *, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }
}
```

- [ ] **Step 4: Run tests and build, then commit**

Run:

```powershell
& $pnpm test
& $pnpm lint
& $pnpm build
```

Expected: all tests PASS; lint exits 0; Next.js production build exits 0.

Commit:

```powershell
git add app/globals.css components/site-header.tsx components/hero-section.tsx components/featured-project.tsx tests/page.test.tsx
git commit -m "feat: apply responsive portfolio visual system"
```

---

### Task 4: Add public project assets, metadata, and provenance documentation

**Files:**
- Create: `public/images/audio-dashboard.png`
- Create: `public/images/junit-import.png`
- Modify: `components/featured-project.tsx`
- Modify: `app/layout.tsx`
- Create: `README.md`

**Interfaces:**
- Consumes: public repository files `docs/images/dashboard.png` and `docs/images/junit-import.png` from `hzyufu-del/audio-test-management-platform`.
- Produces: local stable image assets and documented provenance; no runtime dependency on GitHub image delivery.

- [ ] **Step 1: Fetch the two public mock/demo screenshots**

Use the GitHub connector to fetch both files with `encoding: "base64"`, decode them locally, and write them exactly to:

```text
public/images/audio-dashboard.png
public/images/junit-import.png
```

Verify PNG signatures and non-zero sizes:

```powershell
Get-Item public/images/audio-dashboard.png,public/images/junit-import.png | Select-Object Name,Length
```

Expected: both files exist and each length is greater than 10,000 bytes.

- [ ] **Step 2: Add a screenshot gallery with text fallback**

Update `FeaturedProject` to render a `<figure>` for the dashboard and a second `<figure>` for JUnit import. Each figure must include a descriptive `<figcaption>`. Keep the project title, feature list, and GitHub link outside the figures so an image load failure cannot remove the evidence.

Required markup pattern:

```tsx
<figure className="project-visual">
  <img src="/images/junit-import.png" alt="使用 sample JUnit XML 导入自动化结果的页面截图" />
  <figcaption>使用公开 sample 文件演示 JUnit XML 导入。</figcaption>
</figure>
```

- [ ] **Step 3: Add share metadata without external image dependencies**

Extend `metadata` in `app/layout.tsx`:

```ts
export const metadata: Metadata = {
  title: "郭逢盛｜测试开发与软件测试作品集",
  description: "郭逢盛的测试开发、软件测试与自动化测试求职作品集。",
  openGraph: {
    title: "郭逢盛｜测试开发与软件测试作品集",
    description: "2027 届计算机科学与技术本科生，关注测试开发、软件测试与自动化测试。",
    type: "website",
    locale: "zh_CN",
  },
};
```

- [ ] **Step 4: Document run commands and content boundaries**

Create `README.md` with these sections and exact commands:

````markdown
# 郭逢盛个人求职网站

面向测试开发、软件测试和自动化测试岗位的静态作品集。

## 本地运行

```powershell
pnpm install --frozen-lockfile
pnpm dev
```

## 验证

```powershell
pnpm test
pnpm lint
pnpm build
```

## 内容边界

- 旗舰项目仅使用 mock/demo/sample 数据和公开仓库截图。
- 不包含实习内部截图、日志、用例、缺陷、账号或凭据。
- 公开联系方式只有邮箱和 GitHub，不展示手机号。
- 页面内容在构建时写入，不在浏览器中调用 GitHub API。
````

- [ ] **Step 5: Run asset-aware tests and commit**

Extend `tests/page.test.tsx` to assert both image alt texts, then run:

```powershell
& $pnpm test
& $pnpm lint
& $pnpm build
```

Expected: tests, lint, and production build all exit 0.

Commit:

```powershell
git add public/images components/featured-project.tsx app/layout.tsx tests/page.test.tsx README.md
git commit -m "feat: add public project evidence assets"
```

---

### Task 5: Perform browser, accessibility, and responsive verification

**Files:**
- Modify only files that fail a concrete verification check.

**Interfaces:**
- Consumes: production-ready local page from Tasks 1-4.
- Produces: verified desktop/mobile rendering and a clean source tree.

- [ ] **Step 1: Run the development server**

Run in a persistent terminal session:

```powershell
& $pnpm dev
```

Expected: Next.js reports a local URL, normally `http://localhost:3000`.

- [ ] **Step 2: Inspect desktop and mobile layouts in a real browser**

Use the Playwright workflow to capture and inspect:

- desktop viewport `1440x1000` at `/`;
- mobile viewport `390x844` at `/`;
- the mobile `<details>` menu opened;
- focus traversal from the skip link through header, project links, email, and GitHub.

Verify there is no horizontal overflow, clipped text, overlapping cards, missing images, invisible focus, or unreadable contrast.

- [ ] **Step 3: Verify links and privacy in the rendered page**

Confirm:

```text
mailto:hzyufu@gmail.com
https://github.com/hzyufu-del
https://github.com/hzyufu-del/audio-test-management-platform
https://github.com/hzyufu-del/software-testing-platform
https://github.com/hzyufu-del/AI-Powered-Testing-Framework
```

Confirm the rendered page does not match a mainland mobile-number pattern and does not contain internal screenshots, real logs, credentials, or non-public defect details.

- [ ] **Step 4: Fix only observed defects, then rerun all verification**

For every observed defect, add or tighten a regression assertion when practical, make the smallest code/CSS change, and rerun:

```powershell
& $pnpm test
& $pnpm lint
& $pnpm build
git diff --check
```

Expected: all commands exit 0 with no whitespace errors.

- [ ] **Step 5: Commit verified polish if changes were required**

```powershell
git add app components tests public README.md
git commit -m "fix: polish verified portfolio layout"
```

If no files changed, do not create an empty commit.

---

### Task 6: Bind, push, and save the exact source state through Sites

**Files:**
- Create: `.openai/hosting.json`
- Modify: `.git/config` only through `git remote` commands; never store credentials.

**Interfaces:**
- Consumes: verified clean Git HEAD and Sites connector responses.
- Produces: persisted opaque `project_id`, pushed source commit, and saved Sites `version_id`.

- [ ] **Step 1: Confirm no existing site binding**

Run:

```powershell
if (Test-Path .openai/hosting.json) { Get-Content -Raw .openai/hosting.json } else { 'NO_BINDING' }
```

Expected for this new project: `NO_BINDING`. If a `project_id` exists, reuse it and do not call `create_site`.

- [ ] **Step 2: Check owned Sites projects, then create exactly one new site**

Use `sites_list_sites` because no local project ID exists. Do not reuse a listed project merely because its title or slug is similar. Create one site with:

```text
title: 郭逢盛｜测试开发作品集
slug: guofengsheng-testing
description: 郭逢盛的测试开发、软件测试与自动化测试求职作品集
```

Immediately call `apply_patch` to create `.openai/hosting.json` with exactly one property, `project_id`, whose JSON string value is the copied connector `id`. Re-read the file and compare its `project_id` byte-for-byte with the connector result before committing. Never invent, transform, or copy an ID from a different site.

- [ ] **Step 3: Commit the exact binding file and re-run the full gate**

Run:

```powershell
git add .openai/hosting.json
git commit -m "chore: bind portfolio to Sites"
& $pnpm test
& $pnpm lint
& $pnpm build
git diff --check
git status --short
git rev-parse HEAD
```

Expected: tests/lint/build pass, diff check is clean, status has no tracked modifications, and a full 40-character commit SHA is printed.

- [ ] **Step 4: Push the exact commit with per-command authentication**

Use the short-lived source repository credential returned by `create_site`, or request a fresh one with `sites_create_source_repository` if expired. Add the credential-free `remote_url` as remote `sites` and push the connector-specified branch using a per-command HTTP authorization header or supported credential helper. Never place the token in `.git/config`, command output, source files, or environment files.

After push, verify the remote branch points at the same SHA as local HEAD.

- [ ] **Step 5: Save the verified source version**

Call `sites_save_site_version` with:

```text
project_id: exact value from .openai/hosting.json
commit_sha: exact verified current HEAD
archive: omitted
```

Retain the returned opaque `version_id` and user-facing version number. Saving does not deploy.

- [ ] **Step 6: Apply the deployment approval gate**

Call `sites_get_site` and inspect access configuration.

- If access is verified owner-only and `sites_deploy_private_site_version` is available, deploy the saved version privately and poll non-terminal status to completion.
- If the site is public, shared, or cannot be verified owner-only, stop after the saved version and ask for explicit approval before `sites_deploy_site_version`.
- Do not call `sites_update_site_access` unless the user explicitly asks to make the site public or otherwise change access.

- [ ] **Step 7: Report exact final state**

Report the saved version number, commit SHA, access mode, deployment status, and URL if a deployment succeeded. If public approval is still needed, state that clearly without implying the site is publicly live.
