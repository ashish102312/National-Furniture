import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export const DURATION = 24;
export const STAGES = [
  { at: 0, label: 'Solid Teak Plinth' },
  { at: 4, label: 'Mortise & Tenon Frame' },
  { at: 8, label: 'Belgian Linen Cushioning' },
  { at: 12, label: 'Accent Pillows & Brass' },
  { at: 16, label: 'Architectural Lighting' },
  { at: 20, label: 'Ready for Your Residence' },
];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const easeOutCubic = (x) => 1 - Math.pow(1 - clamp(x), 3);
const smoothStep = (a, b, x) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const lerp = (a, b, k) => a + (b - a) * k;

function woodTexture(base, dark) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 65; i++) {
    g.strokeStyle = i % 4 === 0 ? dark : 'rgba(0,0,0,0.06)';
    g.globalAlpha = 0.2 + Math.random() * 0.25;
    g.lineWidth = 0.6 + Math.random() * 1.4;
    g.beginPath();
    const y = Math.random() * 256;
    g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x * 0.025 + i) * 3);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function ArchitecturalScene({ reduced, paused, jump, onStage }) {
  const { camera, size, invalidate } = useThree();
  const T = useRef(reduced ? 21 : 0);
  const last = useRef(-1);
  const sofaGroup = useRef();
  const plinthParts = useRef([]);
  const frameParts = useRef([]);
  const cushions = useRef([]);
  const pillows = useRef([]);
  const brassRing = useRef();
  const keyLight = useRef();
  const rimLight = useRef();
  const hovered = useRef(false);

  const teakMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: woodTexture('#7C5230', '#4A2E1A'), roughness: 0.45, metalness: 0.05 }),
    []
  );
  const darkTeakMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: woodTexture('#4D321E', '#2A1A0E'), roughness: 0.5 }),
    []
  );
  const linenMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#EAE1D0', roughness: 0.92 }),
    []
  );
  const brassMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#C9A15C', metalness: 0.85, roughness: 0.25 }),
    []
  );
  const mobile = size.width < 700;

  useEffect(() => {
    if (jump.current != null) {
      T.current = jump.current;
      jump.current = null;
      invalidate();
    }
  });

  useFrame((state, dtRaw) => {
    if (jump.current != null) {
      T.current = jump.current;
      jump.current = null;
    }
    const dt = Math.min(dtRaw, 0.05);
    if (!reduced && !paused.current) T.current = (T.current + dt) % DURATION;

    const t = T.current;
    const now = state.clock.elapsedTime;
    const stage = STAGES.reduce((a, s, i) => (t >= s.at ? i : a), 0);
    if (stage !== last.current) {
      last.current = stage;
      onStage(stage, t);
    }

    const outro = 1 - smoothStep(23.1, 24, t);
    const reveal = smoothStep(16, 20.5, t) * outro;

    // 1. Solid Teak Plinth & Legs (0s - 4s)
    plinthParts.current.forEach((g, i) => {
      if (!g) return;
      const p = easeOutCubic((t - i * 0.45) / 1.1) * outro;
      g.visible = p > 0.01;
      g.scale.setScalar(Math.max(p, 0.001));
      g.position.y = (1 - p) * 0.45;
    });

    // 2. Mortise & Tenon Frame (4s - 8s)
    frameParts.current.forEach((g, i) => {
      if (!g) return;
      const p = easeOutCubic((t - (4 + i * 0.7)) / 1.2) * outro;
      g.visible = p > 0.01;
      g.scale.setScalar(Math.max(p, 0.001));
      g.position.y = (1 - p) * 0.8;
    });

    // 3. Belgian Linen Cushioning (8s - 12s)
    cushions.current.forEach((g, i) => {
      if (!g) return;
      const p = easeOutCubic((t - (8 + i * 0.55)) / 1.1) * outro;
      g.visible = p > 0.01;
      g.scale.setScalar(Math.max(p, 0.001));
      g.position.y = (1 - p) * 0.9;
    });

    // 4. Accent Pillows & Brass (12s - 16s)
    pillows.current.forEach((g, i) => {
      if (!g) return;
      const p = easeOutCubic((t - (12 + i * 0.65)) / 1.0) * outro;
      g.visible = p > 0.01;
      g.scale.setScalar(Math.max(p, 0.001));
      g.position.y = (1 - p) * 1.0;
    });

    // 5 & 6. Architectural Lighting & Smooth Turntable
    const hov = hovered.current ? 1 : 0;
    const baseRot = reduced ? 0.25 : Math.sin(now * 0.35) * 0.22 + reveal * 0.25;
    sofaGroup.current.rotation.y = lerp(sofaGroup.current.rotation.y, baseRot + hov * 0.14, 0.04);
    sofaGroup.current.scale.setScalar(lerp(sofaGroup.current.scale.x, 1 + hov * 0.025, 0.06));

    if (brassRing.current) {
      brassRing.current.material.opacity = 0.25 + reveal * 0.45 + hov * 0.2;
    }
    if (keyLight.current) {
      keyLight.current.intensity = 2.2 + reveal * 1.1 + hov * 0.4;
    }
    if (rimLight.current) {
      rimLight.current.intensity = 1.4 + reveal * 1.2;
    }

    // Refined camera parallax
    const asp = size.width / size.height;
    const zb = asp < 0.8 ? 13.5 : asp < 1.2 ? 10.8 : 8.8;
    const sc = reduced ? 0 : clamp(window.scrollY / (window.innerHeight * 0.9));
    const px = reduced ? 0 : state.pointer.x;
    const py = reduced ? 0 : state.pointer.y;
    const tx = px * 0.9 - sc * 1.1;
    const ty = 2.65 - py * 0.28 + sc * 0.4;
    const tz = zb - reveal * 0.9 - sc * 0.6;
    camera.position.lerp(new THREE.Vector3(tx, ty, tz), reduced ? 1 : 0.05);
    camera.lookAt(0, 0.65, 0);
  });

  const Plinth = ({ i, children }) => <group ref={(el) => (plinthParts.current[i] = el)}>{children}</group>;
  const Frame = ({ i, children }) => <group ref={(el) => (frameParts.current[i] = el)}>{children}</group>;
  const Cushion = ({ i, children }) => <group ref={(el) => (cushions.current[i] = el)}>{children}</group>;
  const Pillow = ({ i, pos, rot, color, s = 1 }) => (
    <group ref={(el) => (pillows.current[i] = el)} position={[pos[0], 0, pos[2]]}>
      <group position={[0, pos[1], 0]} rotation={rot} scale={s}>
        <RoundedBox args={[0.58, 0.52, 0.18]} radius={0.08} smoothness={4} castShadow>
          <meshStandardMaterial color={color} roughness={0.95} />
        </RoundedBox>
      </group>
    </group>
  );

  return (
    <>
      <hemisphereLight args={['#FFF6E8', '#7A5B3E', 0.85]} />
      <directionalLight
        ref={keyLight}
        position={[-4.5, 8, 5.5]}
        intensity={2.2}
        color="#FFE7C2"
        castShadow
        shadow-mapSize={mobile ? [1024, 1024] : [2048, 2048]}
        shadow-camera-left={-6}
        shadow-camera-right={6}
        shadow-camera-top={6}
        shadow-camera-bottom={-6}
        shadow-bias={-0.0004}
        shadow-radius={4}
      />
      <directionalLight ref={rimLight} position={[5, 5, -4]} intensity={1.4} color="#FFD7A3" />
      <fog attach="fog" args={['#F4EADA', 14, 28]} />

      {/* Architectural Gallery Plinth */}
      <mesh receiveShadow position={[0, -0.18, 0]}>
        <cylinderGeometry args={[4.4, 4.6, 0.36, 64]} />
        <meshStandardMaterial color="#2C241E" roughness={0.55} />
      </mesh>
      <mesh receiveShadow position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[4.35, 64]} />
        <meshStandardMaterial color="#E6DCCB" roughness={0.9} />
      </mesh>
      <mesh ref={brassRing} position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[3.15, 3.22, 72]} />
        <meshBasicMaterial color="#C9A15C" transparent opacity={0.35} />
      </mesh>

      {/* Bespoke Sofa Centerpiece */}
      <group
        ref={sofaGroup}
        position={[0, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          hovered.current = true;
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          hovered.current = false;
          document.body.style.cursor = '';
        }}
      >
        {/* Plinth & Brass-tipped Legs */}
        <Plinth i={0}>
          <mesh castShadow receiveShadow position={[0, 0.36, 0]}>
            <boxGeometry args={[3.28, 0.24, 1.32]} />
            <primitive object={teakMat} attach="material" />
          </mesh>
        </Plinth>
        <Plinth i={1}>
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((z) => (
              <group key={`${x}${z}`} position={[x * 1.46, 0.12, z * 0.52]}>
                <mesh castShadow>
                  <cylinderGeometry args={[0.065, 0.045, 0.24, 14]} />
                  <primitive object={darkTeakMat} attach="material" />
                </mesh>
                <mesh position={[0, -0.09, 0]}>
                  <cylinderGeometry args={[0.048, 0.045, 0.06, 14]} />
                  <primitive object={brassMat} attach="material" />
                </mesh>
              </group>
            ))
          )}
        </Plinth>

        {/* Back & Arm Frame */}
        <Frame i={0}>
          <mesh castShadow position={[0, 0.86, -0.55]}>
            <boxGeometry args={[3.28, 0.76, 0.2]} />
            <primitive object={teakMat} attach="material" />
          </mesh>
        </Frame>
        <Frame i={1}>
          <mesh castShadow position={[-1.5, 0.76, 0]}>
            <boxGeometry args={[0.26, 0.56, 1.32]} />
            <primitive object={teakMat} attach="material" />
          </mesh>
        </Frame>
        <Frame i={2}>
          <mesh castShadow position={[1.5, 0.76, 0]}>
            <boxGeometry args={[0.26, 0.56, 1.32]} />
            <primitive object={teakMat} attach="material" />
          </mesh>
        </Frame>

        {/* Belgian Linen Cushions */}
        {[-1, 1].map((x, i) => (
          <Cushion key={`seat-${x}`} i={i}>
            <group position={[x * 0.68, 0.65, 0.12]}>
              <RoundedBox args={[1.32, 0.28, 0.96]} radius={0.09} smoothness={4} castShadow receiveShadow>
                <primitive object={linenMat} attach="material" />
              </RoundedBox>
            </group>
          </Cushion>
        ))}
        {[-1, 1].map((x, i) => (
          <Cushion key={`back-${x}`} i={2 + i}>
            <group position={[x * 0.68, 1.04, -0.32]} rotation={[-0.14, 0, 0]}>
              <RoundedBox args={[1.32, 0.6, 0.28]} radius={0.1} smoothness={4} castShadow>
                <primitive object={linenMat} attach="material" />
              </RoundedBox>
            </group>
          </Cushion>
        ))}
        {[-1, 1].map((x, i) => (
          <Cushion key={`arm-${x}`} i={4 + i}>
            <group position={[x * 1.48, 0.8, 0]}>
              <RoundedBox args={[0.32, 0.56, 1.34]} radius={0.11} smoothness={4} castShadow>
                <primitive object={linenMat} attach="material" />
              </RoundedBox>
            </group>
          </Cushion>
        ))}

        {/* Accent Pillows */}
        <Pillow i={0} pos={[-0.86, 1.08, 0.06]} rot={[-0.1, 0.35, 0.05]} color="#C9A15C" />
        <Pillow i={1} pos={[0.86, 1.08, 0.06]} rot={[-0.1, -0.3, -0.05]} color="#6F7B63" />
        <Pillow i={2} pos={[0.1, 1.02, 0.22]} rot={[-0.14, 0.12, 0.15]} color="#5E3B25" s={0.85} />
      </group>
    </>
  );
}

export default function WorkshopScene({ reduced, paused, jump, onStage, visible }) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 700;
  return (
    <Canvas
      shadows="soft"
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ fov: 30, position: [0, 2.7, 9.2], near: 0.5, far: 50 }}
      frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.06;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
      aria-label="Interactive 3D architectural showcase of a bespoke solid-teak and Belgian linen sofa"
      role="img"
    >
      <ArchitecturalScene reduced={reduced} paused={paused} jump={jump} onStage={onStage} />
    </Canvas>
  );
}
