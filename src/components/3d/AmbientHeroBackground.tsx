import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const AmbientHeroBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let animationFrameId: number;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 750;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);

    // WebGL Renderer with Alpha
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true, 
      powerPreference: 'high-performance' 
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Master Group for Ambient Geometry (Centered behind display headline)
    const ambientGroup = new THREE.Group();
    ambientGroup.position.set(0, 0.45, 0);
    scene.add(ambientGroup);

    // 1. Vibrant Red & Cream Hypercube Cluster
    const cubeGroup = new THREE.Group();

    // Obsidian glass material with rich red specular highlights
    const cubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d0d0d,
      emissive: 0xe0442e,
      emissiveIntensity: 0.25,
      metalness: 0.85,
      roughness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.1,
    });

    const activeCubeMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a0b08,
      emissive: 0xff5140,
      emissiveIntensity: 0.65,
      metalness: 0.9,
      roughness: 0.1,
      clearcoat: 1.0,
    });

    // Luminous Edge Materials
    const redEdgeMat = new THREE.LineBasicMaterial({
      color: 0xe0442e, // Primary Red
      transparent: true,
      opacity: 0.95,
      linewidth: 2,
    });

    const brightRedEdgeMat = new THREE.LineBasicMaterial({
      color: 0xff5140, // Bright Red
      transparent: true,
      opacity: 0.95,
      linewidth: 2,
    });

    const creamEdgeMat = new THREE.LineBasicMaterial({
      color: 0xf1eee6, // Cream
      transparent: true,
      opacity: 0.85,
      linewidth: 1.5,
    });

    // Outer luminous wireframe bounding cage
    const cageGeo = new THREE.BoxGeometry(3.4, 3.4, 3.4);
    const cageEdges = new THREE.LineSegments(
      new THREE.EdgesGeometry(cageGeo), 
      new THREE.LineBasicMaterial({ color: 0x292624, transparent: true, opacity: 0.85 })
    );
    cubeGroup.add(cageEdges);

    // Inner orbiting geometric cluster
    const innerCubes: THREE.Mesh[] = [];
    const positions = [
      [-0.85, -0.85, -0.85],
      [0.85, 0.85, 0.85],
      [-0.85, 0.85, 0.85],
      [0.85, -0.85, -0.85],
      [0.85, 0.85, -0.85],
      [-0.85, -0.85, 0.85],
      [0, 0, 0],
    ];

    positions.forEach((pos, idx) => {
      const isCenter = idx === 6;
      const isBright = idx === 0 || idx === 3;
      const isCream = idx === 2;
      const size = isCenter ? 1.0 : 0.68;
      
      const geo = new THREE.BoxGeometry(size, size, size);
      const mesh = new THREE.Mesh(geo, isCenter ? activeCubeMat : cubeMat);
      mesh.position.set(pos[0], pos[1], pos[2]);

      const eGeo = new THREE.EdgesGeometry(geo);
      let selectedEdgeMat = redEdgeMat;
      if (isBright) selectedEdgeMat = brightRedEdgeMat;
      else if (isCream) selectedEdgeMat = creamEdgeMat;

      const eMesh = new THREE.LineSegments(eGeo, selectedEdgeMat);
      mesh.add(eMesh);

      innerCubes.push(mesh);
      cubeGroup.add(mesh);
    });

    // 2. Radiant Glowing Core (Multi-layered Bright Red Octahedron)
    const coreGeo = new THREE.OctahedronGeometry(0.75, 0);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0xff5140, // Bright Red
      wireframe: true,
      transparent: true,
      opacity: 0.95,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    cubeGroup.add(coreMesh);

    // Inner pulsing radiant sphere
    const innerSphereGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const innerSphereMat = new THREE.MeshBasicMaterial({
      color: 0xe0442e,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const innerSphere = new THREE.Mesh(innerSphereGeo, innerSphereMat);
    cubeGroup.add(innerSphere);

    // 3. Orbital Telemetry Rings (Primary Red & Warm Cream)
    const ring1Geo = new THREE.RingGeometry(2.5, 2.52, 64);
    const ring1Mat = new THREE.MeshBasicMaterial({
      color: 0xe0442e, // Primary Red Ring
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.85,
    });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 3;
    cubeGroup.add(ring1);

    const ring2Geo = new THREE.RingGeometry(2.9, 2.92, 64);
    const ring2Mat = new THREE.MeshBasicMaterial({
      color: 0xff5140, // Bright Red Ring
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.7,
    });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.y = Math.PI / 3.5;
    cubeGroup.add(ring2);

    const ring3Geo = new THREE.RingGeometry(3.3, 3.315, 64);
    const ring3Mat = new THREE.MeshBasicMaterial({
      color: 0xf1eee6, // Cream Outer Ring
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.45,
    });
    const ring3 = new THREE.Mesh(ring3Geo, ring3Mat);
    ring3.rotation.z = Math.PI / 4;
    cubeGroup.add(ring3);

    // 4. Vibrant Star & Node Particle Constellation
    const particleCount = 110;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    const colorChoices = [
      new THREE.Color(0xe0442e), // Primary Red
      new THREE.Color(0xff5140), // Bright Red
      new THREE.Color(0xf1eee6), // Cream
      new THREE.Color(0x6faf7b), // Success Sage
    ];

    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 9.5;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 7.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;

      const c = colorChoices[Math.floor(Math.random() * colorChoices.length)];
      particleColors[i * 3] = c.r;
      particleColors[i * 3 + 1] = c.g;
      particleColors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    ambientGroup.add(particles);

    ambientGroup.add(cubeGroup);

    // 5. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // High intensity Bright Red point light right in the core
    const corePointLight = new THREE.PointLight(0xff5140, 5.0, 16);
    corePointLight.position.set(0, 0, 0);
    cubeGroup.add(corePointLight);

    // Warm cream fill light from the side
    const creamLight = new THREE.PointLight(0xf1eee6, 2.2, 14);
    creamLight.position.set(-3.5, 2.5, 3);
    scene.add(creamLight);

    // Primary red directional rim light
    const redLight = new THREE.DirectionalLight(0xe0442e, 1.6);
    redLight.position.set(4, 4, 6);
    scene.add(redLight);

    // Smooth Cursor Parallax Tracking
    let targetRotX = 0.35;
    let targetRotY = 0.45;
    let currentRotX = targetRotX;
    let currentRotY = targetRotY;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const normX = (e.clientX / innerWidth) * 2 - 1;
      const normY = -(e.clientY / innerHeight) * 2 + 1;
      targetRotY = 0.45 + normX * 0.45;
      targetRotX = 0.35 - normY * 0.35;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || 750;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let clock = new THREE.Clock();
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();

      // Lerp mouse parallax
      currentRotX += (targetRotX - currentRotX) * 0.05;
      currentRotY += (targetRotY - currentRotY) * 0.05;

      // Base idle orbital drift
      cubeGroup.rotation.x = currentRotX + Math.sin(time * 0.4) * 0.1;
      cubeGroup.rotation.y = currentRotY + time * 0.16;

      // Pulsing and spinning core
      coreMesh.rotation.y = -time * 0.4;
      coreMesh.rotation.x = time * 0.2;
      coreMesh.scale.setScalar(1 + Math.sin(time * 2.0) * 0.12);

      innerSphere.rotation.y = time * 0.6;
      innerSphere.scale.setScalar(1 + Math.cos(time * 2.0) * 0.1);

      // Rotate orbital rings
      ring1.rotation.z = time * 0.08;
      ring2.rotation.z = -time * 0.1;
      ring3.rotation.x = time * 0.06;

      // Drift particle field
      particles.rotation.y = time * 0.025;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
      {/* Vibrant Red & Beige Radial Aura Backdrop */}
      <div 
        className="absolute inset-0 opacity-75"
        style={{
          background: 'radial-gradient(ellipse 65% 55% at 50% 32%, rgba(224, 68, 46, 0.22) 0%, rgba(255, 81, 64, 0.08) 35%, rgba(245, 245, 220, 0.02) 55%, transparent 70%)',
        }}
      />
      {/* 3D WebGL Canvas */}
      <div 
        ref={mountRef} 
        className="absolute inset-0 opacity-75 transition-opacity duration-700 pointer-events-none"
        aria-hidden="true"
      />
    </div>
  );
};
