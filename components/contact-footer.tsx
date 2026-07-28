import { portfolio } from "@/content/portfolio";

export function ContactFooter() {
  return (
    <footer id="contact" className="contact-footer">
      <div className="contact-inner">
        <p className="section-kicker">08 / 联系</p>
        <h2>期待参与真实质量问题的解决。</h2>
        <p>{portfolio.person.graduation} · {portfolio.person.location}</p>
        <div className="contact-links">
          <a className="button button-primary" href={`mailto:${portfolio.contact.email}`}>发送邮件</a>
          <a className="button" href={portfolio.contact.github} target="_blank" rel="noreferrer noopener">访问 GitHub</a>
        </div>
      </div>
    </footer>
  );
}
