'use client';

import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';

export default function NotFound() {
  const t = useTranslations('notFound');

  return (
    <main className="not-found">
      <span className="eyebrow">{t('eyebrow')}</span>
      <h1>{t('title')}</h1>
      <p>{t('body')}</p>
      <Link href="/" className="btn btn-gold">
        {t('home')} <span className="arrow">→</span>
      </Link>
    </main>
  );
}
