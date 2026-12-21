import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Kaltoum Elmounjid — Full-Stack & Agentic AI Engineer',
  description:
    'Combining 1337 (42 Network) computer science rigor with modern web architectures to craft resilient backend systems, warm minimalist interfaces, and multi-agent LLM workflows.',
};

const themeInitScript = `
  (function () {
    try {
      if (localStorage.getItem('kelmounj_blush_theme') === 'dark') {
        document.documentElement.classList.add('dark-theme');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  );
}
