import React, {useMemo} from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, Easing} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {useThree} from '@react-three/fiber';
import * as THREE from 'three';
import {paintKend, paintEye} from './kend';

const Box = ({p, s, c, glow}) => (
  <mesh position={p} castShadow={!glow} receiveShadow>
    <boxGeometry args={s} />
    <meshStandardMaterial color={c} roughness={0.8} emissive={glow ? c : '#000'} />
  </mesh>
);

const Room = () => {
  const wall = '#5c7aa0';
  const books = ['#be4637', '#3c7864', '#d7aa46', '#46508c'];
  return (
    <group>
      {Array.from({length: 28}, (_, i) => (
        <Box key={i} p={[-3 + i * 0.22, -0.1, 1]} s={[0.212, 0.2, 8]} c={['#96643e', '#8a5a37', '#a06c44'][i % 3]} />
      ))}
      <Box p={[-1.35, 1.5, -3.1]} s={[3.7, 3, 0.2]} c={wall} />
      <Box p={[2.75, 1.5, -3.1]} s={[0.9, 3, 0.2]} c={wall} />
      <Box p={[1.4, 0.47, -3.1]} s={[1.8, 0.95, 0.2]} c={wall} />
      <Box p={[1.4, 2.72, -3.1]} s={[1.8, 0.55, 0.2]} c={wall} />
      <Box p={[-3.1, 1.5, 1]} s={[0.2, 3, 8]} c="#6c88aa" />
      <Box p={[3.1, 1.5, 1]} s={[0.2, 3, 8]} c="#6c88aa" />
      {[[1.4, 0.95, 1.9, 0.08], [1.4, 2.45, 1.9, 0.08], [0.5, 1.7, 0.08, 1.5], [2.3, 1.7, 0.08, 1.5], [1.4, 1.7, 0.06, 1.5]].map(([x, y, w, h], i) => (
        <Box key={i} p={[x, y, -2.97]} s={[w, h, 0.08]} c="#e8e4da" />
      ))}
      <Box p={[0.3, 1.7, -2.85]} s={[0.34, 1.9, 0.16]} c="#a0323e" />
      <Box p={[2.5, 1.7, -2.85]} s={[0.34, 1.9, 0.16]} c="#a0323e" />
      <Box p={[-2.15, 0.18, -1.5]} s={[1.6, 0.35, 2.2]} c="#69442d" />
      <Box p={[-2.15, 0.45, -1.5]} s={[1.5, 0.2, 2.1]} c="#e8e8e4" />
      <Box p={[-2.15, 0.57, -1.1]} s={[1.54, 0.1, 1.3]} c="#34608c" />
      <Box p={[-2.15, 0.63, -2.25]} s={[1.1, 0.17, 0.45]} c="#f5f4ee" />
      <Box p={[-2.15, 0.6, -2.68]} s={[1.66, 1.2, 0.15]} c="#69442d" />
      <Box p={[-0.9, 0.3, -2.65]} s={[0.6, 0.6, 0.5]} c="#785034" />
      <Box p={[-0.9, 0.77, -2.65]} s={[0.06, 0.35, 0.06]} c="#28282c" />
      <Box p={[-0.9, 1.1, -2.65]} s={[0.36, 0.3, 0.36]} c="#ffcd7d" glow />
      <pointLight position={[-0.9, 1.3, -2.3]} color="#ff9e4d" intensity={2} />
      <Box p={[-0.25, 1.77, -2.87]} s={[0.6, 0.05, 0.25]} c="#69442d" />
      {Array.from({length: 8}, (_, i) => (
        <Box key={i} p={[-0.5 + i * 0.07, 1.92, -2.88]} s={[0.055, 0.26 + (i % 3) * 0.03, 0.18]} c={books[i % 4]} />
      ))}
      <Box p={[2.72, 1.15, -1.55]} s={[0.55, 2.3, 1.3]} c="#80583a" />
      <Box p={[0.1, 0.005, -0.25]} s={[2.4, 0.01, 1.9]} c="#a08269" />
    </group>
  );
};

const useCanvasTexture = (w, h) =>
  useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    return {ctx: canvas.getContext('2d'), texture};
  }, [w, h]);

