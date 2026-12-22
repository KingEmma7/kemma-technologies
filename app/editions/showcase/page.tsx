import { redirect } from "next/navigation";
import ShowcaseHome from "@/components/editions/showcase/ShowcaseHome";
import { getEdition } from "@/lib/editions";
import { pageMetadata } from "@/lib/seo";

const showcase = getEdition("showcase");

export const metadata = pageMetadata({
  title: `${showcase.name} · Edition ${showcase.number}`,
  description: showcase.summary,
  path: showcase.href,
});

export default function ShowcasePage() {
  if (showcase.status === "default") redirect("/");
  return <ShowcaseHome />;
}
