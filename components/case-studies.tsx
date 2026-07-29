import { portfolio } from "@/content/portfolio";

export function CaseStudies() {
  return (
    <section id="cases" className="section-shell" aria-labelledby="cases-title">
      <p className="section-kicker">03 / 问题定位</p>
      <h2 id="cases-title">我如何判断测试问题</h2>
      <div className="case-grid">
        {portfolio.caseStudies.map((study) => (
          <article className="case-card" key={study.title}>
            <h3>{study.title}</h3>
            <p>{study.scenario}</p>
            <ol>
              {study.approach.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <p className="case-result">
              <strong>处理结果：</strong>
              {study.result}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
