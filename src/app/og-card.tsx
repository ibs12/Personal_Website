import { ImageResponse } from 'next/og';
import { SITE } from './site';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = SITE.title;

// Shared 1200x630 social card, in the same gradient as the featured project band.
export function renderOgCard() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '0 96px',
          color: '#ffffff',
          backgroundImage: 'linear-gradient(135deg, #0071e3 0%, #0066cc 42%, #5856d6 100%)',
        }}
      >
        <div style={{ fontSize: 24, letterSpacing: 4, textTransform: 'uppercase', opacity: 0.85 }}>
          AI Delivery · Automation · Technical Project Management
        </div>
        <div style={{ marginTop: 28, fontSize: 96, fontWeight: 700, letterSpacing: -3, lineHeight: 1.05 }}>
          {SITE.name}
        </div>
        <div style={{ marginTop: 32, fontSize: 36, lineHeight: 1.35, opacity: 0.92, maxWidth: 940 }}>
          {SITE.description}
        </div>
        <div style={{ marginTop: 44, fontSize: 28, opacity: 0.85 }}>ibrahimallahbukhsh.com</div>
      </div>
    ),
    OG_SIZE
  );
}
