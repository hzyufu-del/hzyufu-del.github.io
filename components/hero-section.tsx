import { portfolio } from "@/content/portfolio";

export function HeroSection() {
  return (
    <section id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero-inner">
        <div>
          <p className="eyebrow">{portfolio.hero.eyebrow}</p>
          <div className="hero-heading-row">
            <h1 id="hero-title">{portfolio.person.name}</h1>
            <figure className="hero-portrait">
              <img
                src="/images/guo-fengsheng-portrait.webp"
                alt="郭逢盛求职头像"
                width={480}
                height={672}
                loading="eager"
                decoding="async"
              />
            </figure>
          </div>
          <p className="hero-position">
            {portfolio.person.graduation.replace("本科生", "")}{portfolio.person.major}本科生
          </p>
          <p className="hero-statement">{portfolio.hero.title}</p>
          <p className="hero-summary">{portfolio.hero.summary}</p>
          <p className="target-roles" aria-label="目标岗位">
            {portfolio.person.roles.join(" / ")}
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">查看旗舰项目</a>
            <a className="button" href={portfolio.contact.github} target="_blank" rel="noreferrer noopener">
              GitHub
            </a>
            <a className="button" href="#contact">联系我</a>
          </div>
        </div>
        <dl className="proof-grid" aria-label="快速证据">
          {portfolio.proofs.map((proof) => (
            <div className="proof-card" key={proof.label}>
              <dt>{proof.label}</dt>
              <dd>
                <strong className="proof-value">{proof.value}</strong>
                <span>{proof.detail}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
