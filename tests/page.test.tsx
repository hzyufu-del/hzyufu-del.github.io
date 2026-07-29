import { existsSync, readFileSync, statSync } from "node:fs";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Page from "@/app/page";
import ProjectPage from "@/app/projects/audio-test-management-platform/page";

describe("portfolio page", () => {
  it("renders the approved information hierarchy", () => {
    const { container } = render(<Page />);
    expect(screen.getByRole("heading", { level: 1, name: "郭逢盛" })).toBeInTheDocument();
    expect(screen.getByText(
      "安克创新软件测试实习生 · 2027 届 · 计算机科学与技术 · 可接受异地",
    )).toBeInTheDocument();
    expect(screen.getByText(/2027 届计算机科学与技术本科生/)).toBeInTheDocument();
    expect(screen.getByText("接口测试 / 初级测试开发 / 智能硬件测试")).toBeInTheDocument();
    expect(screen.getByText(/正在向接口自动化与初级测试开发方向发展/)).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "安克创新｜软件测试实习生" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "我如何判断测试问题" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "能力分层" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "学习路线" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "已用于实习" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "已用于个人项目" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "正在提升" })).toBeInTheDocument();
    expect(screen.getAllByText("处理结果：")).toHaveLength(3);

    const sectionOrder = Array.from(
      container.querySelectorAll("main > section"),
      (section) => section.id || section.className,
    );
    expect(sectionOrder).toEqual([
      "hero",
      "about",
      "experience",
      "cases",
      "projects",
      "supporting-projects",
      "skills",
      "roadmap",
    ]);

    expect(container.querySelectorAll("#cases article")).toHaveLength(3);
    expect(container.querySelectorAll("#supporting-projects article")).toHaveLength(2);
    expect(container.querySelector("dl.proof-grid")).toBeInTheDocument();
    expect(
      Array.from(container.querySelectorAll("main .section-kicker"), (item) => item.textContent),
    ).toEqual([
      "01 / 关于我",
      "02 / 真实测试经历",
      "03 / 问题定位",
      "04 / 旗舰项目",
      "05 / 辅助实践",
      "06 / 能力分层",
      "07 / 职业方向",
    ]);
    expect(container.querySelector("footer .section-kicker")).toHaveTextContent("08 / 联系");
  });

  it("exposes approved links without publishing the phone number", () => {
    const { container } = render(<Page />);
    expect(screen.getByRole("link", { name: "发送邮件" })).toHaveAttribute("href", "mailto:hzyufu@gmail.com");
    const githubLinks = screen.getAllByRole("link", { name: /GitHub/ });
    expect(githubLinks[0]).toHaveAttribute("target", "_blank");
    expect(githubLinks[0]).toHaveAttribute("rel", expect.stringContaining("noopener"));
    expect(screen.getByRole("link", { name: "查看项目详情" })).toHaveAttribute(
      "href",
      "/projects/audio-test-management-platform",
    );
    expect(screen.queryByRole("link", { name: /Live Demo/i })).not.toBeInTheDocument();
    expect(container.textContent).not.toMatch(/\b1[3-9]\d{9}\b/);

    const ids = new Set(Array.from(container.querySelectorAll("[id]"), (element) => element.id));
    const internalLinks = Array.from(
      container.querySelectorAll<HTMLAnchorElement>('a[href^="#"]'),
    );
    for (const link of internalLinks) {
      expect(ids.has(link.hash.slice(1)), `${link.textContent} -> ${link.hash}`).toBe(true);
    }

    for (const link of container.querySelectorAll<HTMLAnchorElement>('a[href^="http"]')) {
      expect(link).toHaveAttribute("target", "_blank");
      expect(link).toHaveAttribute("rel", expect.stringContaining("noopener"));
    }
  });

  it("renders a descriptive project image", () => {
    render(<Page />);
    expect(screen.getByRole("img", { name: /mock 数据生成/ })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: /sample JUnit XML/ })).toBeInTheDocument();
  });

  it("renders an optimized public portrait beside the hero name", () => {
    const { container } = render(<Page />);
    const portrait = screen.getByRole("img", { name: "郭逢盛求职头像" });
    const portraitPath = "public/images/guo-fengsheng-portrait.webp";

    expect(container.querySelector(".hero-heading-row")).toContainElement(portrait);
    expect(portrait).toHaveAttribute("src", "/images/guo-fengsheng-portrait.webp");
    expect(portrait).toHaveAttribute("width", "480");
    expect(portrait).toHaveAttribute("height", "672");
    expect(portrait).toHaveAttribute("loading", "eager");
    expect(existsSync(portraitPath)).toBe(true);
    if (existsSync(portraitPath)) {
      expect(statSync(portraitPath).size).toBeLessThan(100_000);
    }
  });

  it("provides a keyboard-operable mobile navigation disclosure", () => {
    const { container } = render(<Page />);
    expect(container.querySelector("details.mobile-menu summary")).toHaveTextContent("菜单");
  });

  it("closes the mobile menu after a navigation link is selected", () => {
    const { container } = render(<Page />);
    const menu = container.querySelector("details.mobile-menu") as HTMLDetailsElement;
    const projectLink = menu.querySelector('a[href="#projects"]') as HTMLAnchorElement;

    menu.open = true;
    fireEvent.click(projectLink);

    expect(menu.open).toBe(false);
  });

  it("exposes responsive layout hooks for home and project detail pages", () => {
    const { container: home } = render(<Page />);
    const { container: detail } = render(<ProjectPage />);
    const css = readFileSync("app/globals.css", "utf8");
    const mobileCss = css
      .split("@media (max-width: 760px)")[1]
      ?.split("@media (max-width: 420px)")[0];

    expect(home.querySelector(".case-grid")).toBeInTheDocument();
    expect(home.querySelector(".skills-matrix")).toBeInTheDocument();
    expect(home.querySelector(".career-path")).toBeInTheDocument();
    expect(detail.querySelector(".workflow-grid")).toBeInTheDocument();
    expect(detail.querySelector(".decision-grid")).toBeInTheDocument();
    expect(detail.querySelector(".metric-strip")).toBeInTheDocument();
    expect(detail.querySelectorAll(".flow-step")).toHaveLength(4);
    expect(detail.querySelectorAll(".metric-card")).toHaveLength(5);
    expect(detail.querySelectorAll(".metric-value--number")).toHaveLength(3);
    expect(detail.querySelectorAll(".metric-value--hash")).toHaveLength(1);

    for (const selector of [
      ".case-grid",
      ".skills-matrix",
      ".career-path",
      ".workflow-grid",
      ".decision-grid",
      ".metric-strip",
    ]) {
      expect(css).toContain(selector);
      expect(mobileCss).toContain(selector);
    }
    expect(css).toContain("overflow-wrap: anywhere");
    expect(css).toContain("overflow-x: clip");
    expect(css).toContain("word-break: break-word");
    expect(css).toContain("scroll-margin-top");
    expect(css).toContain(".case-result");
    expect(css).toContain(".about-groups");
    expect(css).toContain(".hero-heading-row");
    expect(css).toContain(".hero-portrait");
    expect(css).toContain("object-fit: cover");
    expect(mobileCss).toContain(".hero-portrait");
    expect(css).toContain(".project-actions .button");
    expect(css).toContain(".supporting-projects .project-card");
  });
});
