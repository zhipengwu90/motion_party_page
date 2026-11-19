import { Shell } from "../components/Shell";
import { en } from "../content/en";
import { site } from "../site";

export const metadata = {
  title: { default: en.supportTitle, template: `%s · ${site.app}` },
  description: en.description,
};

export default function EnglishLayout({ children }) {
  return <Shell t={en}>{children}</Shell>;
}
