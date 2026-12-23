import { ImageResponse } from 'next/og';
import { projects } from './lib/projects';

export const alt = 'Carl Erosa, Software & Cloud Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          padding: 64,
          background: '#f6f1e7',
          color: '#0a0a0a',
        }}
      >
        <div style={{ height: 10, borderTop: '3px solid #0a0a0a', borderBottom: '3px solid #0a0a0a' }} />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '18px 0',
            borderBottom: '2px solid #d9d1bf',
            fontSize: 24,
            color: '#52525b',
          }}
        >
          <span>{`VOL. 1 · NO. ${projects.length} · MANILA`}</span>
          <span style={{ color: '#606d3f' }}>SYSTEMS DESK</span>
        </div>
        <div style={{ marginTop: 70, fontSize: 136, letterSpacing: -5 }}>Carl Erosa</div>
        <div style={{ marginTop: 24, fontSize: 36, color: '#52525b' }}>
          Cloud infrastructure, CI/CD pipelines, and full-stack apps.
        </div>
      </div>
    ),
    size,
  );
}
