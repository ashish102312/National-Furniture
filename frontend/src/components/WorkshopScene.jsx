import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

export const DURATION = 30;
export const STAGES = [
  { at: 0, label: 'Timber arrives' },
  { at: 3, label: 'Measured & cut' },
  { at: 8.5, label: 'Frame assembled' },
  { at: 15, label: 'Upholstered' },
  { at: 21, label: 'Finishing touches' },
  { at: 25, label: 'Ready for your home' },
];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (a, b, x) => {
  const k = clamp((x - a) / (b - a));
  return k * k * (3 - 2 * k);
};
const lerp = (a, b, k) => a + (b - a) * k;
const backOut = (k) => {
  const c = 1.9;
  return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2);
};
const lerpAngle = (a, b, k) => {
  let d = ((b - a + Math.PI) % (2 * Math.PI)) - Math.PI;
  if (d < -Math.PI) d += 2 * Math.PI;
  return a + d * k;
};

function woodTexture(base, dark, vertical = false) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = base;
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 70; i++) {
    g.strokeStyle = i % 5 === 0 ? dark : 'rgba(0,0,0,0.07)';
    g.globalAlpha = 0.25 + Math.random() * 0.3;
    g.lineWidth = 0.6 + Math.random() * 1.6;
    g.beginPath();
    const y = Math.random() * 256;
    g.moveTo(0, y);
    for (let x = 0; x <= 256; x += 32) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 4);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  if (vertical) t.rotation = Math.PI / 2;
  return t;
}

