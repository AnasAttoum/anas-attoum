import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { Analytics } from "@vercel/analytics/next";
import { notFound } from 'next/navigation';
import { ThemeProvider } from 'next-themes';
import { routing } from '@/lib/localization/routing';
import { getTranslations, setRequestLocale } from 'next-intl/server';

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "metadata",
  });

  const baseUrl = "https://www.anas-attoum.com";

  return {
    title: {
      template: "%s | Anas Attoum",
      default: "Anas Attoum — Software Engineer",
    },

    description: t("description"),

    alternates: {
      canonical: `${baseUrl}/${locale}`,
      languages: {
        de: `${baseUrl}/de`,
        en: `${baseUrl}/en`,
      },
    },

    robots: {
      index: true,
      follow: true,
    },

    authors: [{ name: "Anas Attoum" }],
    creator: "Anas Attoum",
    publisher: "Anas Attoum",

    openGraph: {
      type: "website",
      siteName: "Anas Attoum",
      title: "Anas Attoum — Software Engineer",
      description: t("description"),
      url: `${baseUrl}/${locale}`,
      locale: locale === "de" ? "de_DE" : "en_US",
      images: [
        {
          url: "https://www.anas-attoum.com/anas-attoum-logo.gif",
          width: 1200,
          height: 630,
          alt: "Anas Attoum — Software Engineer",
        },
      ],
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <NextIntlClientProvider>
      <ThemeProvider
        attribute="data-theme"
        defaultTheme="system"
        enableSystem
      >
        <Analytics />
        {children}
      </ThemeProvider>
    </NextIntlClientProvider>
  )
}