import React from 'react';
import {
  AbsoluteFill,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { SCENE_FRAMES } from './Root';

type SceneDef = {
  src: string;
  caption: string;
};

const SCENES: SceneDef[] = [
  { src: 'assets/scene1.jpg', caption: 'Pagi yang hangat di dapur kecil...' },
  { src: 'assets/scene2.jpg', caption: 'Potong sayuran segar dengan telaten.' },
  { src: 'assets/scene5.jpg', caption: 'Bahan segar dari kebun rumah.' },
  { src: 'assets/scene4.jpg', caption: 'Tumis hingga harum menguar.' },
  { src: 'assets/scene3.jpg', caption: 'Aduk perlahan, biarkan bumbu meresap.' },
  { src: 'assets/scene6.jpg', caption: 'Tuang kuah panas ke dalam mangkuk.' },
  { src: 'assets/scene7.jpg', caption: 'Mie rebus rumahan siap disantap.' },
  { src: 'assets/scene8.jpg', caption: 'Selamat makan!' },
];

const FADE = 14;

const Scene: React.FC<SceneDef & { isLast: boolean; index: number }> = ({
  src,
  caption,
  isLast,
  index,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const scale = interpolate(frame, [0, SCENE_FRAMES], [1, 1.08], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const fadeIn = interpolate(frame, [0, FADE], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const fadeOut = isLast
    ? 1
    : interpolate(frame, [SCENE_FRAMES - FADE, SCENE_FRAMES], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
  const opacity = Math.min(fadeIn, fadeOut);

  return (
    <AbsoluteFill style={{ opacity, overflow: 'hidden', backgroundColor: '#1a120b' }}>
      <AbsoluteFill
        style={{
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 90,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            backgroundColor: 'rgba(20, 12, 6, 0.55)',
            color: '#fff7ec',
            fontFamily: 'Georgia, serif',
            fontSize: 52,
            fontStyle: 'italic',
            padding: '18px 48px',
            borderRadius: 16,
            textAlign: 'center',
          }}
        >
          {caption}
        </div>
      </AbsoluteFill>
      {index === 0 && (
        <AbsoluteFill
          style={{
            justifyContent: 'center',
            alignItems: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              color: '#fff7ec',
              fontFamily: 'Georgia, serif',
              fontSize: 96,
              letterSpacing: 8,
              textShadow: '0 4px 24px rgba(0,0,0,0.6)',
              opacity: interpolate(frame, [0, 30, 90, 120], [0, 1, 1, 0], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            DAPUR KECIL
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

export const CookingVideo: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: '#1a120b' }}>
      {SCENES.map((scene, i) => (
        <Sequence
          key={scene.src}
          from={i * SCENE_FRAMES}
          durationInFrames={SCENE_FRAMES}
        >
          <Scene {...scene} index={i} isLast={i === SCENES.length - 1} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
