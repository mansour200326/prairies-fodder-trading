import Image from 'next/image';

type BrandMarkProps = {
  tone?: 'dark' | 'light';
  compact?: boolean;
};

export function BrandMark({ tone = 'dark', compact = false }: BrandMarkProps) {
  const crest =
    tone === 'light' ? '/brand/crest-light.png' : '/brand/crest.png';

  return (
    <span className={`brand-mark brand-mark-${tone}${compact ? ' compact' : ''}`}>
      <Image
        src={crest}
        alt=""
        width={compact ? 46 : 58}
        height={compact ? 30 : 37}
        className="brand-crest"
        priority
      />
      <span className="brand-type">
        <strong>PRAIRIES</strong>
        <small>
          Fodder Trading
          <span aria-hidden="true"> · </span>
          <span lang="ar">سهول</span>
        </small>
      </span>
    </span>
  );
}
