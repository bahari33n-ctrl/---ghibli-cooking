import { Composition } from 'remotion';
import { CookingVideo } from './CookingVideo';

export const SCENE_FRAMES = 120;
export const FPS = 30;

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="CookingVideo"
        component={CookingVideo}
        durationInFrames={SCENE_FRAMES * 8}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
