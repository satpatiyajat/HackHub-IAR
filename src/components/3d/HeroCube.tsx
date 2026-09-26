import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroCubeProps {
  className?: string;
}

export const HeroCube: React.FC<HeroCubeProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [activeFaceInfo, setActiveFaceInfo] = useState('SYS.INITIALIZED // IDLE ROTATION');

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 460;
    const height = container.clientHeight || 420;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = null; // transparent to sit on #000000

    // Camera setup (Isometric perspective)
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.set(4.5, 3.8, 5.2);
    camera.lookAt(0, 0, 0);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Group for the entire cube assembly
    const cubeGroup = new THREE.Group();
    scene.add(cubeGroup);

    // Materials (Resend Void Black, Graphite Hairlines #292d30, Iris Violet Glow #9281f7)
    const facetMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x05070a,
      metalness: 0.85,
      roughness: 0.18,
      clearcoat: 0.4,
      clearcoatRoughness: 0.1,
      reflectivity: 0.9,
    });

    const activeFacetMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x0b0e14,
      emissive: 0x9281f7,
      emissiveIntensity: 0.25,
      metalness: 0.9,
      roughness: 0.15,
      clearcoat: 0.8,
    });

    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x292d30,
      linewidth: 1.5,
    });

    const irisEdgeMaterial = new THREE.LineBasicMaterial({
      color: 0x9281f7,
      linewidth: 2,
    });

    const bioLimeEdgeMaterial = new THREE.LineBasicMaterial({
      color: 0xcef79e,
      linewidth: 1.5,
    });

    // Construct 3x3 Rubik's Isometric Sub-Blocks
    const blockSize = 0.72;
    const gap = 0.08;
    const offset = blockSize + gap;
    const subCubes: THREE.Mesh[] = [];

    for (let x = -1; x <= 1; x++) {
      for (let y = -1; y <= 1; y++) {
        for (let z = -1; z <= 1; z++) {
          // Skip the absolute hidden interior center
          if (x === 0 && y === 0 && z === 0) continue;

          // Select highlight blocks for HackHub IAR identity
          const isCoreAccent = (x === 1 && y === 1 && z === 1) || (x === -1 && y === 0 && z === 1);
          const mat = isCoreAccent ? activeFacetMaterial : facetMaterial;

          const geometry = new THREE.BoxGeometry(blockSize, blockSize, blockSize);
          const subMesh = new THREE.Mesh(geometry, mat);
          subMesh.position.set(x * offset, y * offset, z * offset);

          // Add hairline edges
          const edgesGeo = new THREE.EdgesGeometry(geometry);
          const currentEdgeMat = isCoreAccent ? irisEdgeMaterial : edgeMaterial;
          const edges = new THREE.LineSegments(edgesGeo, currentEdgeMat);
          subMesh.add(edges);

          cubeGroup.add(subMesh);
          subCubes.push(subMesh);
        }
      }
    }

    // Inner Glowing Core (Integrated Biosciences / Resend Violet fusion)
    const coreGeometry = new THREE.OctahedronGeometry(0.5, 0);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x9281f7,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const innerCore = new THREE.Mesh(coreGeometry, coreMaterial);
    cubeGroup.add(innerCore);

    // Subtle Node Ring around the Core
    const ringGeo = new THREE.RingGeometry(1.6, 1.62, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x464a4d,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    cubeGroup.add(ring);

    // Precision Lighting (Hairline rim lighting without atmospheric fog/wash)
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.45);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(6, 8, 7);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x9281f7, 2.2);
    rimLight.position.set(-6, -4, -6);
    scene.add(rimLight);

    const limeAccentLight = new THREE.PointLight(0xcef79e, 1.2, 10);
    limeAccentLight.position.set(0, 0, 0);
    scene.add(limeAccentLight);

    // Pointer Parallax / Interaction State
    let targetRotationX = 0;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const handlePointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const clientX = e.clientX - rect.left;
      const clientY = e.clientY - rect.top;

      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x;
        const deltaY = e.clientY - previousMousePosition.y;
        cubeGroup.rotation.y += deltaX * 0.01;
        cubeGroup.rotation.x += deltaY * 0.01;
        previousMousePosition = { x: e.clientX, y: e.clientY };
      } else {
        const normX = (clientX / width) * 2 - 1;
        const normY = -(clientY / height) * 2 + 1;
        targetRotationY = normX * 0.45;
        targetRotationX = -normY * 0.35;
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleMouseUp = () => {
      isDragging = false;
    };

    const domElem = renderer.domElement;
    domElem.addEventListener('mousemove', handlePointerMove);
    domElem.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    // Animation Loop (Continuous mechanical rotation + interactive parallax)
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Idle Rotation (14s cycle)
      if (!isDragging) {
        cubeGroup.rotation.y += 0.007;
        cubeGroup.rotation.x += 0.003;

        // Smoothly interpolate to pointer parallax offset
        cubeGroup.rotation.x += (targetRotationX - cubeGroup.rotation.x * 0.1) * 0.02;
        cubeGroup.rotation.y += (targetRotationY - cubeGroup.rotation.y * 0.1) * 0.02;
      }

      // Pulse inner core
      innerCore.rotation.x = -elapsedTime * 0.4;
      innerCore.rotation.y = elapsedTime * 0.6;
      const pulseScale = 1 + Math.sin(elapsedTime * 2.5) * 0.08;
      innerCore.scale.set(pulseScale, pulseScale, pulseScale);

      // Slow orbital ring
      ring.rotation.z = elapsedTime * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mouseup', handleMouseUp);
      domElem.removeEventListener('mousemove', handlePointerMove);
      domElem.removeEventListener('mousedown', handleMouseDown);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div
      className={`relative w-full rounded-[16px] border border-[#292d30] bg-[#000000] overflow-hidden group select-none ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Resend Top Bar Metadata */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#292d30] bg-[#0b0e14]/60 font-mono text-[11px] text-[#6e727a]">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#3ad389] animate-pulse" />
          <span className="text-[#f0f0f0] font-medium">IAR_HYPERCUBE.OBJ</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[#a1a4a5]">DRAG TO ROTATE</span>
          <span className="text-[#292d30]">|</span>
          <span className="text-[#9281f7]">60 FPS</span>
        </div>
      </div>

      {/* 3D Canvas Mount Point */}
      <div
        ref={containerRef}
        className="w-full h-[320px] sm:h-[380px] flex items-center justify-center cursor-grab active:cursor-grabbing relative"
      >
        {/* Subtle grid lines in background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#292d300a_1px,transparent_1px),linear-gradient(to_bottom,#292d300a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="px-4 py-2.5 border-t border-[#292d30] bg-[#000000] flex items-center justify-between font-mono text-[10px] text-[#a1a4a5]">
        <div className="flex items-center gap-2">
          <span className="text-[#6e727a]">ALGORITHM:</span>
          <span className="text-[#f0f0f0]">SOLVER_V2 // SEEDANCE_2.5</span>
        </div>
        <div className="flex items-center gap-1.5 text-[#9281f7]">
          <span>FACET_LOCK: IAR2048</span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#cef79e]" />
        </div>
      </div>
    </div>
  );
};
