import Link from "next/link";
import { BookOpen, Clock3, PenLine, Sparkles } from "lucide-react";
import { getBooks, getCourses, getFaqs, getSection, getSettings, getShopItems, getTestimonials } from "@/lib/content";
import { ready } from "@/lib/db";
import { CourseOffers } from "@/components/course-offers";
import { FaqList, ReviewRail } from "@/components/site-ui";
import { StudyPlanner } from "@/components/study-planner";
import { defaultCourses, defaultFaqs, defaultTestimonials, mergeProgrammeCourses, onlyCaCma, publicCopy } from "@/lib/site-defaults";
import { inr } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

const features = [
  { icon: PenLine, title: "Concepts in class", body: "Each topic is taught for understanding, then practised the way the exam asks it." },
  { icon: Sparkles, title: "CA and CMA only", body: "Foundation, intermediate and final for Chartered Accountancy and Cost Accountancy." },
  { icon: BookOpen, title: "Books included", body: "Every popular course is sold with printed books. The fee stays the same." },
  { icon: Clock3, title: "A plan you can start today", body: "Use the attempt planner on this page to split subjects across the week." },
];

export default async function HomePage() {
  let courses = onlyCaCma(defaultCourses);
  let shop: any[] = [];
  let books: any[] = [];
  let testimonials: any[] = defaultTestimonials.filter((item) => !/cs student/i.test(item.course_name));
  let faqs: any[] = defaultFaqs;
  let settings: Record<string, string> = {};
  let about = "";
  try {
    await ready();
    const [loadedShop, loadedBooks, loadedTestimonials, loadedFaqs, loadedSettings, loadedAbout, loadedCourses] = await Promise.all([
      getShopItems(), getBooks(), getTestimonials(), getFaqs(), getSettings(), getSection("why"), getCourses(),
    ]);
    shop = loadedShop as any[];
    courses = onlyCaCma(mergeProgrammeCourses(loadedCourses as any[]));
    books = loadedBooks as any[];
    if ((loadedTestimonials as any[]).length) testimonials = (loadedTestimonials as any[]).filter((item) => !isCsReview(item));
    if ((loadedFaqs as any[]).length) faqs = loadedFaqs as any[];
    settings = loadedSettings as Record<string, string>;
    about = publicCopy((loadedAbout as any)?.subtitle || "");
  } catch (error) {
    console.error("[aj-classes] Homepage is using built-in content while the database reconnects.", error);
  }

  const stats = [
    { value: settings.stat_years || "CA", label: "Led by Aditya Jhawar" },
    { value: settings.stat_students || "3", label: "Surat classrooms" },
    { value: String(courses.length || 6), label: "CA and CMA levels" },
    { value: settings.stat_faculty || "1", label: "Faculty team" },
  ];

  return (
    <div className="bg-[#f4f8fc] text-ink">
      <section className="relative overflow-hidden bg-gradient-to-br from-[#163a5c] via-[#2f6fa3] to-[#8ec4ea] text-white">
        <div className="mx-auto grid min-h-[460px] max-w-[1200px] items-center gap-10 px-4 py-16 lg:grid-cols-[1.15fr_.85fr] lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-100">AJ Classes · Aditya Jhawar</p>
            <h1 className="mt-3 font-display text-[42px] font-bold leading-[1.12] tracking-tight text-white sm:text-6xl">Namaste.<br />Your CA and CMA journey starts here.</h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-sky-50">{publicCopy(settings.tagline) || "Classroom coaching and an online student portal for Chartered Accountancy and Cost Accountancy, taught by Aditya Jhawar."}</p>
            <Link href="/shop" className="mt-8 inline-flex items-center rounded-md bg-white px-8 py-3 text-lg font-bold text-plum shadow-card hover:bg-sky-50">Get started</Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {stats.map((item) => (
              <article key={item.label} className="rounded-2xl bg-white/15 p-5 backdrop-blur">
                <p className="font-display text-3xl font-bold text-white">{item.value}</p>
                <p className="mt-1 text-sm text-sky-100">{item.label}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1200px] gap-6 px-4 pb-6 md:grid-cols-2 xl:grid-cols-4">
        {features.map((feature) => (
          <article key={feature.title} className="rounded-2xl bg-white p-5">
            <feature.icon className="text-purple" size={28} />
            <h2 className="mt-3 font-display text-xl font-semibold">{feature.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{feature.body}</p>
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-12">
        <h2 className="font-display text-4xl font-semibold">Our journey</h2>
        <div className="mt-3 h-1 w-16 rounded bg-sky-400" />
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-700">{about || "AJ Classes is Aditya Jhawar’s coaching institute for CA and CMA. Students learn in Surat classrooms at Parvat Patiya, Vesu and Pal, and continue in the student portal after they buy a course."}</p>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 pb-14">
        <h2 className="font-display text-4xl font-semibold">Plan your attempt</h2>
        <p className="mt-2 max-w-2xl text-slate-600">Pick a CA or CMA level, the attempt month and how many hours you can study. The week fills in from there.</p>
        <div className="mt-6"><StudyPlanner /></div>
      </section>

      <section className="bg-white py-14">
        <div className="mx-auto max-w-[1200px] px-4">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <h2 className="font-display text-4xl font-semibold">Buy our popular courses</h2>
            <Link href="/shop" className="text-sm font-semibold text-purple">View all courses</Link>
          </div>
          <CourseOffers items={shop} courses={courses} />
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-4 py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="font-display text-4xl font-semibold">Buy our popular books</h2>
          <Link href="/books" className="btn-orange">Get your books now</Link>
        </div>
        {books.length ? (
          <div className="programme-rail">
            {books.map((book) => (
              <article key={book.id} className="programme-card overflow-hidden rounded-2xl border border-sky-100 bg-white">
                {book.image_url ? <img src={book.image_url} alt="" className="h-44 w-full object-cover" /> : <div className="flex h-44 items-center justify-center bg-sky-100 font-display text-2xl font-semibold text-plum">AJ Books</div>}
                <div className="p-4">
                  <h3 className="font-display text-lg font-semibold">{book.title}</h3>
                  <p className="mt-2 font-display text-2xl font-bold">{inr(book.price_paise)}</p>
                  {book.compare_at_paise > book.price_paise ? <p className="text-sm text-slate-400 line-through">{inr(book.compare_at_paise)}</p> : null}
                  <Link href={`/checkout/book/${book.id}`} className="btn-line mt-3">Buy and ship</Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-dashed border-sky-200 bg-white p-8 text-slate-600">Printed books show up here after they are published with a price and stock.</p>
        )}
      </section>

      {testimonials.length ? (
        <section className="bg-white py-14">
          <div className="mx-auto max-w-[1200px] px-4">
            <h2 className="mb-6 font-display text-4xl font-semibold">Students on AJ Classes</h2>
            <ReviewRail items={testimonials.slice(0, 8)} />
          </div>
        </section>
      ) : null}

      <section className="mx-auto grid max-w-[1200px] gap-8 px-4 py-14 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <h2 className="font-display text-4xl font-semibold">Questions</h2>
          <p className="mt-3 text-slate-600">Fees, books, classrooms and the student portal.</p>
        </div>
        <FaqList items={faqs.map((item) => ({ ...item, question: publicCopy(item.question), answer: publicCopy(item.answer) }))} />
      </section>
    </div>
  );
}

function isCsReview(item: { course_name?: string; review_text?: string }) {
  return /\bcs\b|company secretary/i.test(`${item.course_name || ""} ${item.review_text || ""}`);
}
