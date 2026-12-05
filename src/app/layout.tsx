import type { Metadata } from "next";
import { SiteHeader } from "@/components/SiteHeader";
import { SHOP_NAME } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: SHOP_NAME, template: `%s · ${SHOP_NAME}` },
  description: "One-of-a-kind crocheted dragons, each with their own page.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
      </body>
    </html>
  );
}
