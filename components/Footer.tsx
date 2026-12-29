import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { company } from '@/lib/data';

const exploreLinks = [
  { href: '#about', key: 'about' },
  { href: '#sectors', key: 'sectors' },
  { href: '#products', key: 'forage' },
  { href: '#supply', key: 'supply' },
] as const;

export function Footer() {
  const t = useTranslations('footer');
  const tNav = useTranslations('nav');
  const tQuote = useTranslations('quote.contact');
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-top">
          <div className="foot-brand">
            <Image
              src="/brand/lockup-light.png"
              alt="Prairies Fodder Trading — سهول"
              width={168}
              height={148}
              className="foot-logo"
            />
            <p>{t('tagline')}</p>
            <p className="foot-legal">{t('legal')}</p>
          </div>

          <div className="foot-cols">
            <div className="foot-col">
              <h4>{t('exploreHeading')}</h4>
              {exploreLinks.map((link) => (
                <a key={link.key} href={link.href}>
                  {tNav(link.key)}
                </a>
              ))}
            </div>
            <div className="foot-col">
              <h4>{t('contactHeading')}</h4>
              <a href={`mailto:${company.email}`}>{tQuote('email')}</a>
              <a href={`mailto:${company.directEmail}`}>{tQuote('direct')}</a>
              <span>{t('locationShort')}</span>
            </div>
          </div>
        </div>

        <div className="foot-bottom">
          <span>
            © {year} {t('legal')} · <span lang="ar">سهول</span>. {t('rights')}
          </span>
          <span>{company.domain}</span>
        </div>
      </div>
    </footer>
  );
}
