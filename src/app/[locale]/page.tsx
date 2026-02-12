import { useTranslations } from 'next-intl';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/landing/HeroSection';
import { FeaturesGrid } from '@/components/landing/FeaturesGrid';
import { CTABanner } from '@/components/landing/CTABanner';
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;

  // Import messages to get translations for metadata
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return generatePageMetadata({
    locale,
    title: messages.metadata.home.title,
    description: messages.metadata.home.description,
    path: '',
  });
}

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <FeaturesGrid />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
