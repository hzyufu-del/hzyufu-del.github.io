# Testing Career Portfolio Refresh Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a truthful, recruiter-friendly 2027 software-testing portfolio with a focused home page, an evidence-backed audio-platform case study, and a private study guide.

**Architecture:** Keep the existing Next.js/vinext static site and move project facts into a dedicated data module. Small React components render the home-page evidence sections, while a separate static project route renders the technical case study. Automated tests enforce factual, confidentiality, navigation, and hosting boundaries.

**Tech Stack:** TypeScript, React 19, Next.js 16, vinext, Vitest, Testing Library, CSS

## Global Constraints

- Do not change the sibling `audio-test-management-platform` checkout.
- Use only facts reverified against audio-platform `master` at `6afb2ebab6c9556d9e623d5b6719f628416c00c2`.
- Publish `622 passed`, `94.01%` coverage, 90% gate, and migration head `c5d8a9e4f2b1`; remove `297` and `92.48%`.
- Describe the project as mock/demo/sample-only and never as a company internal or production system.
- Describe internship work as participation in a consumer-electronics audio testing project, not employment by the brand.
- Label SQL, HTTP/REST, requests, pytest, and interface-case design as learning where the user has not claimed work-level mastery.
- Preserve the current vinext build and GitHub Pages build contract.
- Add no runtime dependency.
- Do not push, create a PR, save a Sites version, or deploy.
- Do not download or redistribute creator videos.

---

### Task 1: Add durable repository rules and factual content contracts

**Files:**
- Create: `AGENTS.md`
- Create: `content/audio-project.ts`
- Modify: `content/portfolio.ts`
- Modify: `tests/portfolio-content.test.ts`

**Interfaces:**
- Produces: `audioProject`, a readonly object consumed by project components and tests.
- Produces: expanded `portfolio` sections for about, internship evidence, sanitized cases, skills matrix, roadmap, and contact.

- [ ] **Step 1: Write the failing content-boundary tests**

Add assertions to `tests/portfolio-content.test.ts` that require the current metrics and reject stale or unsafe copy:

```ts
import { audioProject } from "@/content/audio-project";

expect(audioProject.quality.tests).toBe("622");
expect(audioProject.quality.coverage).toBe("94.01%");
expect(audioProject.quality.migrationHead).toBe("c5d8a9e4f2b1");

const publicCopy = JSON.stringify({ portfolio, audioProject });
for (const forbidden of [
  "297",
  "92.48%",
  "生产级平台",
  "独立手写了全部代码",
  "AI 自动执行测试",
]) {
  expect(publicCopy).not.toContain(forbidden);
}
expect(publicCopy).not.toMatch(/\b1[3-9]\d{9}\b/);

expect(portfolio.skills.map((group) => group.level)).toEqual([
  "实习中使用",
  "个人项目实践",
  "正在学习",
]);
expect(portfolio.caseStudies).toHaveLength(3);
```

- [ ] **Step 2: Run the test and verify the red state**

Run:

```powershell
pnpm test -- tests/portfolio-content.test.ts
```

Expected: failure because `audio-project.ts`, current metrics, skills levels, and case studies do not exist.

- [ ] **Step 3: Add the durable `AGENTS.md` rules**

Record stable requirements:

```md
# Portfolio repository rules

- Reverify audio-test-management-platform facts from its current master, README, docs, tests, and CI before changing public project claims.
- Never reuse test counts, coverage, migration heads, or feature lists from old chats.
- Keep the project mock/demo/sample-only; never describe it as a company internal or production system.
- Never claim all code was handwritten without AI assistance.
- Never claim production authentication, Agent execution, Appium automation, or real enterprise data unless current repository evidence proves it.
- Do not publish local absolute paths, credentials, internal prompts, real internship logs, screenshots, identifiers, or defects.
```

- [ ] **Step 4: Implement focused content modules**

Create `content/audio-project.ts` with:

```ts
export const audioProject = {
  slug: "audio-test-management-platform",
  name: "Audio Test Management Platform",
  subtitle: "面向消费电子音频测试场景的测试管理与 AI 辅助测试平台",
  status: "核心 V1 已完成 · 持续维护",
  repository: "https://github.com/hzyufu-del/audio-test-management-platform",
  quality: {
    tests: "622",
    coverage: "94.01%",
    coverageGate: "90%",
    ci: "Python 3.12 CI passed",
    migrationHead: "c5d8a9e4f2b1",
  },
} as const;
```

Expand `portfolio.ts` with factual copy from the design spec. Use exactly three skills levels and three sanitized cases. Keep phone and internal details out.

- [ ] **Step 5: Run the focused test and verify green**

Run:

```powershell
pnpm test -- tests/portfolio-content.test.ts
```

