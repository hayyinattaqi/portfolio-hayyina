"use client";

// Procedural 2-in-1 laptop inspired by a seashell-colored convertible.
// No logos, no brand marks — just soft rounded aluminium.
import { useMemo, useRef, type RefObject } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import * as THREE from "three";

const W = 3.1; // width
const D = 2.1; // depth
const BASE_H = 0.085;
const LID_H = 0.055;
const SHELL = "#ece6de"; // seashell aluminium: warm, but light enough to read as metal
const SCREEN_W = W - 0.16;
const SCREEN_H = D - 0.2;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

type Props = {
  progress: RefObject<number>;
  screenCanvas: HTMLCanvasElement;
  textureVersion: RefObject<number>;
};

export default function LaptopScene({ progress, screenCanvas, textureVersion }: Props) {
  const group = useRef<THREE.Group>(null!);
  const lid = useRef<THREE.Group>(null!);
  const screen = useRef<THREE.Mesh>(null!);
  const lastVersion = useRef(-1);
  const { camera, size } = useThree();

  const texture = useMemo(() => {
    const t = new THREE.CanvasTexture(screenCanvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  }, [screenCanvas]);

  // anodised aluminium: metallic with a thin clearcoat, so the studio lights read as soft streaks
  const shellMat = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: SHELL,
        metalness: 0.92,
        roughness: 0.14,
        // brushed along the width: highlights stretch into streaks instead of blobs
        anisotropy: 0.65,
        anisotropyRotation: 0,
        clearcoat: 0.5,
        clearcoatRoughness: 0.1,
        envMapIntensity: 1.25,
      }),
    [],
  );

  // keyboard keys as one instanced mesh
  const keys = useMemo(() => {
    const cols = 14, rows = 5;
    const kw = 0.155, kd = 0.14, gap = 0.035;
    const arr: [number, number][] = [];
    const totalW = cols * kw + (cols - 1) * gap;
    for (let r = 0; r < rows; r++)
      for (let c = 0; c < cols; c++)
        arr.push([-totalW / 2 + kw / 2 + c * (kw + gap), -D / 2 + 0.42 + r * (kd + gap)]);
    return { arr, kw, kd };
  }, []);

  const keyRef = useRef<THREE.InstancedMesh>(null!);

  const tmp = useMemo(
    () => ({
      center: new THREE.Vector3(),
      normal: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      startPos: new THREE.Vector3(0, 2.55, 6.4),
      startLook: new THREE.Vector3(0, 0.35, 0),
      pos: new THREE.Vector3(),
      look: new THREE.Vector3(),
      endPos: new THREE.Vector3(),
    }),
    [],
  );

  useFrame((state) => {
    const p = progress.current ?? 0;
    const t = state.clock.elapsedTime;

    // place keys once
    if (keyRef.current && !keyRef.current.userData.placed) {
      const m = new THREE.Matrix4();
      keys.arr.forEach(([x, z], i) => {
        m.makeTranslation(x, BASE_H / 2 + 0.006, z);
        keyRef.current.setMatrixAt(i, m);
      });
      keyRef.current.instanceMatrix.needsUpdate = true;
      keyRef.current.userData.placed = true;
    }

    const open = easeInOut(smooth(0.02, 0.4, p));
    const zoom = easeInOut(smooth(0.4, 0.82, p));

    // lid: 0 = closed, ~106° = open
    lid.current.rotation.x = -open * 1.85;

    // body: 3/4 view while closed, faces camera as it opens, gentle float when idle
    const idle = 1 - open;
    group.current.rotation.y = -0.55 * (1 - open) + Math.sin(t * 0.6) * 0.04 * idle;
    group.current.rotation.x = 0.12 * (1 - open);
    group.current.position.y = Math.sin(t * 1.1) * 0.06 * idle;

    if (textureVersion.current !== lastVersion.current) {
      texture.needsUpdate = true;
      lastVersion.current = textureVersion.current ?? 0;
    }

    // camera: frame the whole laptop, then fly into the screen until it covers the viewport
    group.current.updateMatrixWorld(true);
    screen.current.getWorldPosition(tmp.center);
    screen.current.getWorldQuaternion(tmp.q);
    tmp.normal.set(0, 0, 1).applyQuaternion(tmp.q);

    const cam = camera as THREE.PerspectiveCamera;
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const aspect = size.width / size.height;
    const dist = Math.min(SCREEN_H / 2 / tan, SCREEN_W / 2 / (tan * aspect)) * 0.97;
    tmp.endPos.copy(tmp.center).addScaledVector(tmp.normal, dist);

    // on narrow screens pull back so the closed laptop fits
    const fit = Math.max(1, 1.02 / aspect);
    tmp.pos.copy(tmp.startPos).multiplyScalar(fit).lerp(tmp.endPos, zoom);
    // on phones aim a little lower so the laptop sits higher, under the name, not mid-page
    tmp.look.copy(tmp.startLook);
    tmp.look.y -= Math.min(1.3, (fit - 1) * 0.85);
    tmp.look.lerp(tmp.center, Math.max(zoom, open * 0.6));
    cam.position.copy(tmp.pos);
    cam.lookAt(tmp.look);
  });

  return (
    <>
      <hemisphereLight args={["#ffffff", "#e9e4da", 0.9]} />
      <directionalLight position={[3, 6, 5]} intensity={1.6} />
      <directionalLight position={[-4, 2, -3]} intensity={0.4} color="#ffffff" />

      {/* a small local studio for reflections (no HDR download): white softboxes + a blush and a leaf card */}
      <Environment resolution={256} frames={1}>
        {/* a bright paper-toned room, so the metal reflects light, not void */}
        <color attach="background" args={["#d8d1c6"]} />
        <Lightformer form="rect" intensity={7} position={[0, 5, 1.2]} rotation-x={Math.PI / 2} scale={[9, 0.25, 1]} />
        <Lightformer form="rect" intensity={2.2} position={[0, 5, 3.2]} rotation-x={Math.PI / 2} scale={[8, 1.2, 1]} />
        <Lightformer form="rect" intensity={2.6} position={[0, 4, -3]} rotation-x={Math.PI / 2} scale={[8, 0.6, 1]} />
        <Lightformer form="rect" intensity={1.6} position={[-5, 2, 1]} rotation-y={Math.PI / 2} scale={[4, 6, 1]} />
        <Lightformer form="rect" intensity={0.45} position={[5, 1.5, 1]} rotation-y={-Math.PI / 2} scale={[3, 4, 1]} color="#f6bed0" />
        {/* where the closed lid looks: a crisp white band = the brushed-metal streak */}
        <Lightformer form="rect" intensity={9} position={[0, 2.4, -5]} scale={[10, 0.16, 1]} />
        <Lightformer form="rect" intensity={6} position={[-1.5, 3.2, -4]} rotation-z={0.35} scale={[10, 0.12, 1]} />
        <Lightformer form="rect" intensity={0.4} position={[-5, 1, -2]} rotation-y={Math.PI / 2} scale={[3, 4, 1]} color="#cfe0bd" />
        <Lightformer form="circle" intensity={0.6} position={[0, -3, 3]} scale={4} color="#fbfaf7" />
      </Environment>

      <group ref={group}>
        {/* base */}
        <RoundedBox args={[W, BASE_H, D]} radius={0.04} smoothness={4} material={shellMat} />
        {/* keyboard deck (slightly recessed tone) */}
        <mesh position={[0, BASE_H / 2 + 0.001, -0.28]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[W - 0.3, 1.0]} />
          <meshPhysicalMaterial color="#ddd4c6" metalness={0.6} roughness={0.42} />
        </mesh>
        <instancedMesh ref={keyRef} args={[undefined, undefined, keys.arr.length]}>
          <boxGeometry args={[keys.kw, 0.014, keys.kd]} />
          <meshStandardMaterial color="#ebe5db" roughness={0.55} metalness={0.15} />
        </instancedMesh>
        {/* trackpad */}
        <RoundedBox args={[1.2, 0.004, 0.62]} radius={0.002} position={[0, BASE_H / 2 + 0.001, 0.62]}>
          <meshPhysicalMaterial color="#e4dccf" metalness={0.7} roughness={0.18} clearcoat={0.5} />
        </RoundedBox>

        {/* hinge barrel */}
        <mesh position={[0, BASE_H / 2 + 0.012, -D / 2 + 0.02]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.035, 0.035, W * 0.72, 24]} />
          <meshPhysicalMaterial color="#b9b2a7" metalness={0.95} roughness={0.22} />
        </mesh>

        {/* lid, pivoting on the back hinge */}
        <group ref={lid} position={[0, BASE_H / 2 + LID_H / 2 + 0.004, -D / 2]}>
          <group position={[0, 0, D / 2]}>
            {/* radius must stay below LID_H / 2, or the rounded shell bulges over the screen */}
            <RoundedBox args={[W, LID_H, D]} radius={0.024} smoothness={4} material={shellMat} />
            {/* glass + bezel on the inner face */}
            <mesh position={[0, -LID_H / 2 - 0.0015, 0]} rotation-x={Math.PI / 2}>
              <planeGeometry args={[W - 0.04, D - 0.04]} />
              <meshStandardMaterial color="#17191a" roughness={0.15} metalness={0.1} />
            </mesh>
            <mesh ref={screen} position={[0, -LID_H / 2 - 0.007, 0.01]} rotation-x={Math.PI / 2} renderOrder={2}>
              <planeGeometry args={[SCREEN_W, SCREEN_H]} />
              <meshBasicMaterial map={texture} toneMapped={false} polygonOffset polygonOffsetFactor={-2} polygonOffsetUnits={-2} />
            </mesh>
          </group>
        </group>
      </group>

      <ContactShadows position={[0, -0.25, 0]} opacity={0.28} scale={9} blur={2.6} far={2} color="#3a3a3a" />
    </>
  );
}
