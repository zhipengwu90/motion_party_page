import { PrivacyPage } from "../../components/Pages";
import { alternates } from "../../components/paths";
import { en } from "../../content/en";

export const metadata = { title: en.privacy.title, alternates: alternates("/privacy") };

export default function Privacy() {
  return <PrivacyPage t={en} />;
}
