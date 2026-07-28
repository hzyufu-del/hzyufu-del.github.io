# GitHub Pages Portfolio Mirror Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish the existing portfolio at `https://hzyufu-del.github.io` from a new public GitHub repository without changing or replacing the current Sites deployment.

**Architecture:** Add one GitHub Actions workflow that validates the source, builds the existing vinext application, and deploys only `dist/client` through GitHub Pages. Create `hzyufu-del/hzyufu-del.github.io` as an empty public repository, enable workflow-based Pages before the deployment workflow reaches `main`, then push the verified source and validate both public URLs in a real browser.

**Tech Stack:** Next.js 16, vinext, pnpm, Vitest, ESLint, GitHub Actions, GitHub Pages, GitHub CLI, Playwright CLI

## Global Constraints

- The GitHub repository must be exactly `hzyufu-del/hzyufu-del.github.io` and public.
- The public Pages URL must be exactly `https://hzyufu-del.github.io`.
- The GitHub default branch must be `main`.
- Keep the existing `sites` Git remote and Sites production deployment unchanged.
- Add the GitHub repository as a separate remote named `github`.
- Deploy only `dist/client`; do not publish `dist/server` or runtime secrets.
- Do not add analytics, forms, a custom domain, ICP configuration, or content/design changes.
- Use the built-in GitHub Actions token only; do not create a personal access token or repository secret.
- Run commands from the portfolio repository root in PowerShell.

## File Structure

- Modify `tests/hosting-build.test.ts`: add a regression test for the required GitHub Pages workflow contract.
- Create `.github/workflows/pages.yml`: validate, build, package, and deploy `dist/client` to GitHub Pages.
- No application component, content, CSS, asset, Sites configuration, or dependency file changes are required.

---

### Task 1: Add the tested GitHub Pages deployment workflow

**Files:**

- Modify: `tests/hosting-build.test.ts`
- Create: `.github/workflows/pages.yml`

**Interfaces:**

- Consumes: the existing `pnpm test`, `pnpm lint`, and `pnpm build` scripts; the existing `dist/client` build output.
- Produces: a workflow named `Deploy portfolio to GitHub Pages` that deploys `dist/client` when `main` changes or when manually dispatched.

- [ ] **Step 1: Write the failing workflow contract test**

Change the Node filesystem import and add the new test to `tests/hosting-build.test.ts`:

```ts
import { existsSync, readFileSync } from "node:fs";
```

```ts
it("defines a GitHub Pages workflow for the account root site", () => {
  const workflowPath = ".github/workflows/pages.yml";

  expect(existsSync(workflowPath)).toBe(true);
  if (!existsSync(workflowPath)) return;

  const workflow = readFileSync(workflowPath, "utf8");

  expect(workflow).toContain("branches:");
  expect(workflow).toContain("- main");
  expect(workflow).toContain("workflow_dispatch:");
  expect(workflow).toContain("pages: write");
  expect(workflow).toContain("id-token: write");
  expect(workflow).toContain("pnpm install --frozen-lockfile");
  expect(workflow).toContain("pnpm test");
  expect(workflow).toContain("pnpm lint");
  expect(workflow).toContain("pnpm build");
  expect(workflow).toContain("touch dist/client/.nojekyll");
  expect(workflow).toContain("actions/configure-pages@v5");
  expect(workflow).toContain("actions/upload-pages-artifact@v4");
  expect(workflow).toContain("path: dist/client");
  expect(workflow).toContain("actions/deploy-pages@v4");
});
```

- [ ] **Step 2: Run the test and confirm the intended failure**

Run:

```powershell
pnpm test -- tests/hosting-build.test.ts
```

Expected: FAIL in `defines a GitHub Pages workflow for the account root site` with `expected false to be true` because `.github/workflows/pages.yml` does not exist.

- [ ] **Step 3: Create the minimal GitHub Pages workflow**

Create `.github/workflows/pages.yml` with this complete content:

