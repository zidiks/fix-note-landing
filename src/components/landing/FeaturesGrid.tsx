'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import { Mic, Sparkles, Search, RefreshCw, Share2, MessageSquare } from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { GlassCard } from '../ui/GlassCard';

const features = [
  { key: 'voiceToText', icon: Mic },
  { key: 'aiSummary', icon: Sparkles },
  { key: 'search', icon: Search },
  { key: 'sync', icon: RefreshCw },
  { key: 'share', icon: Share2 },
  { key: 'chat', icon: MessageSquare },
] as const;

export function FeaturesGrid() {
  const t = useTranslations('features');

  return (
    <section id="features" className="py-20 md:py-32">
      <Container>
        <SectionHeading
          title={t('title')}
          description={t('subtitle')}
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.key}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard hover>
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-blue to-accent-purple flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold text-text-primary mb-2">
                    {t(`${feature.key}.title`)}
                  </h3>
                  <p className="text-text-secondary">
                    {t(`${feature.key}.desc`)}
                  </p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
