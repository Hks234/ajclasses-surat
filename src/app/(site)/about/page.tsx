import { PageHero } from "@/components/page-hero";
import { getSettings } from "@/lib/content";
import { ready } from "@/lib/db";
import { publicCopy } from "@/lib/site-defaults";
import { sanitizeHtml } from "@/lib/utils";

export const metadata = { title: "About Us" };
export const dynamic = "force-dynamic";

export default async function AboutPage() {
  await ready();
  const settings = await getSettings();
  return (
    <>
      <PageHero kicker={publicCopy(settings.about_kicker || settings.tagline) || "AJ Classes"} title={publicCopy(settings.about_title) || "About AJ Classes"} text={publicCopy(settings.brand_line) || "Aditya Jhawar Education"} />
      <section className="bg-paper py-12"><article className="container-aj prose-aj text-lg leading-8" dangerouslySetInnerHTML={{ __html: sanitizeHtml(publicCopy(settings.about_html || "")) }} /></section>
    </>
  );
}
