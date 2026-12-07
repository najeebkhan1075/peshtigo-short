import React from "react";
import { Composition } from "remotion";
import { PeshtigoShort, PESHTIGO_FRAMES } from "./videos/peshtigo/Bridge";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="PeshtigoShort" component={PeshtigoShort} durationInFrames={PESHTIGO_FRAMES} fps={30} width={1080} height={1920} />
  </>
);
