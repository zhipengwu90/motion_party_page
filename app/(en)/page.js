import { SupportPage } from "../components/Pages";
import { alternates } from "../components/paths";
import { en } from "../content/en";

export const metadata = { title: { absolute: en.supportTitle }, alternates: alternates("/") };

export default function Support() {
  return <SupportPage t={en} />;
}
