'use client';

import { usePathname, useRouter } from '@/i18n/routing';
import { useParams } from 'next/navigation';
import { clsx } from 'clsx';

export function LocaleSwitcher() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useParams();
  const currentLocale = params.locale as string;

  const switchLocale = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
  };

  return (
    <div className="flex items-center gap-1 p-1 rounded-lg bg-bg-secondary">
      <button
        onClick={() => switchLocale('ru')}
        className={clsx(
          'px-3 py-1 rounded text-sm font-medium transition-colors',
          currentLocale === 'ru'
            ? 'bg-accent text-white'
            : 'text-text-secondary hover:text-text-primary'
        )}
      >
        RU
      </button>
      <button
        onClick={() => switchLocale('en')}
        className={clsx(
          'px-3 py-1 rounded text-sm font-medium transition-colors',
          currentLocale === 'en'
            ? 'bg-accent text-white'
            : 'text-text-secondary hover:text-text-primary'
        )}
      >
        EN
      </button>
    </div>
  );
}
