import type { Metadata } from "next";
import { Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { ready } from "@/lib/db";
import { getBranding, getSettings } from "@/lib/content";
import { publicCopy } from "@/lib/site-defaults";
import { pageUrl } from "@/lib/utils";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  try {
    await ready();
    const settings = await getSettings();
    const branding = await getBranding();
    return {
      metadataBase: new URL(pageUrl()),
      title: { default: publicCopy(settings.seo_title) || "AJ Classes | CA and CMA Coaching", template: "%s · AJ Classes" },
      description: publicCopy(settings.seo_description) || "CA and CMA coaching by Aditya Jhawar, with printed books included in every course.",
      icons: { icon: branding.favicon || "/icon.svg" },
      openGraph: { title: publicCopy(settings.seo_title) || "AJ Classes | CA and CMA Coaching", description: publicCopy(settings.seo_description), url: pageUrl(), siteName: "AJ Classes", type: "website" },
      alternates: { canonical: pageUrl() },
    };
  } catch {
    return { title: "AJ Classes", description: "AJ Classes" };
  }
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const theme = {
    plum: "#1E4E78",
    purple: "#3B82C4",
    orange: "#4C97D8",
    plumRgb: "30 78 120",
    purpleRgb: "59 130 196",
    orangeRgb: "76 151 216",
  };
  try {
    await ready();
  } catch {}
  return (
    <html lang="en" className={`${poppins.variable} ${montserrat.variable}`} data-scroll-behavior="smooth">
      <body
        className={`${montserrat.className} ${poppins.variable} antialiased`}
        style={{
          ["--plum" as string]: theme.plum,
          ["--purple" as string]: theme.purple,
          ["--orange" as string]: theme.orange,
          ["--plum-rgb" as string]: theme.plumRgb,
          ["--purple-rgb" as string]: theme.purpleRgb,
          ["--orange-rgb" as string]: theme.orangeRgb,
        }}
      >
        {children}
      </body>
    </html>
  );
}
