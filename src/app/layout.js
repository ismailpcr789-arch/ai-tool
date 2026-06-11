import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'AI Tools Hub — Discover the Best AI Tools in 2026',
  description:
    'Explore 50+ curated AI tools across 8 categories. Find the perfect AI solution for writing, image generation, video, coding, productivity, research, marketing, and more.',
  keywords: 'AI tools, artificial intelligence, ChatGPT, Midjourney, AI directory, AI software, machine learning tools',
  openGraph: {
    title: 'AI Tools Hub — Discover the Best AI Tools in 2026',
    description:
      'Your curated directory of the best AI tools and platforms. Compare and find the perfect AI solution for your needs.',
    type: 'website',
    locale: 'en_US',
    siteName: 'AI Tools Hub',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Tools Hub — Discover the Best AI Tools',
    description:
      'Explore 50+ curated AI tools across 8 categories. Find the perfect AI solution for your workflow.',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
