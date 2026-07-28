import { portfolio } from "@/content/portfolio";

export function SkillsMap() {
  return (
    <section id="skills" className="section-shell" aria-labelledby="skills-title">
      <p className="section-kicker">06 / 能力分层</p>
      <h2 id="skills-title">能力分层</h2>
      <div className="skills-grid skills-matrix">
        {portfolio.skills.map((skill) => (
          <article className="skill-card" key={skill.group}>
            <p className="skill-level">{skill.level}</p>
            <h3>{skill.group}</h3>
            <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
          </article>
        ))}
      </div>
    </section>
  );
}
