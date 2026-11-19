import Link from "next/link";
import "../globals.css";
import { site } from "../site";
import { LanguageSwitch } from "./LanguageSwitch";

/** The page frame for one language: header with navigation and language switch, and the footer. */
export function Shell({ t, children }) {
  return (
    <html lang={t.lang}>
      <body>
        <header className="top">
          <Link href={t.home} className="brand">
            <img src="/icon.png" alt="" width="36" height="36" />
            <span>{t.app}</span>
          </Link>
          <nav>
            <Link href={t.home}>{t.nav.support}</Link>
            <Link href={t.privacyPath}>{t.nav.privacy}</Link>
            <LanguageSwitch label={t.switchLabel} toLang={t.lang === "en" ? "zh-Hans" : "en"} />
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>
            © 2026 {site.developer} · <a href={`mailto:${site.email}`}>{site.email}</a> ·{" "}
            <Link href={t.privacyPath}>{t.footerPrivacy}</Link>
          </p>
        </footer>
      </body>
    </html>
  );
}
