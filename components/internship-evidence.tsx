import { portfolio } from "@/content/portfolio";

export function InternshipEvidence() {
  const internship = portfolio.internship;
  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-title">
      <p className="section-kicker">02 / 真实测试经历</p>
      <h2 id="experience-title">实习经历</h2>
      <div className="evidence-grid">
        <article>
          <h3>{internship.role}｜{internship.project}</h3>
          <p>{internship.period}</p>
          <p>{internship.summary}</p>
          <ul>{internship.evidence.map((item) => <li key={item}>{item}</li>)}</ul>
        </article>
        <aside className="judgment-path" aria-label="测试判断路径">
          <h3>测试判断路径</h3>
          <ol>{internship.judgmentPath.map((step) => <li key={step}>{step}</li>)}</ol>
        </aside>
      </div>
    </section>
  );
}
