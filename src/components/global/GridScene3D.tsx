"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom, Vignette, Noise } from "@react-three/postprocessing";
import * as THREE from "three";

export interface PointerState {
  x: number;
  y: number;
  scrollY: number;
}

/* Procedural studio softbox + crimson rim equirectangular map for hyper-realistic dark metals */
function useStudioEnvironment() {
  const { scene } = useThree();

  const envTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      // Deep obsidian base environment
      ctx.fillStyle = "#040404";
      ctx.fillRect(0, 0, 512, 256);

      // Subtle architectural overhead cool-white softbox strips (for dark chrome bevel reflections)
      const topStrip = ctx.createLinearGradient(0, 12, 0, 68);
      topStrip.addColorStop(0, "rgba(245,243,240,0.0)");
      topStrip.addColorStop(0.5, "rgba(245,243,240,0.85)");
      topStrip.addColorStop(1, "rgba(245,243,240,0.0)");
      ctx.fillStyle = topStrip;
      ctx.fillRect(60, 14, 240, 52);

      // Secondary lateral specular key strip
      const sideStrip = ctx.createLinearGradient(340, 40, 470, 130);
      sideStrip.addColorStop(0, "rgba(230,230,235,0.0)");
      sideStrip.addColorStop(0.5, "rgba(235,235,240,0.52)");
      sideStrip.addColorStop(1, "rgba(230,230,235,0.0)");
      ctx.fillStyle = sideStrip;
      ctx.fillRect(340, 45, 135, 82);

      // Subtle crimson rim bounce light on lower quadrant
      const redRim = ctx.createRadialGradient(135, 185, 4, 135, 185, 115);
      redRim.addColorStop(0, "rgba(227,38,54,0.85)");
      redRim.addColorStop(0.55, "rgba(143,16,29,0.28)");
      redRim.addColorStop(1, "rgba(8,8,8,0)");
      ctx.fillStyle = redRim;
      ctx.fillRect(20, 70, 230, 210);

      // Secondary subtle deep-red specular accent
      const redSecondary = ctx.createRadialGradient(410, 175, 4, 410, 175, 90);
      redSecondary.addColorStop(0, "rgba(227,38,54,0.55)");
      redSecondary.addColorStop(1, "rgba(8,8,8,0)");
      ctx.fillStyle = redSecondary;
      ctx.fillRect(320, 85, 180, 170);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  useEffect(() => {
    const prev = scene.environment;
    scene.environment = envTexture;
    return () => {
      scene.environment = prev;
      envTexture.dispose();
    };
  }, [scene, envTexture]);
}

/* Procedural brushed dark titanium roughness & micro-groove bump texture */
function useBrushedMetalTexture() {
  const tex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 256;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#7a7a7a";
      ctx.fillRect(0, 0, 256, 256);
      for (let y = 0; y < 256; y++) {
        const shade = 95 + Math.floor(Math.random() * 58);
        ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
        ctx.fillRect(0, y, 256, 1);
      }
      for (let i = 0; i < 520; i++) {
        const x = Math.random() * 256;
        const y = Math.random() * 256;
        const w = 16 + Math.random() * 72;
        const s = Math.random() > 0.45 ? 190 : 72;
        ctx.fillStyle = `rgba(${s},${s},${s},0.32)`;
        ctx.fillRect(x, y, w, 1);
      }
    }
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 3);
    return t;
  }, []);

  useEffect(() => {
    return () => tex.dispose();
  }, [tex]);

  return tex;
}

function getScrollRatio(scrollY: number) {
  if (typeof document === "undefined") return 0;
  const maxDoc = Math.max(
    1,
    document.documentElement.scrollHeight - window.innerHeight
  );
  return Math.min(1, Math.max(0, scrollY / maxDoc));
}

