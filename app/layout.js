import Link from "next/link";
import "./globals.css";
import { site } from "./site";

export const metadata = {
  title: { default: `${site.app} Support`, template: `%s · ${site.app}` },
  description: "Help, answers and privacy information for Motion Party, active camera games for kids.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <header className="top">
          <Link href="/" className="brand">
            <img src="/icon.png" alt="" width="36" height="36" />
            <span>{site.app}</span>
          </Link>
          <nav>
            <Link href="/">Support</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>
            © 2026 {site.developer} · <a href={`mailto:${site.email}`}>{site.email}</a> ·{" "}
            <Link href="/privacy">Privacy Policy</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
