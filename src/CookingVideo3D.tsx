import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

const CAPTIONS = [
  'Dapur kecil, hangat setiap pagi...',
  'Siapkan bahan segar.',
  'Rebus kuah dengan api kecil.',
  'Aduk perlahan...',
  'Bumbu meresap sempurna.',
  'Uap harum naik perlahan.',
  'Hampir siap...',
  'Selamat makan!',
];

const Wood = '#a9743f';
const WoodDark = '#8a5a30';
const Cream = '#f6e8d4';
const PotMetal = '#5c5f6e';

type V3 = { x: number; y: number; z: number };

const box = (
  w: number,
  h: number,
  d: number,
  color: string,
  at: V3,
  extra: React.CSSProperties = {}
): React.CSSProperties => ({
  position: 'absolute',
  width: w,
  height: h,
  left: '50%',
  top: '50%',
  background: color,
  transformStyle: 'preserve-3d',
  transform: `translate(-50%, -50%) translate3d(${at.x}px, ${at.y}px, ${at.z}px)`,
  ...extra,
});

const CookingVideo3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames, width, height } = useVideoConfig();
  const t = frame / fps;

  const worldRotY = interpolate(t, [0, durationInFrames / fps], [-16, 16], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const worldRotX = 8 + Math.sin(t * 0.4) * 2;
  const dolly = interpolate(t, [0, durationInFrames / fps], [0, -140], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const stirAngle = t * 260;
  const dip = Math.sin(t * 7) * 6;
  const lidLift = 6 + Math.max(0, Math.sin(t * 9)) * 8;

  const caption =
    CAPTIONS[
      Math.min(CAPTIONS.length - 1, Math.floor(frame / (durationInFrames / CAPTIONS.length)))
    ];

  const steam = Array.from({ length: 8 }, (_, i) => i);

  return (
    <AbsoluteFill style={{ backgroundColor: '#efd9b8', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          perspective: 1100,
          perspectiveOrigin: '50% 42%',
        }}
      >
        <AbsoluteFill
          style={{
            transformStyle: 'preserve-3d',
            transform: `translateZ(${dolly}px) rotateX(${worldRotX}deg) rotateY(${worldRotY}deg)`,
          }}
        >
          <div style={box(2400, 1500, 10, Cream, { x: 0, y: 350, z: -700 })} />
          <div
            style={box(2400, 1500, 10, '#f3e2c6', { x: 0, y: 350, z: -695 }, {
              background:
                'linear-gradient(180deg, #f9efdd 0%, #f6e8d4 60%, #eed9b8 100%)',
            })}
          />
          <div
            style={box(360, 460, 6, '#fff6df', { x: -420, y: 120, z: -690 }, {
              borderRadius: 12,
              boxShadow: '0 0 80px 30px rgba(255, 240, 200, 0.9)',
              border: '10px solid #d9b98a',
            })}
          />
          <div
            style={box(2600, 1100, 10, '#e0b57e', { x: 0, y: 900, z: 0 }, { transform: `translate(-50%, -50%) translate3d(0px, 900px, 0px) rotateX(90deg)` })}
          />
          <div
            style={box(10, 1500, 2400, '#eccfa5', { x: -1200, y: 350, z: 0 }, { transform: `translate(-50%, -50%) translate3d(-1200px, 350px, 0px) rotateY(90deg)` })}
          />

          <div style={box(620, 26, 380, Wood, { x: 0, y: 240, z: 60 })} />
          {[
            [-280, 60],
            [280, 60],
            [-280, -260],
            [280, -260],
          ].map(([lx, lz], i) => (
            <div
              key={i}
              style={box(26, 480, 26, WoodDark, { x: lx, y: 470, z: lz })}
            />
          ))}

          <div style={box(300, 190, 300, PotMetal, { x: 0, y: 130, z: 60 }, {
            borderRadius: '46% / 40%',
            background: 'linear-gradient(90deg, #494c58 0%, #6a6e7e 45%, #3f424d 100%)',
            boxShadow: 'inset 0 -18px 30px rgba(0,0,0,0.35)',
          })} />
          <div
            style={box(320, 60, 320, '#e8963f', { x: 0, y: 42, z: 60 }, {
              borderRadius: '50%',
              background: 'radial-gradient(circle at 40% 35%, #ffcf7a 0%, #e8963f 60%, #c96f1e 100%)',
            })}
          />
          {Array.from({ length: 5 }, (_, i) => i).map((i) => {
            const p = (t * 1.6 + i * 0.23) % 1;
            const s = 14 + p * 22;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: s,
                  height: s * 0.55,
                  left: '50%',
                  top: '50%',
                  borderRadius: '50%',
                  background: '#ffcf7a',
                  transform: `translate(-50%, -50%) translate3d(${(i - 2) * 46}px, ${42 - p * 14}px, ${60 + (i % 2) * 40 - 20}px)`,
                  opacity: 0.9 - p * 0.5,
                }}
              />
            );
          })}
          <div
            style={box(330, 34, 330, '#6a6e7e', { x: 4, y: 34 - lidLift, z: 62 }, {
              borderRadius: '50%',
              background: 'linear-gradient(90deg, #565a68, #7d8191 50%, #4a4e5b)',
            })}
          />
          <div
            style={box(46, 26, 46, '#3c3f4a', { x: 4, y: 12 - lidLift, z: 62 }, { borderRadius: '50%' })}
          />

          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 14,
              height: 240,
              borderRadius: 8,
              background: 'linear-gradient(90deg, #b57a3e, #d9a05e, #a06a34)',
              transformStyle: 'preserve-3d',
              transform: `translate(-50%, -50%) translate3d(150px, ${120 + dip}px, 60px) rotateZ(${stirAngle}deg) rotateX(64deg)`,
              transformOrigin: '50% 100%',
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 64,
              height: 44,
              borderRadius: '50%',
              background: '#c98d4e',
              transformStyle: 'preserve-3d',
              transform: `translate(-50%, -50%) translate3d(${150 + Math.cos((stirAngle * Math.PI) / 180) * 0}px, ${120 + dip + 118}px, 60px) rotateZ(${stirAngle}deg)`,
            }}
          />

          {steam.map((i) => {
            const cycle = (t * 0.35 + i * 0.13) % 1;
            const s = 26 + cycle * 70;
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: s,
                  height: s,
                  left: '50%',
                  top: '50%',
                  borderRadius: '50%',
                  background: 'rgba(255,255,255,0.85)',
                  filter: 'blur(6px)',
                  transform: `translate(-50%, -50%) translate3d(${(i - 3.5) * 34 + Math.sin(t * 2 + i) * 18}px, ${30 - cycle * 300}px, ${60 + (i % 3) * 30}px)`,
                  opacity: 0.55 * (1 - cycle) * Math.min(1, cycle * 5),
                }}
              />
            );
          })}

          <div style={box(90, 90, 10, '#d94f3d', { x: -190, y: 205, z: 140 }, { borderRadius: '50%' })} />
          <div
            style={box(40, 110, 40, '#e87f2e', { x: -120, y: 185, z: 170 }, {
              borderRadius: '50% 50% 40% 40%',
              transform: `translate(-50%, -50%) translate3d(-120px, 185px, 170px) rotateZ(24deg)`,
            })}
          />
          <div style={box(60, 130, 24, '#4e8f3a', { x: -245, y: 175, z: 185 })} />
          <div
            style={box(150, 110, 150, '#f3e6cf', { x: 200, y: 185, z: 150 }, { borderRadius: '30%' })}
          />
        </AbsoluteFill>
      </AbsoluteFill>

      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 80,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(60, 40, 20, 0.45)',
            color: '#fff7ec',
            fontFamily: 'Georgia, serif',
            fontSize: 52,
            fontStyle: 'italic',
            padding: '18px 48px',
            borderRadius: 16,
          }}
        >
          {caption}
        </div>
      </AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: 60,
          width: '100%',
          textAlign: 'center',
          color: '#7a5a34',
          fontFamily: 'Georgia, serif',
          fontSize: 64,
          letterSpacing: 6,
          opacity: interpolate(frame, [0, 40, durationInFrames - 60, durationInFrames], [0, 1, 1, 0]),
        }}
      >
        DAPUR KECIL 3D
      </div>
    </AbsoluteFill>
  );
};

export { CookingVideo3D };
