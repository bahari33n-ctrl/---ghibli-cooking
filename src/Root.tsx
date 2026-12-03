import { Composition } from 'remotion';
import { CookingVideo } from './CookingVideo';
import { CookingVideo3D } from './CookingVideo3D';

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
      <Composition
        id="CookingVideo3D"
        component={CookingVideo3D}
        durationInFrames={720}
        fps={FPS}
        width={1920}
        height={1080}
      />
    </>
  );
};