```yaml
name: Deploy portfolio to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: false

jobs:
  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    steps:
      - name: Check out source
        uses: actions/checkout@v4

      - name: Install pnpm
        uses: pnpm/action-setup@v4
        with:
          version: 10

      - name: Install Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 24
          cache: pnpm

      - name: Install dependencies
        run: pnpm install --frozen-lockfile

      - name: Run tests
        run: pnpm test

      - name: Run ESLint
        run: pnpm lint

      - name: Build static portfolio
        run: pnpm build

      - name: Preserve underscore-prefixed assets
        run: touch dist/client/.nojekyll

      - name: Configure GitHub Pages
        uses: actions/configure-pages@v5

      - name: Upload Pages artifact
        uses: actions/upload-pages-artifact@v4
        with:
          path: dist/client

      - name: Deploy GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

- [ ] **Step 4: Run the focused test and confirm it passes**

Run:

```powershell
pnpm test -- tests/hosting-build.test.ts
```

Expected: `Test Files 4 passed` and `Tests 13 passed` with exit code 0.

- [ ] **Step 5: Run the complete local verification**

Run:

```powershell
pnpm test
pnpm lint
pnpm build
Test-Path 'dist\client\index.html'
Test-Path 'dist\client\images\audio-dashboard.png'
Test-Path 'dist\client\images\junit-import.png'
git diff --check
```

Expected: all 13 tests pass; ESLint exits 0; the vinext build exits 0; all three `Test-Path` commands print `True`; `git diff --check` prints no errors.

- [ ] **Step 6: Commit the workflow and its regression test**

```powershell
git add -- tests/hosting-build.test.ts .github/workflows/pages.yml
git diff --cached --check
git commit -m "ci: deploy portfolio to GitHub Pages"
```

Expected: one commit containing only the test and workflow.

---

### Task 2: Create the public account Pages repository and publish `main`

**Files:**

- No local file changes.
- External state: create `https://github.com/hzyufu-del/hzyufu-del.github.io`, add the `github` remote, enable workflow-based Pages, and push `main`.

**Interfaces:**

- Consumes: the clean local commit produced by Task 1 and the authenticated `gh` account `hzyufu-del` with `repo` and `workflow` scopes.
- Produces: a public GitHub repository whose `main` branch points to the Task 1 commit and whose Pages `build_type` is `workflow`.

- [ ] **Step 1: Run an ordered preflight before creating external state**

Run:

```powershell
git status --short
git branch --show-current
git remote -v
gh auth status
gh repo view hzyufu-del/hzyufu-del.github.io --json nameWithOwner,visibility,url 2>&1
```

Expected: the worktree is clean; the current branch is `feat/personal-portfolio`; only the existing `sites` remote is present; `gh` is authenticated as `hzyufu-del` with `repo` and `workflow` scopes; the final command reports that the repository cannot be resolved. If the repository already exists, stop and inspect it instead of recreating it.

- [ ] **Step 2: Create the empty public repository and add the dedicated remote**

Run:

```powershell
gh repo create hzyufu-del/hzyufu-del.github.io --public --description '郭逢盛的测试开发与软件测试求职作品集'
git remote add github https://github.com/hzyufu-del/hzyufu-del.github.io.git
git remote get-url github
```

Expected: GitHub returns `https://github.com/hzyufu-del/hzyufu-del.github.io`; the remote URL is `https://github.com/hzyufu-del/hzyufu-del.github.io.git`.

- [ ] **Step 3: Seed `main` with the pre-workflow commit**

Task 1 must be the current `HEAD`, so its parent contains the complete site but not `.github/workflows/pages.yml`. Push that parent first to create `main` without triggering an unconfigured Pages deployment:

```powershell
$preWorkflowCommit = git rev-parse HEAD^
git push github "${preWorkflowCommit}:refs/heads/main"
git ls-remote github refs/heads/main
```

Expected: the remote `main` SHA equals `$preWorkflowCommit`.

- [ ] **Step 4: Enable GitHub Actions as the Pages build source**

Run:

```powershell
gh api --method POST repos/hzyufu-del/hzyufu-del.github.io/pages -f build_type=workflow
gh api repos/hzyufu-del/hzyufu-del.github.io/pages --jq '{build_type: .build_type, html_url: .html_url, status: .status}'
```

Expected: `build_type` is `workflow` and `html_url` is `https://hzyufu-del.github.io/`.

- [ ] **Step 5: Push the tested workflow commit to `main`**

Run:

```powershell
git push github HEAD:main
git ls-remote github refs/heads/main
git rev-parse HEAD
```

Expected: the remote `main` SHA and local `HEAD` SHA are identical. The push triggers `Deploy portfolio to GitHub Pages` exactly once.

- [ ] **Step 6: Verify repository metadata and Pages configuration**

Run:

```powershell
gh repo view hzyufu-del/hzyufu-del.github.io --json nameWithOwner,visibility,defaultBranchRef,url
gh api repos/hzyufu-del/hzyufu-del.github.io/pages --jq '{build_type: .build_type, html_url: .html_url, status: .status}'
git remote -v
```

Expected: repository is `PUBLIC`; default branch is `main`; Pages uses `workflow`; both `sites` and `github` remotes remain present.

---

### Task 3: Wait for the exact deployment and verify both public sites

**Files:**

- No product file changes.
- Temporary Playwright CLI artifacts may appear under `.playwright-cli/`; remove only those verified temporary artifacts after closing the session.

**Interfaces:**

