'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { GradientText } from '../ui/GradientText';
import { CTA_LINK } from '@/lib/constants';

export function HeroSection() {
  const t = useTranslations('hero');

  return (
    <section className="relative overflow-hidden py-20 md:py-32">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent-blue/10 via-accent-purple/10 to-transparent" />

      <Container className="relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <GradientText as="span">{t('title')}</GradientText>
          </h1>

          <p className="text-lg md:text-xl text-text-secondary mb-8 max-w-2xl mx-auto">
            {t('subtitle')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={() => window.open(CTA_LINK, '_blank')}
            >
              {t('cta')} →
            </Button>
            <Button
              size="lg"
              variant="secondary"
              onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('ctaSecondary')}
            </Button>
          </div>
        </motion.div>

        {/* Animated mockup placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-16 max-w-3xl mx-auto"
        >
          <div className="aspect-video rounded-2xl glass-card flex items-center justify-center">
            <p className="text-text-tertiary">
              📱 App mockup placeholder
            </p>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
