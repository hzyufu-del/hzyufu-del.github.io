import type { audioProject } from "@/content/audio-project";
import Link from "next/link";

type ProjectDetailProps = {
  project: typeof audioProject;
};

export function ProjectDetail({ project }: ProjectDetailProps) {
  const qualityItems = [
    { label: "pytest", value: project.quality.tests, valueClassName: "metric-value--number" },
    { label: "覆盖率", value: project.quality.coverage, valueClassName: "metric-value--number" },
    { label: "覆盖率门槛", value: project.quality.coverageGate, valueClassName: "metric-value--number" },
    { label: "迁移 Head", value: project.quality.migrationHead, valueClassName: "metric-value--hash" },
  ];

  return (
    <main id="main" className="project-detail-page">
      <section className="hero" aria-labelledby="project-title">
        <div className="hero-inner">
          <div>
            <p className="eyebrow">项目案例 · {project.status}</p>
            <h1 id="project-title">{project.name}</h1>
            <p className="hero-summary">{project.subtitle}</p>
            <p className="project-card">{project.boundary}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={project.repository} target="_blank" rel="noreferrer noopener">
                查看 GitHub 仓库
              </a>
              <Link className="button" href="/">返回个人主页</Link>
            </div>
          </div>
          <dl className="proof-grid metric-strip" aria-label="当前质量证据">
            {qualityItems.map((item) => (
              <div className="proof-card metric-card" key={item.label}>
                <dt>{item.label}</dt>
                <dd>
                  <strong className={`proof-value ${item.valueClassName}`}>{item.value}</strong>
                </dd>
              </div>
            ))}
            <div className="proof-card metric-card">
              <dt>CI</dt>
              <dd>{project.quality.ci}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section-shell" aria-labelledby="workflow-title">
        <p className="section-kicker">01 / Workflows</p>
        <h2 id="workflow-title">四条可验证的测试工作流</h2>
        <div className="workflow-grid">
          {project.workflows.map((workflow, index) => (
            <article className="project-card flow-step" data-workflow key={workflow.title}>
              <p className="section-kicker">0{index + 1}</p>
              <h3>{workflow.title}</h3>
              <p>{workflow.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell" aria-labelledby="decision-title">
        <p className="section-kicker">02 / Decisions</p>
        <h2 id="decision-title">六个关键技术判断</h2>
        <div className="decision-grid">
          {project.decisions.map((decision) => (
            <article className="skill-card" data-decision key={decision.title}>
              <h3>{decision.title}</h3>
              <p>{decision.summary}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-shell evidence-grid" aria-labelledby="boundary-title">
        <article>
          <p className="section-kicker">03 / Contribution</p>
          <h2 id="boundary-title">贡献与验证</h2>
          <p>{project.contribution}</p>
        </article>
        <aside className="judgment-path" aria-labelledby="limits-title">
          <h3 id="limits-title">明确边界</h3>
          <ul>
            {project.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}
          </ul>
        </aside>
      </section>
    </main>
  );
}
