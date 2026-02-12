export const CTA_LINK = 'https://t.me/fixnote_bot';
export const DOMAIN = 'fixnote.app';

export const PLANS = {
  free: {
    name: 'Free',
    icon: '📝',
    color: '#8E8E93',
    gradient: 'linear-gradient(135deg, #8E8E93 0%, #636366 100%)',
    price: { monthly: 0, yearly: 0 },
    limits: {
      summaries: 0,
      voiceMinutes: 0,
      aiChat: false,
      aiChatFast: false,
      sync: false,
      autoSync: false,
    },
  },
  pro: {
    name: 'Pro',
    icon: '⭐️',
    color: '#007AFF',
    gradient: 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
    price: { monthly: 350, yearly: 3500 },
    limits: {
      summaries: 200,
      voiceMinutes: 180,
      aiChat: true,
      aiChatFast: false,
      sync: true,
      autoSync: false,
    },
  },
  ultra: {
    name: 'Ultra',
    icon: '💎',
    color: '#AF52DE',
    gradient: 'linear-gradient(135deg, #AF52DE 0%, #FF2D55 100%)',
    price: { monthly: 800, yearly: 8000 },
    limits: {
      summaries: null, // unlimited
      voiceMinutes: null, // unlimited
      aiChat: true,
      aiChatFast: true,
      sync: true,
      autoSync: true,
    },
  },
} as const;

export type PlanType = keyof typeof PLANS;