- Consumes: the exact local `HEAD` pushed to GitHub `main` and the Pages workflow triggered by that push.
- Produces: evidence that the exact commit deployed successfully at `https://hzyufu-del.github.io` while the existing Sites URL remains usable.

- [ ] **Step 1: Find the workflow run for the exact pushed commit**

Run:

```powershell
$head = git rev-parse HEAD
$runs = gh run list --repo hzyufu-del/hzyufu-del.github.io --workflow pages.yml --branch main --event push --limit 10 --json databaseId,headSha,status,conclusion,url | ConvertFrom-Json
$run = $runs | Where-Object { $_.headSha -eq $head } | Select-Object -First 1
if (-not $run) { throw "No Pages workflow run found for $head" }
$run | ConvertTo-Json -Compress
```

Expected: one run whose `headSha` equals `$head`; retain `databaseId` and `url` for the next steps.

- [ ] **Step 2: Wait for the exact run and fail on any unsuccessful job**

Run:

```powershell
gh run watch $run.databaseId --repo hzyufu-del/hzyufu-del.github.io --exit-status
```

Expected: the workflow completes with conclusion `success` and the command exits 0. On failure, inspect `gh run view $run.databaseId --repo hzyufu-del/hzyufu-del.github.io --log-failed` before changing anything.

- [ ] **Step 3: Confirm GitHub reports a built Pages deployment**

Run:

```powershell
gh run view $run.databaseId --repo hzyufu-del/hzyufu-del.github.io --json conclusion,headSha,jobs,url
gh api repos/hzyufu-del/hzyufu-del.github.io/pages --jq '{build_type: .build_type, html_url: .html_url, status: .status}'
```

Expected: run conclusion `success`; run `headSha` equals local `HEAD`; Pages status is `built`; URL is `https://hzyufu-del.github.io/`.

- [ ] **Step 4: Verify the GitHub Pages site in a real Chromium browser**

Run:

```powershell
npx --yes --package @playwright/cli playwright-cli --session github-pages open 'https://hzyufu-del.github.io/?verify=initial-release'
npx --yes --package @playwright/cli playwright-cli --session github-pages eval "() => ({ url: location.href, title: document.title, heading: document.querySelector('h1')?.textContent, images: [...document.images].map(image => ({ alt: image.alt, complete: image.complete, width: image.naturalWidth })) })"
npx --yes --package @playwright/cli playwright-cli --session github-pages requests --static
npx --yes --package @playwright/cli playwright-cli --session github-pages console
```

Expected: title is `郭逢盛｜测试开发与软件测试作品集`; heading is `把测试过程，变成可追踪的质量证据。`; both project images are complete with width `1440`; page, CSS, JavaScript, favicon, and image requests return 200; console reports 0 errors and 0 warnings.

- [ ] **Step 5: Confirm the existing Sites deployment remains available**

Run:

```powershell
npx --yes --package @playwright/cli playwright-cli --session github-pages goto 'https://guofengsheng-testing.hzyufu.chatgpt.site/?verify=github-pages-rollout'
npx --yes --package @playwright/cli playwright-cli --session github-pages eval "() => ({ url: location.href, title: document.title, heading: document.querySelector('h1')?.textContent })"
npx --yes --package @playwright/cli playwright-cli --session github-pages console
```

Expected: the original Sites title and heading match the GitHub Pages site and the console remains free of errors and warnings.

- [ ] **Step 6: Close browser tooling and prove final repository hygiene**

Run:

```powershell
npx --yes --package @playwright/cli playwright-cli --session github-pages close
git clean -nd -- .playwright-cli
```

Inspect the dry-run output. Only if it lists `.playwright-cli/` created by this verification, run:

```powershell
git clean -fd -- .playwright-cli
git status --short
git remote -v
$remoteMain = (git ls-remote github refs/heads/main).Split()[0]
$localHead = git rev-parse HEAD
[pscustomobject]@{ RemoteMain = $remoteMain; LocalHead = $localHead; Match = $remoteMain -eq $localHead } | ConvertTo-Json -Compress
```

Expected: worktree is clean; `sites` and `github` remotes are present; `Match` is `true`.

- [ ] **Step 7: Hand off the two public URLs with evidence**

Report:

- GitHub Pages mirror: `https://hzyufu-del.github.io`
- Existing Sites deployment: `https://guofengsheng-testing.hzyufu.chatgpt.site`
- The exact successful GitHub Actions run URL and deployed commit SHA.
- Verification counts: 13 tests, ESLint exit 0, build exit 0, browser console 0 errors and 0 warnings.
- Accessibility caveat: GitHub Pages is a useful independent mirror, but no third-party host can guarantee reachability on every mainland China ISP.
