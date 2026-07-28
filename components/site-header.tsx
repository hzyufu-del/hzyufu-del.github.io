"use client";

import { useRef } from "react";
import { portfolio } from "@/content/portfolio";

const links = [
  { href: "#experience", label: "实习" },
  { href: "#cases", label: "判断案例" },
  { href: "#projects", label: "项目" },
  { href: "#skills", label: "能力" },
  { href: "#roadmap", label: "路线" },
  { href: "#contact", label: "联系" },
];

export function SiteHeader() {
  const mobileMenuRef = useRef<HTMLDetailsElement>(null);

  function closeMobileMenu() {
    if (mobileMenuRef.current) mobileMenuRef.current.open = false;
  }

  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#main" aria-label="返回页面顶部">
          {portfolio.person.name} / {portfolio.person.englishName}
        </a>
        <nav className="desktop-nav" aria-label="主要导航">
          {links.map((link) => <a href={link.href} key={link.href}>{link.label}</a>)}
        </nav>
        <details className="mobile-menu" ref={mobileMenuRef}>
          <summary>菜单</summary>
          <nav aria-label="移动端导航">
            {links.map((link) => (
              <a href={link.href} key={link.href} onClick={closeMobileMenu}>
                {link.label}
              </a>
            ))}
          </nav>
        </details>
      </div>
    </header>
  );
}