Expected: all tests in the file pass.

### Task 2: Rebuild the home-page information hierarchy

**Files:**
- Modify: `app/page.tsx`
- Modify: `components/site-header.tsx`
- Modify: `components/hero-section.tsx`
- Modify: `components/internship-evidence.tsx`
- Modify: `components/featured-project.tsx`
- Modify: `components/skills-map.tsx`
- Modify: `components/contact-footer.tsx`
- Create: `components/about-section.tsx`
- Create: `components/case-studies.tsx`
- Create: `components/career-roadmap.tsx`
- Modify: `components/supporting-projects.tsx`
- Modify: `tests/page.test.tsx`

**Interfaces:**
- Consumes: `portfolio` and `audioProject`.
- Produces: accessible home-page anchors `about`, `experience`, `cases`, `projects`, `skills`, `roadmap`, and `contact`.

- [ ] **Step 1: Write failing page-hierarchy tests**

Update `tests/page.test.tsx`:

```tsx
expect(screen.getByRole("heading", {
  level: 1,
  name: "郭逢盛",
})).toBeInTheDocument();
expect(screen.getByText(/软件测试实习生/)).toBeInTheDocument();
expect(screen.getByText(/正在向接口自动化与测试开发方向发展/)).toBeInTheDocument();
expect(screen.getByRole("heading", { name: "我如何判断测试问题" })).toBeInTheDocument();
expect(screen.getByRole("heading", { name: "能力分层" })).toBeInTheDocument();
expect(screen.getByRole("heading", { name: "学习路线" })).toBeInTheDocument();
expect(screen.getByRole("link", { name: "查看项目详情" })).toHaveAttribute(
  "href",
  "/projects/audio-test-management-platform",
);
```

Also assert the public page does not contain the phone number or a Live Demo link.

- [ ] **Step 2: Run the test and verify the red state**

Run:

```powershell
pnpm test -- tests/page.test.tsx
```

Expected: failure on the new heading hierarchy and detail-page link.

- [ ] **Step 3: Implement the new home-page components**

Use semantic `section`, `article`, `ol`, and `dl` structures. Keep each component display-only and map from the content modules. Preserve the two existing supporting project cards but reduce their visual weight so the audited flagship project and real internship evidence remain primary.

The section order in `app/page.tsx` must be:

```tsx
<HeroSection />
<AboutSection />
<InternshipEvidence />
<CaseStudies />
<FeaturedProject />
<SupportingProjects />
<SkillsMap />
<CareerRoadmap />
```

- [ ] **Step 4: Update navigation and links**

Use the anchors `#experience`, `#cases`, `#projects`, `#skills`, and `#roadmap`. Preserve the keyboard-operable `<details>` mobile menu and close-on-navigation behavior.

- [ ] **Step 5: Run focused tests and verify green**

Run:

```powershell
pnpm test -- tests/page.test.tsx tests/portfolio-content.test.ts
```

Expected: both files pass.

### Task 3: Add the project case-study page

**Files:**
- Create: `app/projects/audio-test-management-platform/page.tsx`
- Create: `components/project-detail.tsx`
- Create: `tests/project-detail.test.tsx`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `audioProject`.
- Produces: static route `/projects/audio-test-management-platform`.

- [ ] **Step 1: Write the failing project-detail test**

Create `tests/project-detail.test.tsx`:

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectPage from "@/app/projects/audio-test-management-platform/page";

