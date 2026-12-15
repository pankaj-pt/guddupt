import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://jobdost.in"),
  title: {
    default: "JOBDOST – Latest Government Jobs, Results & Admit Cards",
    template: "%s | JOBDOST"
  },
  description: "Find government job notifications, results, admit cards, eligibility, syllabus and application guidance in Hindi and English.",
  openGraph: {
    type: "website",
    siteName: "JOBDOST",
    title: "JOBDOST – Government Jobs & Exam Updates",
    description: "Government recruitment information and exam guidance in Hindi and English."
  },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
