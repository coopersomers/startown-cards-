/**
 * Shared GLSL for the Star Town universe.
 * All materials are additive-light, transform-only, 60fps-friendly.
 */

/* Holographic trading card — rounded-corner SDF mask, cosmic gradient,
   drifting foil band, fresnel rim, pointer-tracked specular light. */
export const cardVertex = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const cardFragment = /* glsl */ `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  uniform float uTime;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uGlow;
  uniform vec2 uPointer;   // 0..1 in card UV space
  uniform float uHover;    // 0..1

  float rbox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) - r;
  }

  void main() {
    vec2 p = vUv - 0.5;
    float d = rbox(p, vec2(0.5, 0.5), 0.065);
    if (d > 0.0) discard;

    // Base cosmic gradient with slow drift
    float g = vUv.y + 0.12 * sin(uTime * 0.35 + vUv.x * 4.0);
    vec3 col = mix(uColorB, uColorA, g);

    // Star-dust sparkle
    vec2 cell = floor(vUv * 42.0);
    float h = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5453);
    float tw = smoothstep(0.985, 1.0, h) *
               (0.5 + 0.5 * sin(uTime * 2.0 + h * 40.0));
    col += tw * vec3(1.0);

    // Foil band sweeping diagonally
    float band = fract(vUv.x * 0.9 - vUv.y * 0.55 + uTime * 0.06);
    float foilMask = smoothstep(0.32, 0.5, band) * smoothstep(0.68, 0.5, band);
    vec3 rainbow = 0.5 + 0.5 * cos(6.28318 * (vUv.x + vUv.y + uTime * 0.04)
                   + vec3(0.0, 2.1, 4.2));
    col += foilMask * rainbow * (0.22 + uHover * 0.28);

    // Pointer specular
    float spec = exp(-16.0 * length(vUv - uPointer));
    col += spec * (0.35 + uHover * 0.45) * vec3(0.85, 0.95, 1.0);

    // Fresnel rim in glow color
    float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 2.2);
    col += fres * uGlow * 0.55;

    // Inner frame line
    float frame = smoothstep(0.012, 0.0, abs(d + 0.045)) * 0.5;
    col += frame * uGlow;

    // Border glow at the very edge
    float edge = smoothstep(0.02, 0.0, -d);
    col = mix(col, uGlow * 1.15, edge * 0.55);

    gl_FragColor = vec4(col, 1.0);
  }
`;

/* Nebula backdrop — fbm noise blended through midnight/royal/cyan. */
export const nebulaVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const nebulaFragment = /* glsl */ `
  varying vec2 vUv;
  uniform float uTime;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
               mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = p * 2.03 + vec2(3.1, 1.7);
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 3.0;
    float t = uTime * 0.02;
    float n1 = fbm(p * 1.2 + vec2(t, -t * 0.6));
    float n2 = fbm(p * 2.2 - vec2(t * 0.8, t * 0.4) + n1);

    vec3 deep = vec3(0.016, 0.016, 0.05);
    vec3 royal = vec3(0.20, 0.09, 0.48);
    vec3 cyan = vec3(0.05, 0.45, 0.55);

    vec3 col = deep;
    col = mix(col, royal, smoothstep(0.35, 0.85, n1) * 0.85);
    col = mix(col, cyan, smoothstep(0.55, 0.95, n2) * 0.5);

    // Radial falloff keeps edges pure space
    float fall = 1.0 - smoothstep(0.25, 0.75, length(vUv - 0.5));
    col *= fall;

    gl_FragColor = vec4(col, fall * 0.9);
  }
`;

/* Round twinkling star points. */
export const starVertex = /* glsl */ `
  attribute float aSize;
  attribute float aSeed;
  varying float vSeed;
  uniform float uTime;
  void main() {
    vSeed = aSeed;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float tw = 0.75 + 0.45 * sin(uTime * (0.6 + aSeed) + aSeed * 40.0);
    gl_PointSize = aSize * tw * (140.0 / -mv.z);
    gl_Position = projectionMatrix * mv;
  }
`;

export const starFragment = /* glsl */ `
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d);
    vec3 cool = vec3(0.62, 0.83, 1.0);
    vec3 warm = vec3(0.95, 0.85, 0.6);
    vec3 violet = vec3(0.75, 0.62, 1.0);
    vec3 col = vSeed < 0.15 ? warm : (vSeed < 0.45 ? violet : cool);
    gl_FragColor = vec4(col, a * 0.9);
  }
`;

/* Crystal vault core — pulsing energy sphere. */
export const coreVertex = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vNormal = normalize(mat3(modelMatrix) * normal);
    vView = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

export const coreFragment = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vView;
  uniform float uTime;
  void main() {
    float fres = pow(1.0 - abs(dot(normalize(vNormal), normalize(vView))), 1.6);
    float pulse = 0.75 + 0.25 * sin(uTime * 1.4);
    vec3 col = mix(vec3(0.25, 0.12, 0.55), vec3(0.13, 0.83, 0.93), fres);
    gl_FragColor = vec4(col * pulse, fres * 0.9 + 0.1);
  }
`;
