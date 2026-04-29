import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "毛茸茸研究所 | 宠物洗护 SPA",
  description: "为猫咪和狗狗提供温和洗护、精修造型、皮毛 SPA 和预约服务。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
