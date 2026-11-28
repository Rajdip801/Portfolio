import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/LenisProvider";

export const metadata: Metadata = {
  title: "Rajdip Ghosh | Full-Stack Technical Lead & Web Operations Architect",
  description:
    "Award-winning portfolio of Rajdip Ghosh: Technical Lead specializing in Next.js, Python automation pipelines, sub-1.2s Core Web Vitals remediation, and enterprise cloud operations.",
  authors: [{ name: "Rajdip Ghosh" }],
  keywords: [
    "Rajdip Ghosh",
    "Technical Lead",
    "Next.js App Router",
    "Python Automation",
    "Core Web Vitals",
    "Full-Stack Architect",
  ],
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://rajdipghosh.dev/#person",
      name: "Rajdip Ghosh",
      jobTitle: "Technical Lead & Point of Contact (POC)",
      worksFor: {
        "@type": "Organization",
        name: "IB Arts Pvt. Ltd.",
        alternateName: "JHSEO Agency, USA",
      },
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "Sister Nivedita University",
          award: "Master of Computer Applications (MCA)",
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Siliguri Institute of Technology",
          award: "Bachelor of Computer Applications (BCA)",
        },
      ],
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          name: "Deloitte Data Analytics & Technology Certification",
          issuedBy: {
            "@type": "Organization",
            name: "Deloitte",
          },
          validFrom: "2025-06-01",
        },
      ],
      knowsAbout: [
        "Full-Stack Architecture",
        "Next.js App Router",
        "Python Lead Automation",
        "Core Web Vitals Remediation",
        "Make.com Webhook Pipelines",
        "Three.js & WebGL",
        "High-Concurrency API Design",
        "Sub-Second LCP Performance",
      ],
      description:
        "Technical Lead orchestrating 50+ enterprise client accounts, sub-1.2s LCP site speed overhauls, and fault-tolerant automation pipelines.",
    },
    {
      "@type": "WebSite",
      "@id": "https://rajdipghosh.dev/#website",
      url: "https://rajdipghosh.dev",
      name: "Rajdip Ghosh Engineering Portfolio",
      publisher: {
        "@id": "https://rajdipghosh.dev/#person",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth selection:bg-cyan-500/30 selection:text-cyan-200">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:ital,wght@0,300;0,400;0,500;0,700;1,400&family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-obsidian text-slate-200 font-sans antialiased overflow-x-hidden">
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
