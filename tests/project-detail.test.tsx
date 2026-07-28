import { readFileSync } from "node:fs";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import ProjectPage from "@/app/projects/audio-test-management-platform/page";

describe("audio platform project detail", () => {
  it("explains the verified workflows and quality evidence", () => {
    const { container } = render(<ProjectPage />);

    expect(screen.getByRole("heading", {
      level: 1,
      name: "Audio Test Management Platform",
    })).toBeInTheDocument();
    expect(container).toHaveTextContent("mock/demo/sample");
    expect(container.querySelectorAll("[data-workflow]")).toHaveLength(4);
    expect(container).toHaveTextContent("JUnit XML");
    expect(container).toHaveTextContent("REST API");
    expect(container).toHaveTextContent("Human Review");
    expect(screen.getByText("622")).toBeInTheDocument();
    expect(screen.getByText("94.01%")).toBeInTheDocument();
    expect(screen.getByText("90%")).toBeInTheDocument();
    expect(screen.getByText("c5d8a9e4f2b1")).toBeInTheDocument();
  });

  it("shows technical decisions, contribution, and honest limits", () => {
    const { container } = render(<ProjectPage />);

    expect(container.querySelectorAll("[data-decision]")).toHaveLength(6);
    expect(container).toHaveTextContent("AI 辅助实现");
    expect(container).toHaveTextContent("本人负责代码审查、测试与结果验证");
    expect(container).toHaveTextContent("未实现可用于线上环境的身份认证与权限控制");
    expect(container).toHaveTextContent("未实现多租户与分布式扩展");
    expect(container).toHaveTextContent("未实现移动设备端自动化");
    expect(container).toHaveTextContent("未实现智能体自主运行测试任务");
    expect(container).toHaveTextContent("不接入企业真实业务数据");
    expect(container).toHaveTextContent("不作为线上部署方案");
  });

  it("links to GitHub and home without offering a live demo", () => {
    render(<ProjectPage />);

    expect(screen.getByRole("link", { name: "查看 GitHub 仓库" })).toHaveAttribute(
      "href",
      "https://github.com/hzyufu-del/audio-test-management-platform",
    );
    expect(screen.getByRole("link", { name: "返回个人主页" })).toHaveAttribute("href", "/");
    expect(screen.queryByRole("link", { name: /Live Demo/i })).not.toBeInTheDocument();
  });

  it("is included in the static hosting output", () => {
    const prepareScript = readFileSync("scripts/prepare-sites-output.mjs", "utf8");

    expect(prepareScript).toContain('"/projects/audio-test-management-platform/"');
    expect(prepareScript).toContain(
      '"dist/client/projects/audio-test-management-platform/index.html"',
    );
  });
});
