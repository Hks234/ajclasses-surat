"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { inr } from "@/lib/utils";

export function CourseOffers({ items, courses, layout = "rail" }: { items: any[]; courses: any[]; layout?: "rail" | "grid" }) {
  const [courseId, setCourseId] = useState("all");
  const visible = useMemo(() => (courseId === "all" ? items : items.filter((item) => item.course_id === courseId)), [courseId, items]);
  const chips = courses.filter((course) => items.some((item) => item.course_id === course.id));
  return (
    <div>
      <div className="mb-6 flex gap-2 overflow-x-auto pb-2">
        <FilterChip active={courseId === "all"} onClick={() => setCourseId("all")}>All</FilterChip>
        {chips.map((course) => (
          <FilterChip key={course.id} active={courseId === course.id} onClick={() => setCourseId(course.id)}>{course.name}</FilterChip>
        ))}
      </div>
      {visible.length ? (
        <div className={layout === "grid" ? "grid gap-5 md:grid-cols-2 xl:grid-cols-3" : "programme-rail"}>
          {visible.map((item) => <CourseCard key={item.id} item={item} wide={layout === "rail"} />)}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-sky-200 bg-white p-8 text-center">
          <p className="font-semibold text-ink">Popular courses appear here once a CA or CMA course is published with a fee.</p>
          <Link href="/enquiry" className="btn-orange mt-4">Enquire for the next course</Link>
        </div>
      )}
    </div>
  );
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} className={active ? "shrink-0 rounded-full border border-purple bg-white px-4 py-1.5 text-sm font-semibold text-purple shadow-sm" : "shrink-0 rounded-full px-4 py-1.5 text-sm font-medium text-slate-500 hover:text-purple"}>
      {children}
    </button>
  );
}

function CourseCard({ item, wide }: { item: any; wide: boolean }) {
  const price = Number(item.price_paise || 0);
  const compare = Number(item.compare_at_paise || 0);
  const off = compare > price && price > 0 ? Math.round((1 - price / compare) * 100) : 0;
  const href = price > 0 ? `/checkout/batch/${item.id}` : `/courses/${item.course_slug}`;
  return (
    <Link href={href} className={`block overflow-hidden rounded-2xl border border-sky-100 bg-white shadow-card transition hover:-translate-y-1 ${wide ? "programme-card" : ""}`}>
      <div className="relative h-40 bg-gradient-to-br from-sky-100 to-sky-200" style={item.thumbnail ? { backgroundImage: `linear-gradient(to top, rgb(26 68 104 / 0.28), transparent), url(${item.thumbnail})`, backgroundSize: "cover", backgroundPosition: "center" } : undefined}>
        <span className="absolute left-3 top-3 rounded bg-white/90 px-2 py-1 text-[11px] font-bold uppercase tracking-wide text-plum">{item.start_date ? item.start_date : item.category_name || "CA · CMA"}</span>
      </div>
      <div className="p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-purple">{item.course_name}</p>
        <h3 className="mt-1 font-display text-lg font-semibold leading-6 text-ink">{item.name}</h3>
        <p className="mt-2 text-xs font-semibold text-slate-500">Books included</p>
        <div className="mt-3">
          {off > 0 ? <p className="text-xs font-bold text-emerald-600">{off.toFixed(2)}% off</p> : null}
          <p className="font-display text-2xl font-bold text-ink">{price > 0 ? inr(price) : "Enquire"}</p>
          {compare > price ? <p className="text-sm text-slate-400 line-through">{inr(compare)}</p> : null}
        </div>
      </div>
    </Link>
  );
}
