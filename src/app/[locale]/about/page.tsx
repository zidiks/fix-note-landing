import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { FAQAccordion } from '@/components/about/FAQAccordion';
import { generatePageMetadata } from '@/lib/metadata';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  return generatePageMetadata({
    locale,
    title: messages.metadata.about.title,
    description: messages.metadata.about.description,
    path: '/about',
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;

  const faqItems = [
    { question: messages.faq.q1.q, answer: messages.faq.q1.a },
    { question: messages.faq.q2.q, answer: messages.faq.q2.a },
    { question: messages.faq.q3.q, answer: messages.faq.q3.a },
    { question: messages.faq.q4.q, answer: messages.faq.q4.a },
    { question: messages.faq.q5.q, answer: messages.faq.q5.a },
    { question: messages.faq.q6.q, answer: messages.faq.q6.a },
  ];

  return (
    <>
      <Header />
      <main className="py-20 md:py-32">
        <Container>
          <SectionHeading
            title={messages.about.title}
            className="mb-16"
          />

          <div className="max-w-3xl mx-auto mb-16">
            <h3 className="text-2xl font-semibold text-text-primary mb-4">
              {messages.about.mission}
            </h3>
            <p className="text-lg text-text-secondary leading-relaxed">
              {messages.about.missionText}
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <h3 className="text-2xl font-semibold text-text-primary mb-6">
              {messages.about.faq}
            </h3>
            <FAQAccordion items={faqItems} />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
