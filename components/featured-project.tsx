import { portfolio } from "@/content/portfolio";

export function FeaturedProject() {
  const project = portfolio.featuredProject;
  return (
    <section id="projects" className="featured-project" aria-labelledby="featured-title">
      <div className="section-shell">
        <div>
          <p className="section-kicker">04 / 旗舰项目</p>
          <h2 id="featured-title">{project.title}</h2>
          <p className="scope">{project.scope}</p>
          <p>{project.summary}</p>
          <ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <ul className="stack-list" aria-label="旗舰项目技术栈">
            {project.stack.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <div className="project-actions">
            <a className="button button-primary" href="/projects/audio-test-management-platform">
              查看项目详情
            </a>
            <a className="button" href={project.url} target="_blank" rel="noreferrer noopener">
              在 GitHub 查看旗舰项目
            </a>
          </div>
        </div>
        <div className="project-gallery" aria-label="旗舰项目公开演示截图">
          <figure className="project-visual">
            <img src={project.image.src} alt={project.image.alt} />
            <figcaption>使用公开 mock 数据生成的 Dashboard。</figcaption>
          </figure>
          <figure className="project-visual">
            <img src="/images/junit-import.png" alt="使用 sample JUnit XML 导入自动化结果的页面截图" />
            <figcaption>使用公开 sample 文件演示 JUnit XML 导入。</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
