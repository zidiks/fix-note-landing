import { Metadata } from 'next';
import { DOMAIN } from './constants';

interface GenerateMetadataParams {
  locale: string;
  title: string;
  description: string;
  path?: string;
}

export function generatePageMetadata({
  locale,
  title,
  description,
  path = '',
}: GenerateMetadataParams): Metadata {
  const url = `https://${DOMAIN}/${locale}${path}`;
  const ogImage = `/images/og-image-${locale}.png`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        ru: `https://${DOMAIN}/ru${path}`,
        en: `https://${DOMAIN}/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: 'FixNote',
      images: [ogImage],
      locale: locale === 'ru' ? 'ru_RU' : 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}
