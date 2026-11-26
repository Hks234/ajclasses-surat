import { PageHero } from "@/components/page-hero";
import { CourseOffers } from "@/components/course-offers";
import { getCourses, getShopItems } from "@/lib/content";
import { ready } from "@/lib/db";
import { mergeProgrammeCourses, onlyCaCma } from "@/lib/site-defaults";

export const metadata = { title: "Popular courses" };
export const dynamic = "force-dynamic";

export default async function ShopPage() {
  await ready();
  const [items, courses] = await Promise.all([getShopItems(), getCourses()]);
  return (
    <>
      <PageHero kicker="Classes" title="Buy our popular courses" text="CA and CMA courses, each sold with printed books at one fee." />
      <section className="bg-[#f7fafd] py-12">
        <div className="container-aj">
          <CourseOffers items={onlyCaCma(items)} courses={onlyCaCma(mergeProgrammeCourses(courses))} layout="grid" />
        </div>
      </section>
    </>
  );
}
