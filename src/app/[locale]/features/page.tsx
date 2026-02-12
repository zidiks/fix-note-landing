import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FeaturesGrid } from '@/components/landing/FeaturesGrid';
import { CTABanner } from '@/components/landing/CTABanner';
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return generatePageMetadata({
    locale,
    title: messages.metadata.features.title,
    description: messages.metadata.features.description,
    path: '/features',
  });
}

export default function FeaturesPage() {
  return (
    <>
      <Header />
      <main className="pt-20">
        <FeaturesGrid />
        <CTABanner />
      </main>
      <Footer />
    </>
  );
}
