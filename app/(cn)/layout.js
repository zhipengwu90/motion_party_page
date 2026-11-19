import { Shell } from "../components/Shell";
import { zh } from "../content/zh";

export const metadata = {
  title: { default: zh.supportTitle, template: `%s · ${zh.app}` },
  description: zh.description,
};

export default function ChineseLayout({ children }) {
  return <Shell t={zh}>{children}</Shell>;
}
