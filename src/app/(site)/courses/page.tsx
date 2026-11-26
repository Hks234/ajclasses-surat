import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { ProgrammeGrid } from "@/components/site-ui";
import { getCourses, getSettings } from "@/lib/content";
import { ready } from "@/lib/db";
import { mergeProgrammeCourses, onlyCaCma, publicCopy } from "@/lib/site-defaults";

export const metadata = { title: "Courses" };
export const dynamic = "force-dynamic";

export default async function CoursesPage() {
  await ready();
  const [loaded, settings] = await Promise.all([getCourses(), getSettings()]);
  const courses = onlyCaCma(mergeProgrammeCourses(loaded));
  return (
    <>
      <PageHero kicker="CA · CMA" title="Courses" text={publicCopy(settings.courses_intro) || "CA and CMA programmes. Fees appear on a course once it is published."} />
      <section className="bg-[#f7fafd] py-12">
        <div className="container-aj">
          <ProgrammeGrid courses={courses} />
          <div className="mt-8 text-center">
            <Link href="/shop" className="btn-orange">Buy our popular courses</Link>
          </div>
        </div>
      </section>
    </>
  );
}
