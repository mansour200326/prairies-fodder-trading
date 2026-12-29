'use client';

import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname, useRouter } from '@/i18n/navigation';
import { useLocale } from 'next-intl';
import { GlobeIcon, MenuIcon, CloseIcon } from './icons';
import { BrandMark } from './BrandMark';

const navItems = [
  { href: '#about', key: 'about' },
  { href: '#sectors', key: 'sectors' },
  { href: '#products', key: 'forage' },
  { href: '#supply', key: 'supply' },
  { href: '#contact', key: 'contact' },
] as const;

export function Header() {
  const t = useTranslations('nav');
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  const switchLanguage = () => {
    const next = locale === 'en' ? 'ar' : 'en';
    router.replace(pathname, { locale: next });
  };

  const tone = scrolled || menuOpen ? 'dark' : 'light';

  return (
    <header
      className={['site-header', scrolled && 'scrolled', menuOpen && 'menu-open']
        .filter(Boolean)
        .join(' ')}
    >
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <div className="wrap nav">
        <Link href="/" className="brand" aria-label={t('home')}>
          <BrandMark tone={tone} compact />
        </Link>

        <nav
          className={['nav-links', menuOpen && 'open'].filter(Boolean).join(' ')}
          id="navlinks"
          aria-label="Primary"
        >
          {navItems.map((item) => (
            <a
              key={item.key}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {t(item.key)}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-gold nav-cta-mobile"
            onClick={() => setMenuOpen(false)}
          >
            {t('requestQuote')}
          </a>
        </nav>

        <div className="nav-right">
          <button
            className="lang"
            onClick={switchLanguage}
            aria-label={t('switchLanguage')}
            lang={locale === 'en' ? 'ar' : 'en'}
          >
            <GlobeIcon width={15} height={15} />
            <span>{t('langLabel')}</span>
          </button>
          <a href="#contact" className="btn btn-gold nav-cta">
            {t('requestQuote')}
          </a>
          <button
            className="menu-toggle"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={t('menu')}
            aria-expanded={menuOpen}
            aria-controls="navlinks"
          >
            {menuOpen ? (
              <CloseIcon width={26} height={26} />
            ) : (
              <MenuIcon width={26} height={26} />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
