import { useTranslations } from 'next-intl';
import { capabilities } from '@/lib/data';

export function Capabilities() {
  const t = useTranslations('capabilities');

  return (
    <section className="capabilities" aria-label={t('label')}>
      <div className="wrap">
        <div className="cap-grid">
          {capabilities.map((item) => (
            <article className="cap" key={item.id}>
              <h2>{t(`items.${item.id}.title`)}</h2>
              <p>{t(`items.${item.id}.desc`)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
