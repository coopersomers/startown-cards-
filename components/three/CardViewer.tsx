'use client';

/**
 * Interactive 3D card viewer for product pages.
 * Drag to rotate with momentum, wheel/pinch to zoom, cursor drives
 * the specular light across the holographic foil. Idles with a slow
 * presentation spin when untouched.
 */

import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import type { Product } from '@/lib/products';
import { cardVertex, cardFragment } from './shaders';

function ViewerCard({ product }: { product: Product }) {
  const mesh = useRef<THREE.Mesh>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const drag = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    velX: 0,
    velY: 0,
    rotX: -0.08,
    rotY: -0.35,
    idle: 0,
  });

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColorA: { value: new THREE.Color(product.art.c1) },
      uColorB: { value: new THREE.Color(product.art.c2) },
      uGlow: { value: new THREE.Color(product.art.glow) },
      uPointer: { value: new THREE.Vector2(0.5, 0.4) },
      uHover: { value: 0.35 },
    }),
    [product],
  );

  useFrame(({ clock }) => {
    const d = drag.current;
    const t = clock.elapsedTime;
    if (mat.current) mat.current.uniforms.uTime.value = t;
    if (!mesh.current) return;

    if (!d.active) {
      // momentum + gentle idle presentation spin
      d.rotY += d.velY;
      d.rotX += d.velX;
      d.velY *= 0.94;
      d.velX *= 0.94;
      d.idle = Math.min(1, d.idle + 0.004);
      d.rotY += 0.0035 * d.idle;
    }
    d.rotX = THREE.MathUtils.clamp(d.rotX, -0.9, 0.9);
    mesh.current.rotation.set(d.rotX, d.rotY, 0);
    mesh.current.position.y = Math.sin(t * 0.8) * 0.06;
  });

  return (
    <mesh
      ref={mesh}
      onPointerDown={(e) => {
        const d = drag.current;
        d.active = true;
        d.idle = 0;
        d.lastX = e.clientX;
        d.lastY = e.clientY;
        (e.target as Element).setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (mat.current && e.uv) {
          mat.current.uniforms.uPointer.value.set(e.uv.x, 1 - e.uv.y);
        }
        if (!d.active) return;
        const dx = (e.clientX - d.lastX) / 140;
        const dy = (e.clientY - d.lastY) / 180;
        d.rotY += dx;
        d.rotX += dy;
        d.velY = dx * 0.4;
        d.velX = dy * 0.4;
        d.lastX = e.clientX;
        d.lastY = e.clientY;
      }}
      onPointerUp={(e) => {
        drag.current.active = false;
        (e.target as Element).releasePointerCapture(e.pointerId);
      }}
      onPointerOver={() => {
        if (mat.current) mat.current.uniforms.uHover.value = 0.85;
        document.body.style.cursor = 'grab';
      }}
      onPointerOut={() => {
        if (mat.current) mat.current.uniforms.uHover.value = 0.35;
        document.body.style.cursor = '';
      }}
    >
      <planeGeometry args={[2.5, 3.5]} />
      <shaderMaterial
        ref={mat}
        vertexShader={cardVertex}
        fragmentShader={cardFragment}
        uniforms={uniforms}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function ZoomRig() {
  useFrame(({ camera }) => {
    camera.position.z += (zoomTarget.z - camera.position.z) * 0.08;
  });
  return null;
}

const zoomTarget = { z: 5.6 };

export default function CardViewer({ product }: { product: Product }) {
  return (
    <div
      className="h-full w-full"
      onWheel={(e) => {
        zoomTarget.z = THREE.MathUtils.clamp(
          zoomTarget.z + e.deltaY * 0.0022,
          3.2,
          6.5,
        );
      }}
      role="img"
      aria-label={`Interactive 3D view of ${product.name} — drag to rotate, scroll to zoom`}
    >
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 42 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <ZoomRig />
        <ViewerCard product={product} />
      </Canvas>
    </div>
  );
}