describe("audio platform project detail", () => {
  it("explains the verified workflows and boundaries", () => {
    render(<ProjectPage />);
    expect(screen.getByRole("heading", {
      level: 1,
      name: "Audio Test Management Platform",
    })).toBeInTheDocument();
    expect(screen.getByText(/JUnit XML/)).toBeInTheDocument();
    expect(screen.getByText(/Human Review/)).toBeInTheDocument();
    expect(screen.getByText("94.01%")).toBeInTheDocument();
    expect(screen.getByText(/不包含生产级认证/)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run the test and verify the red state**

Run:

```powershell
pnpm test -- tests/project-detail.test.tsx
```

Expected: module-not-found failure for the new route.

- [ ] **Step 3: Implement the route and case-study component**

Render:

- mock/demo/sample boundary callout
- four workflow rows
- six technical decisions
- quality metrics
- contribution statement that mentions AI-assisted implementation plus review and verification
- explicit limitations
- GitHub link and home link

Do not add a Live Demo URL.

- [ ] **Step 4: Run the focused test and verify green**

Run:

```powershell
pnpm test -- tests/project-detail.test.tsx
```

Expected: the test passes.

### Task 4: Apply the responsive visual system

**Files:**
- Modify: `app/globals.css`
- Modify: `tests/page.test.tsx`

**Interfaces:**
- Consumes: semantic class names from home and project components.
- Produces: one-column layouts below 760 px, readable desktop grids, visible focus states, and reduced-motion behavior.

- [ ] **Step 1: Add a failing structural mobile assertion**

Add to `tests/page.test.tsx`:

```tsx
const { container } = render(<Page />);
expect(container.querySelector(".case-grid")).toBeInTheDocument();
expect(container.querySelector(".skills-matrix")).toBeInTheDocument();
expect(container.querySelector(".career-path")).toBeInTheDocument();
```

- [ ] **Step 2: Run the focused test and verify red**

Run:

```powershell
pnpm test -- tests/page.test.tsx
```

Expected: failure because the new visual hooks are not present.

- [ ] **Step 3: Add the CSS and matching component class names**

Preserve the existing palette. Add CSS grid rules for `.case-grid`, `.skills-matrix`, `.career-path`, `.workflow-grid`, `.decision-grid`, and `.metric-strip`. At 760 px and below, switch all to one column. Add:

```css
.flow-step,
.metric-card,
.case-card {
  overflow-wrap: anywhere;
}

@media (max-width: 420px) {
  .hero-actions .button,
  .contact-links .button {
    width: 100%;
  }
}
```

- [ ] **Step 4: Run the focused test and verify green**

Run:

```powershell
pnpm test -- tests/page.test.tsx
```

Expected: the test passes.

### Task 5: Add the personal study guide

**Files:**
- Create: `docs/learning/testing-study-guide.md`
- Create: `tests/learning-guide.test.ts`

**Interfaces:**
- Produces: a non-public Markdown guide with verified Bilibili links and original exercises.

- [ ] **Step 1: Write the failing guide test**

Create `tests/learning-guide.test.ts`:

```ts
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

describe("personal testing study guide", () => {
  it("contains verified links without copied media", () => {
    const path = "docs/learning/testing-study-guide.md";
    expect(existsSync(path)).toBe(true);
    const guide = readFileSync(path, "utf8");
    expect(guide).toContain("https://space.bilibili.com/390023005");
    expect(guide).toContain("BV1H62qYPEvi");
    expect(guide).toContain("BV11Ca4zSE6u");
    expect(guide).toContain("第 2 周：接口测试");
    expect(guide).toContain("不下载或转载视频");
  });
});
```

- [ ] **Step 2: Run the test and verify red**

Run:

```powershell
pnpm test -- tests/learning-guide.test.ts
```

Expected: failure because the guide is missing.

- [ ] **Step 3: Write the guide**

Include:

- confirmed Bilibili profile and the unconfirmed Douyin caveat
- eight verified video links in viewing order
- a four-week plan: positioning, API testing, requests/pytest/SQL, project explanation/interview
- daily deliverables and weekly acceptance checks
- a copyright note stating that only links and original exercises are saved

- [ ] **Step 4: Run the focused test and verify green**

Run:

```powershell
pnpm test -- tests/learning-guide.test.ts
```

Expected: the test passes.

### Task 6: Verify the complete site and create the final local commit

**Files:**
- Modify only files already named in Tasks 1-5 if verification exposes a defect.

**Interfaces:**
- Produces: verified local source at a clean commit with no push or deployment.

- [ ] **Step 1: Run the complete automated checks**

Run:

```powershell
pnpm test
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Expected: every command exits 0.

- [ ] **Step 2: Run content safety scans**

Run:

```powershell
git grep -n -I -E "297|92\\.48|1[3-9][0-9]{9}|生产级平台|Live Demo|独立手写了全部代码" -- app components content tests public
git grep -n -I -E "[A-Za-z]:\\\\Users\\\\|/Users/|/home/" -- app components content tests public
```

Expected: no public source, tests, or public assets match. Historical design/plan documents may contain rejected examples and are not rendered by the site.

- [ ] **Step 3: Run browser QA**

Start `pnpm dev` and use Playwright CLI against:

- `/`
- `/projects/audio-test-management-platform`

Check 1440×1000, 768×1024, 390×844, and 320×568. At each width verify:

- no horizontal overflow
- navigation works
- mobile menu closes after selection
- project detail link works
- images load
- no console errors
- Chinese text renders correctly
- focus is visible

- [ ] **Step 4: Recheck repository boundaries**

Run:

```powershell
git status --short
git -C <audio-repository-checkout> status --short
```

Expected: the audio repository is clean; the portfolio repository contains only planned source, test, docs, and approved image changes.

- [ ] **Step 5: Create the final local commit**

Run:

```powershell
git add AGENTS.md app components content docs tests public/images
git commit -m "feat: refresh testing platform portfolio project"
```

Do not push, create a PR, save a Sites version, or deploy.
