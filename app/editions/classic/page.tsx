import { redirect } from "next/navigation";
import ClassicHome from "@/components/editions/classic/ClassicHome";
import { getEdition } from "@/lib/editions";
import { pageMetadata } from "@/lib/seo";

const classic = getEdition("classic");

export const metadata = pageMetadata({
  title: `${classic.name} · Edition ${classic.number}`,
  description: classic.summary,
  path: classic.href,
});

export default function ClassicPage() {
  if (classic.status === "default") redirect("/");
  return <ClassicHome />;
}
