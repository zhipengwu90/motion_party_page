"use client";

import { usePathname } from "next/navigation";
import { counterpart } from "./paths";

/** Links to the same page in the other language: / and /cn, /privacy and /privacy/cn. */
export function LanguageSwitch({ label, toLang }) {
  const path = usePathname() || "/";
  return (
    <a href={counterpart(path)} hrefLang={toLang} lang={toLang} className="switch">
      {label}
    </a>
  );
}
