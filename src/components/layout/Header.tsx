'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Menu, X } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { ThemeToggle } from '../ui/ThemeToggle';
import { LocaleSwitcher } from './LocaleSwitcher';
import { Link } from '@/i18n/routing';
import { CTA_LINK } from '@/lib/constants';

export function Header() {
  const t = useTranslations('nav');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-separator bg-bg-primary/80 backdrop-blur-xl">
      <Container>
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="text-xl font-bold text-text-primary">
            FixNote
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              {t('home')}
            </Link>
            <Link href="/features" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              {t('features')}
            </Link>
            <Link href="/pricing" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              {t('pricing')}
            </Link>
            <Link href="/blog" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              {t('blog')}
            </Link>
            <Link href="/about" className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
              {t('about')}
            </Link>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-3">
              <LocaleSwitcher />
              <ThemeToggle />
              <Button
                size="sm"
                onClick={() => window.open(CTA_LINK, '_blank')}
              >
                Telegram
              </Button>
            </div>

            {/* Mobile menu button */}
            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-text-primary" />
              ) : (
                <Menu className="w-6 h-6 text-text-primary" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-separator">
            <nav className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-sm font-medium text-text-secondary hover:text-text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('home')}
              </Link>
              <Link
                href="/features"
                className="text-sm font-medium text-text-secondary hover:text-text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('features')}
              </Link>
              <Link
                href="/pricing"
                className="text-sm font-medium text-text-secondary hover:text-text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('pricing')}
              </Link>
              <Link
                href="/blog"
                className="text-sm font-medium text-text-secondary hover:text-text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('blog')}
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-text-secondary hover:text-text-primary"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('about')}
              </Link>
              <div className="flex items-center gap-3 pt-2">
                <LocaleSwitcher />
                <ThemeToggle />
              </div>
              <Button
                size="sm"
                onClick={() => {
                  window.open(CTA_LINK, '_blank');
                  setMobileMenuOpen(false);
                }}
              >
                Telegram
              </Button>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
