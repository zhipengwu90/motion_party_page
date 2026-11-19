import { PrivacyPage } from "../../../components/Pages";
import { alternates } from "../../../components/paths";
import { zh } from "../../../content/zh";

export const metadata = { title: zh.privacy.title, alternates: alternates("/privacy") };

export default function Privacy() {
  return <PrivacyPage t={zh} />;
}
