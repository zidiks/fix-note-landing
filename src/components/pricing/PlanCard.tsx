'use client';

import { useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { GlassCard } from '../ui/GlassCard';
import { Button } from '../ui/Button';
import { CTA_LINK } from '@/lib/constants';

interface PlanCardProps {
  plan: 'free' | 'pro' | 'ultra';
  isPopular?: boolean;
}

export function PlanCard({ plan, isPopular = false }: PlanCardProps) {
  const t = useTranslations('pricing');

  const features = [
    plan === 'free' ? t('free.features.notes') : null,
    plan === 'free' ? t('free.features.ai') : null,
    plan === 'pro' ? t('pro.features.summaries') : null,
    plan === 'pro' ? t('pro.features.voice') : null,
    plan === 'pro' ? t('pro.features.chat') : null,
    plan === 'pro' ? t('pro.features.sync') : null,
    plan === 'ultra' ? t('ultra.features.summaries') : null,
    plan === 'ultra' ? t('ultra.features.voice') : null,
    plan === 'ultra' ? t('ultra.features.chat') : null,
    plan === 'ultra' ? t('ultra.features.sync') : null,
  ].filter(Boolean);

  return (
    <div className="relative">
      {isPopular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-accent-blue to-accent-purple text-white text-sm font-semibold px-4 py-1 rounded-full">
          {t('pro.popular')}
        </div>
      )}
      <GlassCard className={isPopular ? 'border-2 border-accent' : ''}>
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-text-primary mb-2">
            {t(`${plan}.name`)}
          </h3>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-4xl font-bold text-text-primary">
              {t(`${plan}.price`)}
            </span>
            {plan !== 'free' && (
              <span className="text-text-secondary">⭐/{t('monthly')}</span>
            )}
          </div>
        </div>

        <ul className="space-y-3 mb-6">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <Check className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <span className="text-sm text-text-secondary">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          variant={isPopular ? 'primary' : 'secondary'}
          className="w-full"
          onClick={() => window.open(CTA_LINK, '_blank')}
        >
          {t('cta')}
        </Button>
      </GlassCard>
    </div>
  );
}
