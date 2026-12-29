import { useTranslations } from 'next-intl';
import { company } from '@/lib/data';
import { ContactIcons } from './icons';
import { Reveal } from './ui/Reveal';
import { QuoteForm } from './QuoteForm';

export function Quote() {
  const t = useTranslations('quote');

  return (
    <section className="quote pad" id="contact">
      <div className="wrap quote-grid">
        <Reveal>
          <span className="eyebrow">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p className="sub">{t('sub')}</p>

          <div className="contact-list">
            <a className="contact-item" href={`mailto:${company.email}`}>
              <span className="ic">
                <ContactIcons.email />
              </span>
              <span>
                <b>{t('contact.email')}</b>
                <small>{t('contact.emailLabel')}</small>
              </span>
            </a>
            <a className="contact-item" href={`mailto:${company.directEmail}`}>
              <span className="ic">
                <ContactIcons.email />
              </span>
              <span>
                <b>{t('contact.direct')}</b>
                <small>{t('contact.directLabel')}</small>
              </span>
            </a>
            <div className="contact-item">
              <span className="ic">
                <ContactIcons.location />
              </span>
              <span>
                <b>{t('contact.location')}</b>
                <small>{t('contact.locationLabel')}</small>
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <QuoteForm />
        </Reveal>
      </div>
    </section>
  );
}
