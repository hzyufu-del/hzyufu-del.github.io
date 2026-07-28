import { portfolio } from "@/content/portfolio";

export function CareerRoadmap() {
  return (
    <section id="roadmap" className="section-shell" aria-labelledby="roadmap-title">
      <p className="section-kicker">07 / 职业方向</p>
      <h2 id="roadmap-title">学习路线</h2>
      <ol className="career-path">
        {portfolio.roadmap.map((item) => (
          <li key={item.stage}>
            <p className="roadmap-stage">{item.stage}</p>
            <h3>{item.focus}</h3>
            <p>{item.status}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