/* Coordinated Camera + Studio Lighting Rig responding to scroll depth */
function CinematicCameraAndLights({
  pointer,
}: {
  pointer: React.MutableRefObject<PointerState>;
}) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const crimsonOrbitRef = useRef<THREE.PointLight>(null);
  const smoothScroll = useRef(0);

  useFrame(({ camera }, delta) => {
    const { x, y, scrollY } = pointer.current;
    const targetProgress = getScrollRatio(scrollY);
    smoothScroll.current +=
      (targetProgress - smoothScroll.current) * Math.min(1, delta * 4.2);

    const p = smoothScroll.current;

    // Gentle orbital camera travel + subtle perspective shifts without jarring jumps
    const targetX = Math.sin(p * Math.PI * 1.4) * 0.42 + x * 0.24;
    const targetY = 0.28 + Math.cos(p * Math.PI * 1.2) * 0.22 - y * 0.14;
    const targetZ = 6.8 - Math.sin(p * Math.PI) * 0.75;

    camera.position.x += (targetX - camera.position.x) * Math.min(1, delta * 3.8);
    camera.position.y += (targetY - camera.position.y) * Math.min(1, delta * 3.8);
    camera.position.z += (targetZ - camera.position.z) * Math.min(1, delta * 3.8);

    camera.lookAt(x * 0.18, -y * 0.1, -1.6);

    if (crimsonOrbitRef.current) {
      const ang = p * Math.PI * 2.4 + 0.5;
      crimsonOrbitRef.current.position.set(
        Math.cos(ang) * 3.8,
        1.4 + Math.sin(p * Math.PI * 3) * 0.85,
        Math.sin(ang) * 2.2 - 1.4
      );
      crimsonOrbitRef.current.intensity = 3.2 + Math.sin(p * Math.PI * 4) * 0.7;
    }

    if (keyLightRef.current) {
      keyLightRef.current.position.set(
        -7.5 + p * 3.5,
        10.5 - p * 2.0,
        5.0 - p * 3.5
      );
    }
  });

  return (
    <>
      <directionalLight
        ref={keyLightRef}
        position={[-7.5, 10.5, 5.0]}
        intensity={1.35}
        color="#F5F3F0"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight
        ref={crimsonOrbitRef}
        position={[3.2, 1.4, -0.5]}
        intensity={3.2}
        distance={16}
        color="#E32636"
      />
      <pointLight
        position={[-4.5, -1.5, 2.5]}
        intensity={1.3}
        distance={14}
        color="#8F101D"
      />
    </>
  );
}

