import Link from "next/link";
import { getSession } from "@/lib/auth";
import { getFreeResources } from "@/lib/content";
import { ready } from "@/lib/db";
import { isCsProgramme } from "@/lib/site-defaults";

export const metadata = { title: "Free Resources" };
export const dynamic = "force-dynamic";

function hrefFor(item: { id: string; file_path?: string }) {
  const path = String(item.file_path || "");
  if (path.startsWith("http") || path.startsWith("/")) return path;
  return `/api/student?material=${item.id}`;
}

export default async function FreeResourcesPage() {
  await ready();
  const session = await getSession();
  const signedIn = session?.role === "student" || session?.role === "admin";
  const resources = signedIn ? (await getFreeResources()).filter((item) => !isCsProgramme(item)) : [];
  return (
    <section className="bg-[#f7fafd] py-20">
      <div className="container-aj">
        {!signedIn ? (
          <article className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow-lift">
            <h1 className="font-display text-2xl font-semibold text-ink">Not logged in</h1>
            <p className="mt-2 text-sm leading-6 text-slate-600">You&apos;re not logged in. Please login to continue.</p>
            <Link href="/login?next=/free-resources" className="btn-orange mt-6">Login now</Link>
          </article>
        ) : (
          <div>
            <h1 className="font-display text-4xl font-semibold text-ink">Free resources</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Notes published as free resources for signed-in CA and CMA students.</p>
            <div className="mt-8 grid gap-4 md:grid-cols-2">
              {resources.length ? resources.map((item) => (
                <article key={item.id} className="rounded-2xl border border-sky-100 bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-wide text-purple">{item.course_name || "AJ Classes"}</p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-ink">{item.title}</h2>
                  <a href={hrefFor(item)} className="btn-orange mt-4">{Number(item.allow_download) ? "Download" : "Open"}</a>
                </article>
              )) : (
                <p className="rounded-2xl bg-white p-6 text-slate-600 md:col-span-2">No free resources are published yet. Mark a note as a free resource from the admin panel and it will show here after login.</p>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
