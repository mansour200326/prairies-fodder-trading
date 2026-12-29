import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const alt =
  'Prairies Fodder Trading — wholesale fodder from Abu Dhabi';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const crest = await readFile(
    join(process.cwd(), 'public/brand/crest-light.png'),
  );
  const crestSrc = `data:image/png;base64,${crest.toString('base64')}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background:
            'linear-gradient(145deg, #0B2416 0%, #0F3A22 48%, #14472A 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            color: '#D9A441',
            fontSize: 24,
            letterSpacing: 3,
            textTransform: 'uppercase',
          }}
        >
          <div style={{ width: 36, height: 2, background: '#D9A441' }} />
          Abu Dhabi · Wholesale of fodder
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 40,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                fontSize: 68,
                color: '#FAF7F0',
                lineHeight: 1.05,
                fontWeight: 600,
                maxWidth: 720,
              }}
            >
              Feed worthy of the animals you keep.
            </div>
            <div
              style={{
                fontSize: 28,
                color: 'rgba(250,247,240,0.78)',
                maxWidth: 700,
              }}
            >
              Hay, forage and feed for horses, livestock, camels and poultry —
              supplied wholesale across the UAE and GCC.
            </div>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={crestSrc} width={280} height={179} alt="" />
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#F4E6C4',
            fontSize: 26,
            fontWeight: 600,
          }}
        >
          <span>PRAIRIES FODDER TRADING</span>
          <span style={{ color: '#D9A441' }}>سهول · Abu Dhabi</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