/* Physical Multi-Layer 3D Orbital Mechanical Sculpture */
function OrbitalSculpture({
  pointer,
  metalMap,
}: {
  pointer: React.MutableRefObject<PointerState>;
  metalMap: THREE.CanvasTexture;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const outerHaloRef = useRef<THREE.Group>(null);
  const chassisRingRef = useRef<THREE.Group>(null);
  const turbineRingRef = useRef<THREE.Group>(null);
  const innerGimbalRef = useRef<THREE.Group>(null);
  const coreCrystalRef = useRef<THREE.Mesh>(null);
  const smoothScroll = useRef(0);

  const strutAngles = useMemo(
    () => Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2),
    []
  );
  const vaneAngles = useMemo(
    () => Array.from({ length: 20 }, (_, i) => (i / 20) * Math.PI * 2),
    []
  );
  const vernierAngles = useMemo(
    () => Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2),
    []
  );

  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    const { x, y, scrollY } = pointer.current;
    const targetP = getScrollRatio(scrollY);
    smoothScroll.current +=
      (targetP - smoothScroll.current) * Math.min(1, delta * 4.0);

    const p = smoothScroll.current;

    // Whole sculpture glides subtly between right-hero framing & deeper centered perspective as scroll advances
    if (rootRef.current) {
      const targetPosX = 1.45 - Math.sin(p * Math.PI) * 1.15;
      const targetPosY = 0.05 - Math.cos(p * Math.PI * 1.5) * 0.25;
      const targetPosZ = -1.6 - p * 1.1;

      rootRef.current.position.x +=
        (targetPosX - rootRef.current.position.x) * Math.min(1, delta * 3.5);
      rootRef.current.position.y +=
        (targetPosY - rootRef.current.position.y) * Math.min(1, delta * 3.5);
      rootRef.current.position.z +=
        (targetPosZ - rootRef.current.position.z) * Math.min(1, delta * 3.5);

      const targetYaw = -0.38 + p * 0.95 + x * 0.16;
      const targetPitch = 0.14 - Math.sin(p * Math.PI * 2) * 0.18 - y * 0.12;
      rootRef.current.rotation.y +=
        (targetYaw - rootRef.current.rotation.y) * Math.min(1, delta * 3.2);
      rootRef.current.rotation.x +=
        (targetPitch - rootRef.current.rotation.x) * Math.min(1, delta * 3.2);
    }

    // Layer 0 (Deep outer halo ring): slow heavy inertia
    if (outerHaloRef.current) {
      outerHaloRef.current.rotation.z = -t * 0.035 - p * 1.3;
      outerHaloRef.current.rotation.x = 0.26 + Math.sin(p * Math.PI) * 0.22;
    }

    // Layer 1 (Heavy Outer Structural Chassis): counter-rotates smoothly with scroll
    if (chassisRingRef.current) {
      chassisRingRef.current.rotation.z = t * 0.055 + p * 2.4;
      chassisRingRef.current.rotation.y = Math.sin(p * Math.PI * 2) * 0.28;
    }

    // Layer 2 (Mid Precision Turbine Race): rotates opposite direction at faster angular speed
    if (turbineRingRef.current) {
      turbineRingRef.current.rotation.z = -t * 0.11 - p * 4.2;
      turbineRingRef.current.rotation.x = -0.22 + p * 0.55;
    }

    // Layer 3 (Inner Gimbal & Recessed Crimson Track): multi-axis gyroscopic precession
    if (innerGimbalRef.current) {
      innerGimbalRef.current.rotation.z = t * 0.16 + p * 5.6;
      innerGimbalRef.current.rotation.y = 0.42 + p * 2.2;
    }

    // Core Prism: slow organic hover & rotation
    if (coreCrystalRef.current) {
      coreCrystalRef.current.rotation.y = t * 0.22 + p * 3.0;
      coreCrystalRef.current.rotation.x = Math.sin(t * 0.4) * 0.2;
    }
  });

  return (
    <group ref={rootRef} position={[1.45, 0.05, -1.6]} scale={0.98}>
      {/* LAYER 0: Deep Outer Structural Architecture Ring (r = 3.85) */}
      <group ref={outerHaloRef} position={[0, 0, -1.45]}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[3.85, 0.055, 20, 128]} />
          <meshStandardMaterial
            color="#151515"
            metalness={0.94}
            roughness={0.28}
            roughnessMap={metalMap}
            envMapIntensity={1.25}
          />
        </mesh>
        <mesh>
          <torusGeometry args={[3.72, 0.008, 12, 128]} />
          <meshStandardMaterial
            color="#E32636"
            emissive="#E32636"
            emissiveIntensity={1.05}
            toneMapped={false}
          />
        </mesh>
      </group>

      {/* LAYER 1: Outer Machined Gimbal Housing + Bearing Collars (r = 2.85) */}
      <group ref={chassisRingRef}>
        {/* Deep cylindrical housing shroud */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.86, 2.92, 0.42, 96, 1, true]} />
          <meshStandardMaterial
            color="#121212"
            metalness={0.95}
            roughness={0.24}
            roughnessMap={metalMap}
            bumpMap={metalMap}
            bumpScale={0.012}
            envMapIntensity={1.4}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Front & back chamfered dark-chrome flange rings */}
        <mesh position={[0, 0, 0.22]} castShadow receiveShadow>
          <torusGeometry args={[2.86, 0.075, 24, 112]} />
          <meshStandardMaterial
            color="#262626"
            metalness={0.97}
            roughness={0.16}
            roughnessMap={metalMap}
            envMapIntensity={1.65}
          />
        </mesh>
        <mesh position={[0, 0, -0.22]} castShadow receiveShadow>
          <torusGeometry args={[2.9, 0.065, 24, 112]} />
          <meshStandardMaterial
            color="#1A1A1A"
            metalness={0.95}
            roughness={0.2}
            roughnessMap={metalMap}
            envMapIntensity={1.5}
          />
        </mesh>

        {/* 12 Precision Bearing Clamps & Radial Struts */}
        {strutAngles.map((ang, idx) => (
          <group
            key={idx}
            position={[Math.cos(ang) * 2.86, Math.sin(ang) * 2.86, 0]}
            rotation={[0, 0, ang]}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.28, 0.14, 0.54]} />
              <meshStandardMaterial
                color="#202020"
                metalness={0.94}
                roughness={0.22}
                roughnessMap={metalMap}
                envMapIntensity={1.4}
              />
            </mesh>
            {idx % 3 === 0 && (
              <mesh position={[-0.14, 0, 0.28]}>
                <boxGeometry args={[0.04, 0.09, 0.025]} />
                <meshStandardMaterial
                  color="#E32636"
                  emissive="#E32636"
                  emissiveIntensity={1.4}
                  toneMapped={false}
                />
              </mesh>
            )}
          </group>
        ))}
      </group>

      {/* LAYER 2: Mid Counter-Rotating Precision Turbine Race (r = 2.2) */}
      <group ref={turbineRingRef} position={[0, 0, 0.16]}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[2.18, 0.09, 28, 108]} />
          <meshStandardMaterial
            color="#181818"
            metalness={0.96}
            roughness={0.18}
            roughnessMap={metalMap}
            bumpMap={metalMap}
            bumpScale={0.01}
            envMapIntensity={1.6}
          />
        </mesh>

        {/* Fine Recessed Crimson Telemetry Ring */}
        <mesh position={[0, 0, 0.075]}>
          <torusGeometry args={[2.18, 0.011, 14, 108]} />
          <meshStandardMaterial
            color="#E32636"
            emissive="#E32636"
            emissiveIntensity={1.55}
            toneMapped={false}
          />
        </mesh>

        {/* 20 Pitched Brushed-Metal Turbine Fins */}
        {vaneAngles.map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 1.72, Math.sin(ang) * 1.72, -0.04]}
            rotation={[0.42, 0.24, ang]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[0.62, 0.13, 0.045]} />
            <meshStandardMaterial
              color="#1A1A1A"
              metalness={0.94}
              roughness={0.22}
              roughnessMap={metalMap}
              envMapIntensity={1.45}
            />
          </mesh>
        ))}
      </group>

      {/* LAYER 3: Inner Gyroscopic Gimbal & Vernier Track (r = 1.24) */}
      <group ref={innerGimbalRef} position={[0, 0, 0.34]}>
        <mesh castShadow receiveShadow>
          <torusGeometry args={[1.24, 0.055, 24, 96]} />
          <meshStandardMaterial
            color="#242424"
            metalness={0.97}
            roughness={0.15}
            envMapIntensity={1.7}
          />
        </mesh>

        {/* Vernier calibration ticks */}
        {vernierAngles.map((ang, i) => (
          <mesh
            key={i}
            position={[Math.cos(ang) * 1.14, Math.sin(ang) * 1.14, 0.04]}
            rotation={[0, 0, ang]}
          >
            <boxGeometry args={[i % 6 === 0 ? 0.14 : 0.07, 0.02, 0.03]} />
            <meshStandardMaterial
              color={i % 6 === 0 ? "#E32636" : "#3A3A3A"}
              emissive={i % 6 === 0 ? "#E32636" : "#000000"}
              emissiveIntensity={i % 6 === 0 ? 1.3 : 0}
              metalness={0.9}
              roughness={0.2}
            />
          </mesh>
        ))}

        {/* Inner Gimbal Pivot Axles */}
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.028, 0.028, 2.42, 16]} />
          <meshStandardMaterial
            color="#2B2B2B"
            metalness={0.98}
            roughness={0.14}
            envMapIntensity={1.6}
          />
        </mesh>
      </group>

      {/* Central Smoked Obsidian & Crimson Core */}
      <group position={[0, 0, 0.25]}>
        <mesh ref={coreCrystalRef} castShadow>
          <octahedronGeometry args={[0.58, 1]} />
          <meshPhysicalMaterial
            color="#120608"
            metalness={0.14}
            roughness={0.07}
            transmission={0.68}
            ior={1.62}
            thickness={1.4}
            clearcoat={1}
            clearcoatRoughness={0.04}
            envMapIntensity={1.5}
          />
        </mesh>
        {/* Inner glowing filament inside the obsidian core */}
        <mesh>
          <octahedronGeometry args={[0.18, 0]} />
          <meshStandardMaterial
            color="#E32636"
            emissive="#E32636"
            emissiveIntensity={1.9}
            toneMapped={false}
          />
        </mesh>
      </group>
    </group>
  );
}

