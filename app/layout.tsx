import type {Metadata} from 'next';
import {
  Playfair_Display,
  Plus_Jakarta_Sans,
  Cairo,
  Amiri,
} from 'next/font/google';
import './globals.css';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-playfair',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-jakarta',
  display: 'swap',
});

const cairo = Cairo({
  subsets: ['arabic', 'latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-cairo',
  display: 'swap',
});

const amiri = Amiri({
  subsets: ['arabic', 'latin'],
  weight: ['400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-amiri',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SmileAura Dental Clinic — Your Perfect Smile, Our Priority',
  description:
    'Advanced aesthetic and modern dental care in a serene clinical setting for a healthier, more confident smile.',
  openGraph: {
    title: 'SmileAura Dental Clinic — Your Perfect Smile, Our Priority',
    description:
      'Advanced aesthetic and modern dental care in a serene clinical setting for a healthier, more confident smile.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SmileAura Dental Clinic — Your Perfect Smile, Our Priority',
    description:
      'Advanced aesthetic and modern dental care in a serene clinical setting for a healthier, more confident smile.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${cairo.variable} ${amiri.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans antialiased bg-[#EEF4F1] text-[#142621] selection:bg-[#148367]/15 selection:text-[#148367]"
      >
        {children}
      </body>
    </html>
  );
}
