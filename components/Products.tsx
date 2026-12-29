import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { products } from '@/lib/data';
import { Reveal } from './ui/Reveal';

export function Products() {
  const t = useTranslations('products');

  return (
    <section className="products pad" id="products">
      <div className="wrap">
        <Reveal className="sec-head">
          <span className="eyebrow">{t('eyebrow')}</span>
          <h2>{t('title')}</h2>
          <p>{t('intro')}</p>
        </Reveal>

        <div className="prod-grid">
          {products.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 0.07}>
              <article className="prod">
                <div className="prod-photo">
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                  />
                </div>
                <div className="prod-body">
                  <h3>{product.name}</h3>
                  <div className="ar" lang="ar">
                    {product.arabicName}
                  </div>
                  <p>{t(`items.${product.id}.desc`)}</p>
                  <div className="prod-meta">
                    <span>{t(`items.${product.id}.form`)}</span>
                    <a href="#contact">{t('enquire')}</a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
