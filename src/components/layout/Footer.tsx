import { useTranslations } from 'next-intl';
import { Container } from '../ui/Container';
import { Link } from '@/i18n/routing';

export function Footer() {
  const t = useTranslations();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-separator bg-bg-secondary">
      <Container>
        <div className="py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Product */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">
              {t('footer.product')}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/features" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  {t('nav.features')}
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  {t('nav.pricing')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">
              {t('footer.resources')}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link href="/blog" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  {t('nav.blog')}
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  {t('nav.about')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">
              {t('footer.legal')}
            </h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  {t('footer.privacy')}
                </a>
              </li>
              <li>
                <a href="#" className="text-sm text-text-secondary hover:text-text-primary transition-colors">
                  {t('footer.terms')}
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-semibold text-text-primary mb-4">
              {t('footer.social')}
            </h3>
            <ul className="space-y-2">
              <li>
                <a
                  href="https://t.me/fixnote_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-text-secondary hover:text-text-primary transition-colors"
                >
                  Telegram
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-separator">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-text-secondary">
              © {currentYear} FixNote. {t('footer.allRightsReserved')}.
            </p>
            <p className="text-xl font-bold text-text-primary">FixNote</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
