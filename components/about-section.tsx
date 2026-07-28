import { portfolio } from "@/content/portfolio";

export function AboutSection() {
  return (
    <section id="about" className="section-shell about-section" aria-labelledby="about-title">
      <p className="section-kicker">01 / 关于我</p>
      <h2 id="about-title">关于我</h2>
      <p className="section-lead">{portfolio.about.positioning}</p>
      <ul className="focus-list" aria-label="当前关注方向">
        {portfolio.about.focus.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </section>
  );
}
