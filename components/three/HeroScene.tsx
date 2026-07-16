'use client';

/**
 * The Star Town universe — R3F hero scene.
 *
 * Layers (back to front):
 *   nebula shader plane → 6k twinkling star points → meteor streaks →
 *   crystal vault (wireframe icosahedron + energy core) →
 *   six holo-foil cards in slow orbit.
 *
 * Camera drifts toward the cursor; everything is transform/uniform
 * driven — no per-frame allocations, no post-processing passes.
 */

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import {
  cardVertex,
  cardFragment,
  nebulaVertex,
  nebulaFragment,
  starVertex,
  starFragment,
  coreVertex,
  coreFragment,
} from './shaders';

const pointer = { x: 0, y: 0 };

function CameraRig() {
  useFrame(({ camera }) => {
    camera.position.x += (pointer.x * 1.1 - camera.position.x) * 0.04;
    camera.position.y += (-pointer.y * 0.7 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

function Nebula() {
  const mat = useRef<THREE.ShaderMaterial>(null);
  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime;
  });
  return (
    <mesh position={[0, 0, -26]} scale={[90, 52, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        ref={mat}
        vertexShader={nebulaVertex}
        fragmentShader={nebulaFragment}
        uniforms={{ uTime: { value: 0 } }}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function Stars({ count = 5500 }: { count?: number }) {
  const mat = useRef<THREE.ShaderMaterial>(null);
  const group = useRef<THREE.Group>(null);

  const { positions, sizes, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const sizes = new Float32Array(count);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 18 + Math.random() * 42;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      positions[i * 3 + 2] = r * Math.cos(phi) - 12;
      sizes[i] = 0.4 + Math.random() * 1.4;
      seeds[i] = Math.random();
    }
    return { positions, sizes, seeds };
  }, [count]);

  useFrame(({ clock }) => {
    if (mat.current) mat.current.uniforms.uTime.value = clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = clock.elapsedTime * 0.008 + pointer.x * 0.05;
      group.current.rotation.x = pointer.y * 0.03;
    }
  });

  return (
    <group ref={group}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-aSize" args={[sizes, 1]} />
          <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
        </bufferGeometry>
        <shaderMaterial
          ref={mat}
          vertexShader={starVertex}
          fragmentShader={starFragment}
          uniforms={{ uTime: { value: 0 } }}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function Meteors({ count = 5 }: { count?: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  const meta = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        speed: 6 + Math.random() * 5,
        offset: i * 7 + Math.random() * 8,
        y: 2 + Math.random() * 6,
        z: -14 - Math.random() * 8,
      })),
    [count],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    meta.forEach((m, i) => {
      const mesh = refs.current[i];
      if (!mesh) return;
      const cycle = 24;
      const local = ((t * m.speed + m.offset) % (cycle * m.speed)) / m.speed;
      const x = 26 - local * m.speed;
      mesh.position.set(x, m.y - (26 - x) * 0.18, m.z);
      const mat = mesh.material as THREE.MeshBasicMaterial;
      mat.opacity = x > -26 && x < 26 ? 0.75 : 0;
    });
  });

  return (
    <>
      {meta.map((m, i) => (
        <mesh
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          rotation={[0, 0, -0.18]}
        >
          <planeGeometry args={[3.2, 0.025]} />
          <meshBasicMaterial
            color="#9be8ff"
            transparent
            opacity={0}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </>
  );
}

function Vault() {
  const outer = useRef<THREE.Mesh>(null);
  const inner = useRef<THREE.Mesh>(null);
  const coreMat = useRef<THREE.ShaderMaterial>(null);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (outer.current) {
      outer.current.rotation.y = t * 0.12;
      outer.current.rotation.x = Math.sin(t * 0.2) * 0.2;
    }
    if (inner.current) {
      inner.current.rotation.y = -t * 0.2;
      inner.current.position.y = Math.sin(t * 0.7) * 0.12;
    }
    if (coreMat.current) coreMat.current.uniforms.uTime.value = t;
  });

  return (
    <group position={[0, 0.1, -2]}>
      <mesh ref={outer}>
        <icosahedronGeometry args={[2.1, 1]} />
        <meshBasicMaterial
          color="#6D28D9"
          wireframe
          transparent
          opacity={0.32}
        />
      </mesh>
      <mesh ref={inner}>
        <icosahedronGeometry args={[0.85, 2]} />
        <shaderMaterial
          ref={coreMat}
          vertexShader={coreVertex}
          fragmentShader={coreFragment}
          uniforms={{ uTime: { value: 0 } }}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
    </group>
  );
}

const CARD_PALETTES: [string, string, string][] = [
  ['#67E8F9', '#0E1430', '#22D3EE'],
  ['#F5C518', '#3B1D8F', '#E9C46A'],
  ['#A78BFA', '#141B3C', '#8B5CF6'],
  ['#FB923C', '#7C2D12', '#F97316'],
  ['#E879F9', '#312E81', '#C084FC'],
  ['#5EEAD4', '#134E4A', '#2DD4BF'],
];

function OrbitCards() {
  const mats = useRef<(THREE.ShaderMaterial | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    mats.current.forEach((m, i) => {
      if (!m) return;
      m.uniforms.uTime.value = t + i * 3.7;
      m.uniforms.uPointer.value.set(
        0.5 + pointer.x * 0.4,
        0.5 - pointer.y * 0.4,
      );
    });
  });

  return (
    <group position={[0, -0.15, 0]}>
      {CARD_PALETTES.map((pal, i) => (
        <CardMesh
          key={i}
          index={i}
          baseAngle={(i / CARD_PALETTES.length) * Math.PI * 2}
          palette={pal}
          registerMat={(m) => {
            mats.current[i] = m;
          }}
        />
      ))}
    </group>
  );
}

function CardMesh({
  index,
  baseAngle,
  palette,
  registerMat,
}: {
  index: number;
  baseAngle: number;
  palette: [string, string, string];
  registerMat: (m: THREE.ShaderMaterial | null) => void;
}) {
  const mesh = useRef<THREE.Mesh>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(palette[0]) },
      uColorB: { value: new THREE.Color(palette[1]) },
      uGlow: { value: new THREE.Color(palette[2]) },
      uPointer: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
    }),
    [palette],
  );

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    if (!mesh.current) return;
    // Elliptical orbit compressed in z and pushed behind the copy plane,
    // so cards frame the headline instead of eclipsing it.
    const angle = baseAngle + t * 0.06;
    const x = Math.cos(angle) * 5.6;
    const z = Math.sin(angle) * 2.2 - 3.2;
    mesh.current.position.set(
      x,
      Math.sin(t * 0.5 + index * 1.3) * 0.55 - 0.1,
      z,
    );
    mesh.current.rotation.y = x * 0.09 + Math.sin(t * 0.3 + index) * 0.18;
    mesh.current.rotation.x = Math.sin(t * 0.4 + index * 2.1) * 0.1;
    mesh.current.rotation.z = Math.cos(t * 0.35 + index) * 0.06;
  });

  return (
    <mesh ref={mesh}>
      <planeGeometry args={[1.45, 2.03]} />
      <shaderMaterial
        ref={registerMat}
        vertexShader={cardVertex}
        fragmentShader={cardFragment}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function PointerTracker() {
  const { gl } = useThree();
  useMemo(() => {
    const onMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [gl]);
  return null;
}

export default function HeroScene({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 50 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      frameloop={reduced ? 'demand' : 'always'}
      aria-hidden="true"
    >
      <PointerTracker />
      {!reduced && <CameraRig />}
      <Nebula />
      <Stars count={reduced ? 1800 : 5500} />
      {!reduced && <Meteors />}
      <Vault />
      <OrbitCards />
    </Canvas>
  );
}
