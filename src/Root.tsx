import React from "react";
import { Composition, registerRoot } from "remotion";
import { SoftwareHouseVideo, VIDEO_CONFIG } from "./compositions/SoftwareHouseVideo";

const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="SoftwareHouseVideo"
      component={SoftwareHouseVideo}
      durationInFrames={VIDEO_CONFIG.durationInFrames}
      fps={VIDEO_CONFIG.fps}
      width={VIDEO_CONFIG.width}
      height={VIDEO_CONFIG.height}
    />
  </>
);

registerRoot(RemotionRoot);
