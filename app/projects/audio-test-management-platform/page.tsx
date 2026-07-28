import type { Metadata } from "next";
import { ProjectDetail } from "@/components/project-detail";
import { audioProject } from "@/content/audio-project";

export const metadata: Metadata = {
  title: `${audioProject.name}｜郭逢盛`,
  description: "使用 mock/demo/sample 数据展示测试管理、JUnit 导入、REST API、日志分析与人工审核 AI 测试设计的个人项目案例。",
};

export default function ProjectPage() {
  return (
    <>
      <a className="skip-link" href="#main">跳到主要内容</a>
      <ProjectDetail project={audioProject} />
    </>
  );
}
