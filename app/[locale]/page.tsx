import { setRequestLocale } from 'next-intl/server';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Capabilities } from '@/components/Capabilities';
import { About } from '@/components/About';
import { Sectors } from '@/components/Sectors';
import { Products } from '@/components/Products';
import { Supply } from '@/components/Supply';
import { Quote } from '@/components/Quote';
import { Footer } from '@/components/Footer';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Capabilities />
        <About />
        <Sectors />
        <Products />
        <Supply />
        <Quote />
      </main>
      <Footer />
    </>
  );
}
