import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "郭逢盛｜测试开发与软件测试作品集",
  description:
    "郭逢盛，安克创新软件测试实习生、2027 届计算机科学与技术本科生，求职方向为智能硬件、App、接口测试与初级测试开发。",
  openGraph: {
    title: "郭逢盛｜测试开发与软件测试作品集",
    description:
      "2027 届软件测试求职作品集，展示智能硬件与 App 联调、日志分析、缺陷闭环、接口测试和个人测试平台项目。",
    type: "website",
    locale: "zh_CN",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
