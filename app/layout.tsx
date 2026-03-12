import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mathsy Classes – Master Mathematics with Smart Practice",
  description: "A professional coaching institute platform with smart question practice, tutor management, and analytics.",
  keywords: "math coaching, online practice, tutor, mathematics, students",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet" />
        {/* MathJax */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.MathJax = {
                tex: { inlineMath: [['$', '$'], ['\\\\(', '\\\\)']], displayMath: [['$$','$$'],['\\\\[','\\\\]']] },
                options: { skipHtmlTags: ['script','noscript','style','textarea','pre'] },
                startup: { typeset: false }
              };
            `,
          }}
        />
        <script
          id="MathJax-script"
          async
          src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
