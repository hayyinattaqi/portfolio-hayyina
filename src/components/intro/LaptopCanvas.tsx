"use client";

import { Canvas } from "@react-three/fiber";
import type { RefObject } from "react";
import LaptopScene from "./LaptopScene";

type Props = {
  progress: RefObject<number>;
  screenCanvas: HTMLCanvasElement;
  textureVersion: RefObject<number>;
  active: boolean;
};

export default function LaptopCanvas({ active, ...rest }: Props) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.75]}
      camera={{ fov: 35, near: 0.1, far: 40, position: [0, 2.55, 6.4] }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <LaptopScene {...rest} />
    </Canvas>
  );
}