/* Matte deep-obsidian floor: preserves clean dark depth with zero specular white glare */
function ObsidianCorridorFloor() {
  return (
    <group position={[0, -3.1, -4]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial color="#050505" metalness={0.0} roughness={1.0} />
      </mesh>
    </group>
  );
}

function AdaptiveComposer({ onDowngrade }: { onDowngrade: () => void }) {
  const frames = useRef(0);
  const accum = useRef(0);
  const done = useRef(false);

  useFrame((_, delta) => {
    if (done.current) return;
    frames.current += 1;
    accum.current += delta;
    if (accum.current >= 1.8) {
      if (frames.current / accum.current < 36) {
        done.current = true;
        onDowngrade();
      }
      frames.current = 0;
      accum.current = 0;
    }
  });

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={1.05}
        luminanceSmoothing={0.28}
        intensity={0.32}
      />
      <Noise opacity={0.012} />
      <Vignette eskil={false} offset={0.25} darkness={0.56} />
    </EffectComposer>
  );
}

function SceneContents({
  pointer,
  highQuality,
  onDowngrade,
}: {
  pointer: React.MutableRefObject<PointerState>;
  highQuality: boolean;
  onDowngrade: () => void;
}) {
  useStudioEnvironment();
  const metalMap = useBrushedMetalTexture();

  return (
    <>
      <fogExp2 attach="fog" args={["#080808", 0.048]} />
      <ambientLight intensity={0.26} color="#A0A0A0" />

      <CinematicCameraAndLights pointer={pointer} />
      <ObsidianCorridorFloor />
      <OrbitalSculpture pointer={pointer} metalMap={metalMap} />

      {highQuality && <AdaptiveComposer onDowngrade={onDowngrade} />}
    </>
  );
}

export default function GridScene3D({
  pointer,
  isVisible,
}: {
  pointer: React.MutableRefObject<PointerState>;
  isVisible: boolean;
}) {
  const [highQuality, setHighQuality] = useState(true);

  return (
    <Canvas
      shadows
      frameloop={isVisible ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.28, 6.8], fov: 44, near: 0.1, far: 65 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full"
    >
      <SceneContents
        pointer={pointer}
        highQuality={highQuality}
        onDowngrade={() => setHighQuality(false)}
      />
    </Canvas>
  );
}
