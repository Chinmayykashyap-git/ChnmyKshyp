import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { PORTFOLIO_DATA } from '@/content/portfolio';

const spaceGrotesk = localFont({
  src: '../../public/fonts/SpaceGrotesk-Variable.woff2',
  weight: '300 700',
  variable: '--font-display',
  display: 'swap',
});

const inter = localFont({
  src: '../../public/fonts/Inter-Variable.woff2',
  weight: '400 700',
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = localFont({
  src: '../../public/fonts/JetBrainsMono-Variable.woff2',
  weight: '400 600',
  variable: '--font-mono',
  display: 'swap',
});

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/ChnmyKshyp';
const siteUrl = `https://chinmayykashyap-git.github.io${basePath}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: 'Chinmay Kashyap',
  description:
    'Chinmay Kashyap — Software Engineer focused on Cloud Infrastructure, Distributed Systems, Backend Engineering, Upstream Open Source (Kestra & Jenkins), and Applied AI.',
  keywords: [
    'Chinmay Kashyap',
    'Software Engineer',
    'Cloud Infrastructure',
    'Distributed Systems',
    'Backend Systems',
    'Razor Recon',
    'Kestra plugin-looker',
    'Jenkins koji-scm-plugin',
    'TRITON x86 Kernel',
    'D.O.O.M.',
    'FinPath AI',
    'AWS GCP Kubernetes',
  ],
  authors: [{ name: 'Chinmay Kashyap', url: 'https://github.com/Chinmayykashyap-git' }],
  openGraph: {
    title: 'Chinmay Kashyap',
    description:
      'Software Engineer — Cloud Infrastructure, Distributed Systems & Applied AI.',
    url: `${siteUrl}/`,
    siteName: 'Chinmay Kashyap',
    images: [
      {
        url: `${basePath}/og-image.svg`,
        width: 1200,
        height: 630,
        alt: 'Chinmay Kashyap',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Chinmay Kashyap',
    description:
      'Software Engineer — Cloud Infrastructure, Distributed Systems & Applied AI.',
    images: [`${basePath}/og-image.svg`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: PORTFOLIO_DATA.personal.name,
    jobTitle: PORTFOLIO_DATA.personal.roleTitle,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jaipur',
      addressCountry: 'India',
    },
    email: `mailto:${PORTFOLIO_DATA.personal.email}`,
    url: `${siteUrl}/`,
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PORTFOLIO_DATA.personal.university,
    },
    sameAs: [
      PORTFOLIO_DATA.personal.links.github,
      PORTFOLIO_DATA.personal.links.linkedin,
    ],
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
