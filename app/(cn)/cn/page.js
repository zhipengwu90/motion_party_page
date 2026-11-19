import { SupportPage } from "../../components/Pages";
import { alternates } from "../../components/paths";
import { zh } from "../../content/zh";

export const metadata = { title: { absolute: zh.supportTitle }, alternates: alternates("/") };

export default function Support() {
  return <SupportPage t={zh} />;
}
