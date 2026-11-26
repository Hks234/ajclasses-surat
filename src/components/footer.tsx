import Link from "next/link";
import { BrandLogo } from "./brand";

export function Footer({ branding, courses, branches }: { branding: any; courses: any[]; branches: any[] }) {
  const socials = [
    ["YouTube", branding.youtube],
    ["WhatsApp", branding.whatsapp ? `https://wa.me/${String(branding.whatsapp).replace(/\D/g, "")}` : ""],
    ["LinkedIn", branding.linkedin],
    ["Instagram", branding.instagram],
    ["Facebook", branding.facebook],
  ].filter((item) => item[1]);
  return (
    <footer className="bg-black text-white">
      <div className="mx-auto grid max-w-[1200px] gap-10 px-4 py-14 md:grid-cols-[1.1fr_.8fr_1.1fr]">
        <div>
          <div className="inline-block rounded-full bg-white px-4 py-3"><BrandLogo name={branding.name} line={branding.line} logoUrl={branding.logoLight || branding.logoUrl} height={48} /></div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">{branding.footer}</p>
        </div>
        <div>
          <p className="font-display text-lg font-semibold">Quick links</p>
          <div className="mt-3 space-y-2 text-sm text-sky-200">
            {courses.map((course) => <Link key={course.id} className="block hover:text-white" href={`/courses/${course.slug}`}>{course.name}</Link>)}
            <Link className="block hover:text-white" href="/shop">Buy our popular courses</Link>
            <Link className="block hover:text-white" href="/books">Buy our popular books</Link>
            <Link className="block hover:text-white" href="/test-series">Test Series</Link>
            <Link className="block hover:text-white" href="/free-resources">Free Resources</Link>
            <Link className="block hover:text-white" href="/privacy-policy">Privacy Policy</Link>
            <Link className="block hover:text-white" href="/terms-and-conditions">Terms & Conditions</Link>
            <Link className="block hover:text-white" href="/refund-policy">Refund Policy</Link>
          </div>
        </div>
        <div>
          <p className="font-display text-lg font-semibold">Contact us</p>
          <div className="mt-3 space-y-3 text-sm text-white/80">
            {branches.map((branch) => (
              <p key={branch.id}>
                <span className="block font-semibold text-white">{branch.name}</span>
                <a className="text-sky-200" href={`tel:+91${String(branch.phone || "").replace(/\D/g, "")}`}>{branch.phone}</a>
              </p>
            ))}
            <a className="block text-sky-200" href={`mailto:${branding.email}`}>{branding.email}</a>
            {socials.length ? <div className="flex flex-wrap gap-3 pt-2">{socials.map(([label, href]) => <a key={label} href={href} className="text-sky-200 hover:text-white">{label}</a>)}</div> : null}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">© {new Date().getFullYear()} AJ Classes · Aditya Jhawar Education</div>
    </footer>
  );
}
