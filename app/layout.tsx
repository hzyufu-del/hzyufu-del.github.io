import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "郭逢盛｜测试开发与软件测试作品集",
  description: "郭逢盛的测试开发、软件测试与自动化测试求职作品集。",
  openGraph: {
    title: "郭逢盛｜测试开发与软件测试作品集",
    description: "2027 届计算机科学与技术本科生，关注测试开发、软件测试与自动化测试。",
    type: "website",
    locale: "zh_CN",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
