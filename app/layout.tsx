import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "OneRelicStudio | Phần mềm doanh nghiệp tích hợp AI",
  description:
    "OneRelicStudio xây dựng giải pháp phần mềm cho doanh nghiệp và tích hợp AI vào vận hành. Dữ liệu nằm trong hệ thống của khách hàng.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnam.className} h-full antialiased`}>
      <body className="min-h-full bg-white text-ink">{children}</body>
    </html>
  );
}
