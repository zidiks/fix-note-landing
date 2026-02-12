import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { PlanCard } from '@/components/pricing/PlanCard';
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return generatePageMetadata({
    locale,
    title: messages.metadata.pricing.title,
    description: messages.metadata.pricing.description,
    path: '/pricing',
  });
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return (
    <>
      <Header />
      <main className="py-20 md:py-32">
        <Container>
          <SectionHeading
            title={messages.pricing.title}
            description={messages.pricing.subtitle}
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <PlanCard plan="free" />
            <PlanCard plan="pro" isPopular />
            <PlanCard plan="ultra" />
          </div>

          <p className="text-center text-text-secondary mt-12">
            {messages.pricing.stars}
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
