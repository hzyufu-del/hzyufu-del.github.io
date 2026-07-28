import { portfolio } from "@/content/portfolio";

export function SupportingProjects() {
  return (
    <section id="supporting-projects" className="section-shell supporting-projects" aria-labelledby="supporting-title">
      <p className="section-kicker">05 / 辅助实践</p>
      <h2 id="supporting-title">其他 GitHub 实践</h2>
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
