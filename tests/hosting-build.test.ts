import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import nextConfig from "@/next.config";

describe("Sites build contract", () => {
  it("uses vinext and preserves its server output for Sites", () => {
    const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
    const eslintConfig = readFileSync("eslint.config.mjs", "utf8");

    expect(nextConfig.output).toBeUndefined();
    expect(packageJson.type).toBe("module");
    expect(packageJson.scripts.build).toBe(
      "vinext build && node scripts/prepare-sites-output.mjs",
    );
    expect(eslintConfig).toContain('"dist/**"');
  });

  it("prerenders the home page and serves it through the static asset binding", () => {
    const prepareScript = readFileSync(
      "scripts/prepare-sites-output.mjs",
      "utf8",
    );

    expect(prepareScript).toContain("await vinextHandler(");
    expect(prepareScript).toContain('"dist/client/index.html"');
    expect(prepareScript).toContain("export default {");
    expect(prepareScript).toContain("async fetch(request, env)");
    expect(prepareScript).toContain("env.ASSETS.fetch(request)");
    expect(prepareScript).not.toContain("return vinextHandler(request");
  });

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
});