function Worker({ r, shirt, apron, hat, hatColor, skin = '#F3C9A5', hand }) {
  const s = (k) => (el) => {
    r[k] = el;
  };
  const mat = (c, rough = 0.8) => <meshStandardMaterial color={c} roughness={rough} />;
  const Arm = ({ side, name }) => (
    <group ref={s(name)} position={[side * 0.36, 0.84, 0]}>
      <mesh castShadow position={[0, -0.2, 0]}>
        <capsuleGeometry args={[0.085, 0.24, 4, 8]} />
        {mat(shirt)}
      </mesh>
      <mesh castShadow position={[0, -0.47, 0]}>
        <sphereGeometry args={[0.095, 12, 10]} />
        {mat(skin, 0.6)}
      </mesh>
      {side > 0 && hand && <group position={[0, -0.47, 0.04]}>{hand}</group>}
    </group>
  );
  const Leg = ({ side, name }) => (
    <group ref={s(name)} position={[side * 0.14, 0.34, 0]}>
      <mesh castShadow position={[0, -0.14, 0]}>
        <capsuleGeometry args={[0.1, 0.14, 4, 8]} />
        {mat('#4A3A30')}
      </mesh>
      <mesh castShadow position={[0, -0.3, 0.05]}>
        <boxGeometry args={[0.2, 0.1, 0.28]} />
        {mat('#2E2520', 0.5)}
      </mesh>
    </group>
  );
  return (
    <group
      ref={s('root')}
      onPointerOver={(e) => {
        e.stopPropagation();
        r.hov = true;
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        r.hov = false;
        document.body.style.cursor = '';
      }}
    >
      <Leg side={-1} name="legL" />
      <Leg side={1} name="legR" />
      <group ref={s('body')}>
        <mesh castShadow position={[0, 0.6, 0]}>
          <capsuleGeometry args={[0.28, 0.3, 6, 14]} />
          {mat(shirt)}
        </mesh>
        <mesh castShadow position={[0, 0.52, 0.255]}>
          <boxGeometry args={[0.4, 0.42, 0.05]} />
          {mat(apron, 0.9)}
        </mesh>
        <Arm side={-1} name="armL" />
        <Arm side={1} name="armR" />
        <group ref={s('head')} position={[0, 1.2, 0]}>
          <mesh castShadow>
            <sphereGeometry args={[0.34, 24, 18]} />
            {mat(skin, 0.55)}
          </mesh>
          {[-1, 1].map((x) => (
            <group key={x}>
              <mesh position={[x * 0.12, 0.03, 0.3]}>
                <sphereGeometry args={[0.045, 10, 8]} />
                <meshStandardMaterial color="#2A1F1A" roughness={0.2} />
              </mesh>
              <mesh position={[x * 0.115, 0.045, 0.335]}>
                <sphereGeometry args={[0.012, 6, 6]} />
                <meshBasicMaterial color="#fff" />
              </mesh>
              <mesh position={[x * 0.2, -0.07, 0.26]} scale={[1, 0.6, 0.4]}>
                <sphereGeometry args={[0.06, 8, 8]} />
                <meshStandardMaterial color="#F0A58F" roughness={0.9} />
              </mesh>
            </group>
          ))}
          <mesh position={[0, -0.06, 0.32]} scale={[1, 0.5, 0.4]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshStandardMaterial color="#D98F7A" />
          </mesh>
          {hat === 'hard' && (
            <group position={[0, 0.2, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.36, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
                {mat(hatColor, 0.4)}
              </mesh>
              <mesh position={[0, 0.01, 0.1]}>
                <cylinderGeometry args={[0.4, 0.4, 0.04, 20]} />
                {mat(hatColor, 0.4)}
              </mesh>
            </group>
          )}
          {hat === 'cap' && (
            <group position={[0, 0.2, 0]}>
              <mesh castShadow>
                <sphereGeometry args={[0.355, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2]} />
                {mat(hatColor)}
              </mesh>
              <mesh position={[0, 0.0, 0.34]}>
                <boxGeometry args={[0.3, 0.03, 0.2]} />
                {mat(hatColor)}
              </mesh>
            </group>
          )}
          {hat === 'beret' && (
            <mesh castShadow position={[0.05, 0.32, 0]} scale={[1, 0.38, 1]}>
              <sphereGeometry args={[0.34, 20, 12]} />
              {mat(hatColor, 0.95)}
            </mesh>
          )}
        </group>
      </group>
    </group>
  );
}

const Plank = ({ len = 1.3, mat, ...p }) => (
  <mesh castShadow receiveShadow {...p} material={mat}>
    <boxGeometry args={[len, 0.07, 0.24]} />
  </mesh>
);

function Scene({ reduced, paused, jump, onStage }) {
  const { camera, size, invalidate } = useThree();
  const T = useRef(reduced ? 27.2 : 0);
  const last = useRef(-1);
  const W = useRef({ A: {}, B: {}, C: {}, D: {}, E: {} }).current;
  const parts = useRef([]);
  const cushions = useRef([]);
  const pillows = useRef([]);
  const sofaG = useRef();
  const sofaHover = useRef(false);
  const carried = useRef();
  const pile = useRef();
  const cutA = useRef();
  const cutB = useRef();
  const glow = useRef();
  const key = useRef();
  const fabric = useRef();
  const tape = useRef();

  const wood = useMemo(
    () => new THREE.MeshStandardMaterial({ map: woodTexture('#8A5A36', '#5A3720'), roughness: 0.55 }),
    []
  );
  const plankMat = useMemo(
    () => new THREE.MeshStandardMaterial({ map: woodTexture('#C99A68', '#8E6439'), roughness: 0.6 }),
    []
  );
  const floorMat = useMemo(() => {
    const t = woodTexture('#B98B5C', '#7A5230');
    t.repeat.set(4, 4);
    return new THREE.MeshStandardMaterial({ map: t, roughness: 0.7 });
  }, []);
  const fabricMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#E9DDC9', roughness: 1 }),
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
    const outro = 1 - sm(29.4, 30, t);
    const show = sm(24.6, 26.5, t) * outro;

    // Sofa build
    const sg = sofaG.current;
    const k = (a, d = 0.9) => backOut(clamp((t - a) / d)) * outro;
    parts.current.forEach((g, i) => {
      if (!g) return;
      const p = k(8.5 + i * 1.3, 1.0);
      g.visible = p > 0.01;
      g.scale.setScalar(Math.max(p, 0.0001));
      g.position.y = (1 - clamp(p, 0, 1)) * 1.6;
    });
    cushions.current.forEach((g, i) => {
      if (!g) return;
      const p = k(15 + i * 0.9, 0.9);
      g.visible = p > 0.01;
      g.scale.setScalar(Math.max(p, 0.0001));
    });
    pillows.current.forEach((g, i) => {
      if (!g) return;
      const a = 21.2 + i * 1.1;
      const p = clamp((t - a) / 0.9);
      g.visible = p > 0 && outro > 0.01;
      const bounce = p < 1 ? Math.abs(Math.cos(p * Math.PI * 2.5)) * (1 - p) * 0.3 : 0;
      g.position.y = (1 - sm(0, 0.55, p)) * 2.2 + bounce;
      g.scale.setScalar(Math.max(outro, 0.001));
    });
    const hov = sofaHover.current ? 1 : 0;
    sg.rotation.y = lerp(sg.rotation.y, show * Math.sin(now * 0.6) * 0.14 + hov * 0.18, 0.06);
    sg.scale.setScalar(lerp(sg.scale.x, 1 + hov * 0.03 + show * 0.06, 0.08));
    glow.current.material.opacity = show * (0.35 + Math.sin(now * 2) * 0.08);
    key.current.intensity = 2.4 + show * 1.2;

    // Workers
    const face = (w, x, z, rate = 0.15) => {
      w.root.rotation.y = lerpAngle(
        w.root.rotation.y,
        Math.atan2(x - w.root.position.x, z - w.root.position.z),
        rate
      );
    };
    const walkPose = (w, ph, amt) => {
      w.legL.rotation.x = Math.sin(ph) * 0.65 * amt;
      w.legR.rotation.x = -Math.sin(ph) * 0.65 * amt;
      w.body.position.y = Math.abs(Math.sin(ph)) * 0.06 * amt;
    };
    const idle = (w, i) => {
      w.body.position.y = Math.sin(now * 2 + i) * 0.015;
      w.legL.rotation.x = w.legR.rotation.x = 0;
      w.armL.rotation.x = Math.sin(now * 1.5 + i) * 0.05;
      w.armL.rotation.z = 0.08;
      w.armR.rotation.z = -0.08;
    };
    const hop = (w) => {
      w.root.position.y = w.hov
        ? Math.abs(Math.sin(now * 9)) * 0.18
        : lerp(w.root.position.y, 0, 0.2);
      if (w.hov) w.armR.rotation.z = -2.4 + Math.sin(now * 12) * 0.4;
    };
    const wave = (w) => {
      w.armR.rotation.x = 0;
      w.armR.rotation.z = -2.5 + Math.sin(now * 8) * 0.35;
      w.head.rotation.z = Math.sin(now * 3) * 0.08;
    };
    const reset = (w) => {
      w.armL.rotation.set(0, 0, 0);
      w.armR.rotation.set(0, 0, 0);
      w.head.rotation.set(0, 0, 0);
      w.root.rotation.x = 0;
    };

    // A: plank carrier
    {
      const w = W.A;
      reset(w);
      const p = sm(0, 4, t);
      const walking = t < 4;
      const px = t < 4 ? lerp(7.2, 3.3, p) : lerp(3.3, 4.0, sm(25, 26, t));
      const pz = t < 4 ? lerp(3.4, 1.3, p) : lerp(1.3, 2.7, sm(25, 26, t));
      w.root.position.set(px, w.root.position.y, pz);
      if (walking) {
        face(w, 3.3, 1.3);
        walkPose(w, now * 8, 1);
        w.armL.rotation.x = w.armR.rotation.x = -1.35;
      } else {
        idle(w, 1);
        if (t < 5.5) w.armL.rotation.x = w.armR.rotation.x = -1.35 * (1 - sm(4, 4.8, t));
        face(w, 0, 6, 0.08);
      }
      carried.current.visible = t < 4.2;
      pile.current.visible = t >= 4.0 && t < 29.6;
      pile.current.scale.setScalar(Math.max(backOut(clamp((t - 4) / 0.6)), 0.001));
      if (show > 0.5) {
        face(w, 0, 8, 0.1);
        wave(w);
      }
      hop(w);
    }

    // B: measure and saw
    {
      const w = W.B;
      reset(w);
      w.root.position.set(-3.5, w.root.position.y, 0.6);
      face(w, -3.5, -0.4);
      if (t < 3) {
        idle(w, 2);
      } else if (t < 5.2) {
        w.armR.rotation.x = -1.2;
        w.armL.rotation.x = -1.1;
        w.armL.rotation.z = Math.sin(now * 2) * 0.25;
        w.body.position.y = 0;
        w.head.rotation.x = 0.2;
        tape.current.visible = true;
      } else if (t < 9) {
        const s = Math.sin(now * 10);
        w.armR.rotation.x = -1.2 + s * 0.35;
        w.armL.rotation.x = -0.9;
        w.body.position.y = 0;
        w.root.rotation.x = 0.12 + s * 0.03;
        tape.current.visible = false;
      } else {
        idle(w, 2);
        tape.current.visible = false;
        if (t > 9.4 && t < 25) face(w, 0, 0.6, 0.05);
      }
      const cut = sm(8, 9, t);
      cutA.current.position.x = -0.62 - cut * 0.08;
      cutB.current.position.x = 0.62 + cut * 0.08;
      cutA.current.position.y = cutB.current.position.y = 0.07;
      if (show > 0.5) {
        face(w, 0, 8, 0.1);
        wave(w);
      }
      hop(w);
    }

    // C: frame assembler
    {
      const w = W.C;
      reset(w);
      const mv = sm(7.6, 8.6, t);
      w.root.position.set(lerp(-3.0, -2.5, mv), w.root.position.y, lerp(1.9, 0.8, mv));
      if (t > 7.6 && t < 8.6) {
        walkPose(w, now * 8, 1);
        face(w, -1.6, 0.4);
      } else if (t >= 8.6 && t < 15) {
        face(w, -1.2, 0.3);
        const s = Math.max(0, Math.sin(now * 7));
        w.armR.rotation.x = -1.0 - s * 1.0;
        w.armL.rotation.x = -0.9;
        w.legL.rotation.x = w.legR.rotation.x = 0;
        w.body.position.y = 0;
        w.head.rotation.x = 0.15;
      } else {
        idle(w, 3);
        face(w, 0, 6, 0.06);
      }
      if (show > 0.5) {
        face(w, 0, 8, 0.1);
        wave(w);
      }
      hop(w);
    }

    // D: upholstery
    {
      const w = W.D;
      reset(w);
      const mv = sm(14.2, 15.2, t);
      w.root.position.set(lerp(3.2, 2.6, mv), w.root.position.y, lerp(2.4, 0.9, mv));
      if (t > 14.2 && t < 15.2) {
        walkPose(w, now * 8, 1);
        face(w, 1.6, 0.4);
      } else if (t >= 15.2 && t < 20.8) {
        face(w, 1.2, 0.3);
        const s = Math.sin(now * 6);
        w.armR.rotation.x = -1.1 + s * 0.4;
        w.armL.rotation.x = -1.0 - s * 0.3;
        w.legL.rotation.x = w.legR.rotation.x = 0;
        w.body.position.y = 0;
      } else {
        idle(w, 4);
        if (t > 8) face(w, 0, 6, 0.06);
      }
      fabric.current.visible = t > 14.2 && t < 21;
      fabric.current.rotation.z = now * 2;
      if (show > 0.5) {
        face(w, 0, 8, 0.1);
        wave(w);
      }
      hop(w);
    }

    // E: pillow placer
    {
      const w = W.E;
      reset(w);
      const p = sm(19.8, 21.0, t);
      const back = sm(24, 25.2, t);
      w.root.position.set(lerp(lerp(7.4, 0.9, p), 1.9, back), w.root.position.y, lerp(lerp(3.6, 2.2, p), 2.6, back));
      w.root.visible = t > 19.7;
      if (t > 19.8 && t < 21) {
        face(w, 0.9, 2.2);
        walkPose(w, now * 8, 1);
        w.armL.rotation.x = w.armR.rotation.x = -1.25;
      } else if (t >= 21 && t < 24) {
        face(w, 0, 0.3);
        const ph = ((t - 21.2) % 1.1) / 1.1;
        w.armL.rotation.x = w.armR.rotation.x = -1.2 - Math.sin(ph * Math.PI) * 0.7;
        w.legL.rotation.x = w.legR.rotation.x = 0;
        w.body.position.y = 0;
      } else if (t >= 24 && t < 25.2) {
        face(w, 1.9, 2.6);
        walkPose(w, now * 8, 1);
      } else {
        idle(w, 5);
        face(w, 0, 8, 0.1);
      }
      if (show > 0.5) wave(w);
      hop(w);
    }

    // Camera parallax
    const asp = size.width / size.height;
    const zb = asp < 0.8 ? 17 : asp < 1.2 ? 13.5 : 10.4;
    const sc = reduced ? 0 : clamp(window.scrollY / (window.innerHeight * 0.9));
    const px = reduced ? 0 : state.pointer.x;
    const py = reduced ? 0 : state.pointer.y;
    const tx = px * 1.3 - sc * 1.6;
    const ty = 3.5 - py * 0.35 + sc * 0.5 - show * 0.3;
    const tz = zb - show * 1.6 - sc * 0.8;
    camera.position.lerp(new THREE.Vector3(tx, ty, tz), reduced ? 1 : 0.05);
    camera.lookAt(0, 0.85, 0);
  });

  const Part = ({ i, children }) => <group ref={(el) => (parts.current[i] = el)}>{children}</group>;
  const Cush = ({ i, children }) => <group ref={(el) => (cushions.current[i] = el)}>{children}</group>;
  const Pillow = ({ i, pos, rot, color, s = 1 }) => (
    <group ref={(el) => (pillows.current[i] = el)} position={[pos[0], 0, pos[2]]}>
      <group position={[0, pos[1], 0]} rotation={rot} scale={s}>
        <RoundedBox args={[0.62, 0.55, 0.2]} radius={0.09} smoothness={4} castShadow>
          <meshStandardMaterial color={color} roughness={1} />
        </RoundedBox>
      </group>
    </group>
  );

  return (
    <>
      <hemisphereLight args={['#FFF2DC', '#8C6A48', 0.9]} />
      <directionalLight
        ref={key}
        position={[-5, 9, 6]}
        intensity={2.4}
        color="#FFE2B0"
        castShadow
        shadow-mapSize={mobile ? [1024, 1024] : [2048, 2048]}
        shadow-camera-left={-8}
        shadow-camera-right={8}
        shadow-camera-top={8}
        shadow-camera-bottom={-8}
        shadow-bias={-0.0004}
        shadow-radius={5}
      />
      <pointLight position={[0, 3.2, -3]} intensity={18} color="#FFC77A" distance={12} />
      <fog attach="fog" args={['#F4EADA', 16, 32]} />

      {/* Diorama base */}
      <mesh receiveShadow position={[0, -0.25, 0]}>
        <cylinderGeometry args={[6.6, 6.9, 0.5, 64]} />
        <meshStandardMaterial color="#3A2A1E" roughness={0.6} />
      </mesh>
      <mesh receiveShadow position={[0, 0.001, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[6.6, 64]} />
        <primitive object={floorMat} attach="material" />
      </mesh>

      {/* Walls & window */}
      <mesh receiveShadow castShadow position={[0, 2.4, -5.1]}>
        <boxGeometry args={[11.5, 4.8, 0.3]} />
        <meshStandardMaterial color="#EFE4D0" roughness={0.95} />
      </mesh>
      <mesh receiveShadow position={[-5.1, 2.4, -1.5]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[7, 4.8, 0.3]} />
        <meshStandardMaterial color="#E7D9C0" roughness={0.95} />
      </mesh>
      <mesh position={[0, 2.8, -4.93]}>
        <planeGeometry args={[3, 2]} />
        <meshBasicMaterial color="#FFE9B8" />
      </mesh>
      {[
        [-1.6, 0],
        [1.6, 0],
      ].map(([x]) => (
        <mesh key={x} position={[x, 2.8, -4.9]}>
          <boxGeometry args={[0.12, 2.1, 0.1]} />
          <primitive object={wood} attach="material" />
        </mesh>
      ))}
      <mesh position={[0, 2.8, -4.9]}>
        <boxGeometry args={[3.2, 0.1, 0.1]} />
        <primitive object={wood} attach="material" />
      </mesh>
      <mesh position={[0, 3.85, -4.9]}>
        <boxGeometry args={[3.2, 0.1, 0.1]} />
        <primitive object={wood} attach="material" />
      </mesh>
      <mesh position={[0, 1.75, -4.9]}>
        <boxGeometry args={[3.2, 0.1, 0.1]} />
        <primitive object={wood} attach="material" />
      </mesh>

      {/* Shelf + pendant lamps */}
      <mesh castShadow position={[-3.6, 2.2, -4.7]}>
        <boxGeometry args={[2.2, 0.1, 0.5]} />
        <primitive object={wood} attach="material" />
      </mesh>
      {[-4.2, -3.6, -3.0].map((x, i) => (
        <mesh key={x} castShadow position={[x, 2.45 + i * 0.05, -4.7]}>
          <cylinderGeometry args={[0.14, 0.18, 0.4 + i * 0.1, 12]} />
          <meshStandardMaterial color={['#C9A15C', '#EDE2CC', '#7C8B6A'][i]} roughness={0.5} />
        </mesh>
      ))}
      {[-1.4, 1.4].map((x) => (
        <group key={x} position={[x, 3.7, -1.2]}>
          <mesh position={[0, 0.6, 0]}>
            <cylinderGeometry args={[0.01, 0.01, 1.2, 4]} />
            <meshBasicMaterial color="#3A2A1E" />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI / 1.6]} />
            <meshStandardMaterial
              color="#D9B16A"
              emissive="#FFB84D"
              emissiveIntensity={0.7}
              roughness={0.35}
              metalness={0.6}
            />
          </mesh>
        </group>
      ))}

      {/* Rug & plant */}
      <mesh receiveShadow position={[0, 0.012, 0.6]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.9, 48]} />
        <meshStandardMaterial color="#D8C6A6" roughness={1} />
      </mesh>
      <mesh ref={glow} position={[0, 0.02, 0.3]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[2.3, 3.0, 64]} />
        <meshBasicMaterial color="#FFD98A" transparent opacity={0} depthWrite={false} />
      </mesh>
      <group position={[4.3, 0, -3.6]}>
        <mesh castShadow position={[0, 0.35, 0]}>
          <cylinderGeometry args={[0.35, 0.28, 0.7, 14]} />
          <meshStandardMaterial color="#C98B62" roughness={0.8} />
        </mesh>
        {[
          [0, 1.1, 0, 0.5],
          [0.25, 1.4, 0.1, 0.38],
          [-0.25, 1.35, -0.1, 0.4],
        ].map(([x, y, z, s], i) => (
          <mesh key={i} castShadow position={[x, y, z]}>
            <icosahedronGeometry args={[s, 1]} />
            <meshStandardMaterial color="#6F8A5B" roughness={0.9} flatShading />
          </mesh>
        ))}
      </group>

      {/* Workbench */}
      <group position={[-3.5, 0, -0.4]}>
        <mesh castShadow receiveShadow position={[0, 0.8, 0]}>
          <boxGeometry args={[2.4, 0.12, 0.8]} />
          <primitive object={wood} attach="material" />
        </mesh>
        {[-1, 1].flatMap((x) =>
          [-1, 1].map((z) => (
            <mesh key={`${x}${z}`} castShadow position={[x * 1.05, 0.38, z * 0.3]}>
              <boxGeometry args={[0.12, 0.76, 0.12]} />
              <primitive object={wood} attach="material" />
            </mesh>
          ))
        )}
        <group position={[0, 0.9, 0]}>
          <group ref={cutA}>
            <Plank len={1.25} mat={plankMat} />
          </group>
          <group ref={cutB}>
            <Plank len={1.25} mat={plankMat} />
          </group>
        </group>
        <mesh ref={tape} position={[0.5, 1.0, 0.25]} castShadow>
          <boxGeometry args={[0.2, 0.08, 0.2]} />
          <meshStandardMaterial color="#E4B94A" />
        </mesh>
      </group>

      {/* Plank pile */}
      <group ref={pile} position={[3.9, 0, 0.3]} rotation={[0, 0.3, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <Plank key={i} mat={plankMat} position={[0, 0.06 + i * 0.075, (i % 2) * 0.05]} />
        ))}
      </group>

      {/* Sofa */}
      <group
        ref={sofaG}
        position={[0, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          sofaHover.current = true;
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          sofaHover.current = false;
          document.body.style.cursor = '';
        }}
      >
        <Part i={0}>
          <mesh castShadow receiveShadow position={[0, 0.37, 0]}>
            <boxGeometry args={[3.2, 0.3, 1.3]} />
            <primitive object={wood} attach="material" />
          </mesh>
        </Part>
        <Part i={1}>
          {[-1, 1].flatMap((x) =>
            [-1, 1].map((z) => (
              <mesh key={`${x}${z}`} castShadow position={[x * 1.45, 0.11, z * 0.5]}>
                <cylinderGeometry args={[0.07, 0.05, 0.24, 10]} />
                <primitive object={wood} attach="material" />
              </mesh>
            ))
          )}
        </Part>
        <Part i={2}>
          <mesh castShadow position={[0, 0.9, -0.54]}>
            <boxGeometry args={[3.2, 0.75, 0.22]} />
            <primitive object={wood} attach="material" />
          </mesh>
        </Part>
        <Part i={3}>
          <mesh castShadow position={[-1.46, 0.8, 0]}>
            <boxGeometry args={[0.28, 0.55, 1.3]} />
            <primitive object={wood} attach="material" />
          </mesh>
        </Part>
        <Part i={4}>
          <mesh castShadow position={[1.46, 0.8, 0]}>
            <boxGeometry args={[0.28, 0.55, 1.3]} />
            <primitive object={wood} attach="material" />
          </mesh>
        </Part>
        {[-1, 1].map((x, i) => (
          <Cush key={`s${x}`} i={i}>
            <group position={[x * 0.68, 0.7, 0.14]}>
              <RoundedBox args={[1.3, 0.3, 0.95]} radius={0.1} smoothness={4} castShadow receiveShadow>
                <primitive object={fabricMat} attach="material" />
              </RoundedBox>
            </group>
          </Cush>
        ))}
        {[-1, 1].map((x, i) => (
          <Cush key={`b${x}`} i={2 + i}>
            <group position={[x * 0.68, 1.08, -0.3]} rotation={[-0.14, 0, 0]}>
              <RoundedBox args={[1.3, 0.62, 0.3]} radius={0.12} smoothness={4} castShadow>
                <primitive object={fabricMat} attach="material" />
              </RoundedBox>
            </group>
          </Cush>
        ))}
        {[-1, 1].map((x, i) => (
          <Cush key={`a${x}`} i={4 + i}>
            <group position={[x * 1.5, 0.83, 0]}>
              <RoundedBox args={[0.36, 0.62, 1.36]} radius={0.14} smoothness={4} castShadow>
                <primitive object={fabricMat} attach="material" />
              </RoundedBox>
            </group>
          </Cush>
        ))}
        <Pillow i={0} pos={[-0.85, 1.12, 0.08]} rot={[-0.1, 0.35, 0.05]} color="#C9A15C" />
        <Pillow i={1} pos={[0.85, 1.12, 0.08]} rot={[-0.1, -0.3, -0.05]} color="#7C8B6A" />
        <Pillow i={2} pos={[0.1, 1.06, 0.26]} rot={[-0.15, 0.1, 0.18]} color="#5E3B25" s={0.85} />
      </group>

      {/* Workers */}
      <group position={[0, 0, 0]}>
        <WorkerAt
          r={W.A}
          shirt="#6F8A5B"
          apron="#CDB48A"
          hat="cap"
          hatColor="#B5835A"
          hand={null}
          extra={
            <group ref={carried} position={[0, 0.78, 0.5]}>
              {[0, 1, 2].map((i) => (
                <Plank key={i} mat={plankMat} len={1.0} position={[0, i * 0.075, 0]} rotation={[0, Math.PI / 2, 0]} />
              ))}
            </group>
          }
        />
        <WorkerAt
          r={W.B}
          shirt="#C26A4A"
          apron="#8E6439"
          hat="hard"
          hatColor="#E4B94A"
          hand={
            <mesh castShadow rotation={[0.3, 0, 0]}>
              <boxGeometry args={[0.05, 0.12, 0.7]} />
              <meshStandardMaterial color="#C8CCD0" metalness={0.8} roughness={0.3} />
            </mesh>
          }
        />
        <WorkerAt
          r={W.C}
          shirt="#4F6D8A"
          apron="#8E6439"
          hat="hard"
          hatColor="#E8E1D2"
          hand={
            <group>
              <mesh castShadow position={[0, 0, 0.1]}>
                <cylinderGeometry args={[0.025, 0.025, 0.35, 8]} />
                <primitive object={wood} attach="material" />
              </mesh>
              <mesh castShadow position={[0, 0.08, 0.1]} rotation={[0, 0, Math.PI / 2]}>
                <boxGeometry args={[0.16, 0.1, 0.1]} />
                <meshStandardMaterial color="#555B61" metalness={0.8} roughness={0.35} />
              </mesh>
            </group>
          }
        />
        <WorkerAt
          r={W.D}
          shirt="#D9B16A"
          apron="#F2EBDD"
          hat="beret"
          hatColor="#8A3F3B"
          extra={
            <mesh ref={fabric} castShadow position={[-0.5, 0.75, 0.38]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.13, 0.13, 0.7, 14]} />
              <primitive object={fabricMat} attach="material" />
            </mesh>
          }
        />
        <WorkerAt r={W.E} shirt="#B58A9A" apron="#F2EBDD" hat="cap" hatColor="#5E3B25" extra={null} />
      </group>
    </>
  );
}

function WorkerAt({ r, extra, ...p }) {
  return (
    <group>
      <Worker r={r} {...p} />
      {extra && <Attach r={r}>{extra}</Attach>}
    </group>
  );
}

function Attach({ r, children }) {
  const g = useRef();
  useFrame(() => {
    if (g.current && r.root) {
      g.current.position.copy(r.root.position);
      g.current.rotation.y = r.root.rotation.y;
      g.current.visible = r.root.visible !== false;
    }
  });
  return <group ref={g}>{children}</group>;
}

export default function WorkshopScene({ reduced, paused, jump, onStage, visible }) {
  const mobile = typeof window !== 'undefined' && window.innerWidth < 700;
  return (
    <Canvas
      shadows="soft"
      dpr={[1, mobile ? 1.5 : 2]}
      camera={{ fov: 30, position: [0, 3.6, 12], near: 0.5, far: 60 }}
      frameloop={reduced ? 'demand' : visible ? 'always' : 'never'}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.05;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
      aria-label="Animated 3D miniature workshop where tiny craftsmen build a luxury sofa"
      role="img"
    >
      <Scene reduced={reduced} paused={paused} jump={jump} onStage={onStage} />
    </Canvas>
  );
}
