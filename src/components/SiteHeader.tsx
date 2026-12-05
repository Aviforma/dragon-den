import Link from "next/link";
import { SHOP_NAME } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        {SHOP_NAME}
      </Link>
      <nav aria-label="Main">
        <Link href="/shop">Shop</Link>
        <Link href="/">Gallery</Link>
        <Link href="/login" className="btn solid">
          Log in
        </Link>
      </nav>
    </header>
  );
}
