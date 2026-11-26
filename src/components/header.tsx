"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown, Menu, ShoppingBag, User, X } from "lucide-react";
import { BrandLogo } from "./brand";

export function Header({ branding, bar, courses }: { branding: any; bar: any; courses: any[] }) {
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState<"classes" | "books" | null>(null);
  return (
    <header className="sticky top-0 z-40 bg-white shadow-nav">
      <div className="bg-[#1a4468] text-white">
        <div className="mx-auto flex h-10 w-full max-w-[1200px] items-center justify-between gap-5 px-4 text-[12px] font-semibold tracking-[0.14em]">
          <a href={`tel:+91${String(branding.phone || "").replace(/\D/g, "")}`} className="hover:text-sky-200">{branding.phone || "7984344294"}</a>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-sky-200">ABOUT US</Link>
            <Link href="/contact" className="hover:text-sky-200">CONTACT US</Link>
          </div>
        </div>
      </div>
      {bar ? (
        <a href={bar.href || "/enquiry"} className="block bg-sky-100 px-4 py-2 text-center text-sm font-semibold text-plum">
          {bar.message}
        </a>
      ) : null}
      <div className="mx-auto flex h-[76px] w-full max-w-[1200px] items-center justify-between gap-4 px-4">
        <Link href="/" aria-label="AJ Classes home"><BrandLogo name={branding.name} line={branding.line} logoUrl={branding.logoUrl} height={branding.logoHeight} background={branding.logoBg} /></Link>
        <nav className="hidden items-center gap-1 lg:flex">
          <div className="relative" onMouseEnter={() => setMenu("classes")} onMouseLeave={() => setMenu(null)}>
            <Link href="/shop" className="nav-link flex items-center gap-1">Classes <ChevronDown size={14} /></Link>
            {menu === "classes" ? (
              <div className="absolute left-0 top-full z-50 w-64 rounded-xl bg-white py-2 shadow-lift">
                {courses.map((course) => <Link key={course.id} href={`/courses/${course.slug}`} className="block px-4 py-2.5 text-sm font-medium text-ink hover:bg-sky-50">{course.name}</Link>)}
                <Link href="/shop" className="block border-t px-4 py-2.5 text-sm font-semibold text-purple">Buy our popular courses</Link>
              </div>
            ) : null}
          </div>
          <Link href="/test-series" className="nav-link">Test Series</Link>
          <div className="relative" onMouseEnter={() => setMenu("books")} onMouseLeave={() => setMenu(null)}>
            <Link href="/books" className="nav-link flex items-center gap-1">Books <ChevronDown size={14} /></Link>
            {menu === "books" ? (
              <div className="absolute left-0 top-full z-50 w-56 rounded-xl bg-white py-2 shadow-lift">
                <Link href="/books" className="block px-4 py-2.5 text-sm font-semibold text-ink hover:bg-sky-50">Buy our popular books</Link>
              </div>
            ) : null}
          </div>
          <Link href="/free-resources" className="nav-link">Free Resources</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/books" aria-label="Books" className="hidden rounded-full p-2 text-ink hover:bg-sky-50 sm:inline-flex"><ShoppingBag size={20} /></Link>
          <Link href="/login" aria-label="Student login" className="hidden rounded-full p-2 text-ink hover:bg-sky-50 sm:inline-flex"><User size={20} /></Link>
          <button className="rounded-full border border-slate-200 p-2 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open ? (
        <div className="space-y-1 border-t border-slate-100 px-4 py-4 lg:hidden">
          <Link href="/shop" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 font-semibold">Classes</Link>
          {courses.map((course) => <Link key={course.id} href={`/courses/${course.slug}`} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-600">{course.name}</Link>)}
          <Link href="/test-series" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 font-semibold">Test Series</Link>
          <Link href="/books" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 font-semibold">Books</Link>
          <Link href="/free-resources" onClick={() => setOpen(false)} className="block rounded-xl px-3 py-2 font-semibold">Free Resources</Link>
          <Link href="/login" onClick={() => setOpen(false)} className="btn-orange mt-2 w-full">Student login</Link>
        </div>
      ) : null}
    </header>
  );
}