const Scene = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const camera = useThree((s) => s.camera);
  const shot = t < 3.4 ? 'wide' : t < 6.6 ? 'close' : 'ots';
  const move = (a, b, from, to) =>
    from.map((v, i) => interpolate(t, [a, b], [v, to[i]], {
      easing: Easing.inOut(Easing.ease), extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
    }));

  const kendPos = shot === 'ots' ? [-0.15, 0, -0.6] : [-0.1, 0, -0.2];
  let pos, look, fov;
  if (shot === 'wide') {
    pos = move(0, 3.4, [-0.9, 1.7, 4.3], [0.3, 1.45, 3.4]);
    look = [0, 1, -1];
    fov = 40;
  } else if (shot === 'close') {
    pos = move(3.4, 6.6, [0.45, 1.15, 2.0], [-0.1, 1.15, 1.7]);
    look = [-0.1, 1.08, -0.2];
    fov = 32;
  } else {
    pos = move(6.6, 10, [-0.25, 1.45, 1.35], [0.15, 1.35, 0.8]);
    look = [1.0, 1.3, -3];
    fov = 40;
  }
  const shake = t > 7.6 && t < 8.6 ? (8.6 - t) * 0.03 : 0;
  camera.position.set(pos[0] + Math.sin(t * 90) * shake, pos[1] + Math.cos(t * 70) * shake, pos[2]);
  camera.fov = fov;
  camera.lookAt(...look);
  camera.updateProjectionMatrix();

  const kend = useCanvasTexture(512, 640);
  const face = shot === 'close' ? 's' : 'h';
  const talk = (t > 0.5 && t < 2.4) || (t > 3.7 && t < 6);
  paintKend(kend.ctx, t, face, talk, t < 2.8, shot === 'ots');
  kend.texture.needsUpdate = true;

  const eye = useCanvasTexture(1024, 640);
  paintEye(eye.ctx, t);
  eye.texture.needsUpdate = true;

  const jump = t > 7.8 && t < 8.3 ? Math.sin((t - 7.8) * 2 * Math.PI) * 0.14 : 0;
  const turn = Math.atan2(pos[0] - kendPos[0], pos[2] - kendPos[2]);

  return (
    <>
      <color attach="background" args={['#0b1033']} />
      <hemisphereLight args={['#dfe8ff', '#4a3424', 0.9]} />
      <directionalLight position={[1.5, 2.8, 3]} intensity={1.6} castShadow shadow-mapSize={[2048, 2048]} shadow-bias={-0.0005} />
      <pointLight position={[1.4, 1.9, -2.6]} color="#7598ff" intensity={2} />
      <Room />
      <mesh position={[1.4, 1.7, -3.55]}>
        <planeGeometry args={[2.9, 1.85]} />
        <meshBasicMaterial map={eye.texture} toneMapped={false} />
      </mesh>
      <mesh position={[kendPos[0], 0.02, kendPos[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={[1, 0.5, 1]}>
        <circleGeometry args={[0.42, 40]} />
        <meshBasicMaterial color="#000" transparent opacity={0.35} />
      </mesh>
      <mesh position={[kendPos[0], 0.745 + jump, kendPos[2]]} rotation={[0, turn, 0]}>
        <planeGeometry args={[1.376, 1.72]} />
        <meshBasicMaterial map={kend.texture} transparent alphaTest={0.4} toneMapped={false} />
      </mesh>
    </>
  );
};

export const Video = () => {
  const {width, height, fps} = useVideoConfig();
  const t = useCurrentFrame() / fps;
  const text =
    t > 0.5 && t < 3 ? "Hi, I'm Kend." :
    t > 3.7 && t < 6.5 ? 'Today, my life is about to get...' :
    t > 8.4 ? '...very strange.' : '';
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <ThreeCanvas width={width} height={height} shadows>
        <Scene />
      </ThreeCanvas>
      <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 30}}>
        <div style={{fontFamily: 'sans-serif', fontWeight: 700, fontSize: 40, color: '#fff', textShadow: '0 0 6px #000, 0 0 6px #000, 0 0 6px #000'}}>{text}</div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
