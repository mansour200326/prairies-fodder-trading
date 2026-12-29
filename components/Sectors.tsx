import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { sectors } from '@/lib/data';
import { Reveal } from './ui/Reveal';

export function Sectors() {
  const t = useTranslations('sectors');

  return (
    <section className="sectors pad" id="sectors">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p>{t('intro')}</p>
        </Reveal>

        <div className="sector-grid">
          {sectors.map((sector, i) => (
            <Reveal
              key={sector.id}
              delay={(i % 3) * 0.07}
              className={i === 0 ? 'sector-card featured' : 'sector-card'}
            >
              <article>
                <div className="sector-photo">
                  <Image
                    src={sector.image}
                    alt={sector.imageAlt}
                    fill
                    sizes={
                      i === 0
                        ? '(max-width: 900px) 100vw, 58vw'
                        : '(max-width: 900px) 100vw, 28vw'
                    }
                  />
                </div>
                <div className="sector-copy">
                  <span className="sector-index">0{i + 1}</span>
                  <h3>{t(`items.${sector.id}.name`)}</h3>
                  <p>{t(`items.${sector.id}.desc`)}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
