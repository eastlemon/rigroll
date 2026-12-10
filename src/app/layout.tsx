import type { Metadata } from "next";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TITLE =
  "RigRoll — интеграции, автоматизация и сайты для малого бизнеса";
const DESCRIPTION =
  "Интеграции с маркетплейсами, автоматизация рутинных процессов, веб-приложения и сайты для ИП и малого бизнеса. Вы получаете готовый результат, а не просто код.";
const OG_DESCRIPTION =
  "Интеграции с Ozon и Wildberries, автоматизация, дашборды и сайты под ключ для ИП и малого бизнеса.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: `%s — ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "интеграция маркетплейс",
    "автоматизация бизнеса",
    "дашборд для ИП",
    "сайт для малого бизнеса",
    "интеграция Ozon",
    "интеграция Wildberries",
    "автоматизация процессов",
    "веб-приложение под ключ",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: "/",
    siteName: SITE_NAME,
    title: TITLE,
    description: OG_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: OG_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className="bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
