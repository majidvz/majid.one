import { ImageResponse } from 'next/og';

export const alt = 'Majid Valizadeh – Front-end developer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 80, background: '#fbfafc', color: '#1c1c1e' }}>
        <div style={{ fontSize: 40, fontWeight: 700, display: 'flex' }}>MajidVZ<span style={{ color: '#007aff' }}>.</span></div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 108, fontWeight: 600, letterSpacing: -4, lineHeight: 1.05 }}>Majid Valizadeh</div>
          <div style={{ fontSize: 44, color: '#48484a', marginTop: 20 }}>Front-end developer · React · TypeScript · Next.js</div>
        </div>
        <div style={{ fontSize: 30, color: '#48484a', display: 'flex' }}>majid.one</div>
      </div>
    ),
    size,
  );
}
