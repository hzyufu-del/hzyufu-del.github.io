import { portfolio } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="section-shell about-section" aria-labelledby="about-title">
      <p className="section-kicker">01 / 关于我</p>
      <h2 id="about-title">关于我</h2>
      <p className="section-lead">{portfolio.about.positioning}</p>
      <div className="about-groups" aria-label="能力使用程度">
        {portfolio.about.groups.map((group) => (
          <article className="about-card" key={group.label}>
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
