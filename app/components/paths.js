// English pages live at their plain path; each Chinese page adds /cn to the end ("/" becomes "/cn").
export function chinesePath(englishPath) {
  return englishPath === "/" ? "/cn" : `${englishPath}/cn`;
}

export function counterpart(path) {
  const clean = path.replace(/\/$/, "") || "/";
  if (clean === "/cn") return "/";
  if (clean.endsWith("/cn")) return clean.slice(0, -3);
  return chinesePath(clean);
}

/** Tells search engines and browsers that each page has a version in the other language. */
export function alternates(englishPath) {
  return { languages: { en: englishPath, "zh-Hans": chinesePath(englishPath) } };
}
