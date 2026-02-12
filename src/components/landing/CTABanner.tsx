'use client';

import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { CTA_LINK } from '@/lib/constants';

export function CTABanner() {
  const t = useTranslations('cta.banner');

  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-accent-blue to-accent-purple opacity-10" />
      <Container className="relative text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-text-primary mb-4">
          {t('title')}
        </h2>
        <p className="text-lg text-text-secondary mb-8 max-w-2xl mx-auto">
          {t('subtitle')}
        </p>
        <Button
          size="lg"
          onClick={() => window.open(CTA_LINK, '_blank')}
        >
          {t('button')} →
        </Button>
      </Container>
    </section>
  );
}
