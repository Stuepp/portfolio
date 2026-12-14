"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { buildAvatarRig } from "./buildAvatarScene";

interface Avatar3DCanvasProps {
  sipTrigger: number;
  ariaLabel: string;
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

export function Avatar3DCanvas({ sipTrigger, ariaLabel }: Avatar3DCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sipProgressRef = useRef<number>(0);

  useEffect(() => {
    if (sipTrigger > 0) {
      sipProgressRef.current = 1;
    }
  }, [sipTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 50);
    // Diagonal isometric 3/4 POV with comfortable headroom
    camera.position.set(3.55, 2.7, 4.1);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    // Studio Lighting (Warm Key + Soft Hemisphere + Subtle Cobalt Rim)
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.15);
    hemiLight.position.set(0, 6, 0);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 1.85);
    keyLight.position.set(4, 6.5, 4.5);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    const d = 3.2;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.001;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x60a5fa, 0.75);
    rimLight.position.set(-4.5, 3.5, -3.5);
    scene.add(rimLight);

    // Transparent contact-shadow catcher plane
    const shadowPlaneGeo = new THREE.CircleGeometry(2.5, 32);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.22 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.1;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const rig = buildAvatarRig();
    scene.add(rig.root);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(0, 1.0, 0);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minPolarAngle = Math.PI / 5;
    controls.maxPolarAngle = Math.PI / 2.15;
    controls.update();

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = window.requestAnimationFrame(animate);
      const dt = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Gentle idle head sway
        rig.head.rotation.y = Math.sin(elapsed * 0.85) * 0.07;
        rig.head.rotation.z = Math.sin(elapsed * 0.55) * 0.025;

        // Subtle typing motion on laptop keyboard
        rig.typingHand.position.y = -0.19 + Math.abs(Math.sin(elapsed * 5.2)) * 0.022;

        // Rising chimarrão steam puffs
        rig.steamGroup.children.forEach((puff, i) => {
          const cycle = (elapsed * 0.45 + i * 0.33) % 1;
          puff.position.y = cycle * 0.32;
          const s = 0.6 + Math.sin(cycle * Math.PI) * 0.5;
          puff.scale.setScalar(s);
        });
      }

      // Slow, deliberate chimarrão sip animation (~2.8s):
      // lifts cuia inward & backward so the bomba tip reaches the mouth
      if (sipProgressRef.current > 0) {
        sipProgressRef.current = Math.max(0, sipProgressRef.current - dt * 0.35);
        const progress = 1 - sipProgressRef.current; // 0 -> 1
        // Smooth rise -> brief sip hold -> smooth return
        let sipArc = 0;
        if (progress < 0.4) {
          sipArc = easeInOutSine(progress / 0.4);
        } else if (progress < 0.62) {
          sipArc = 1;
        } else {
          sipArc = easeInOutSine((1 - progress) / 0.38);
        }

        rig.mateArm.position.set(
          0.34 - sipArc * 0.14,
          0.52 + sipArc * 0.29,
          0.06 - sipArc * 0.1
        );
        rig.mateArm.rotation.set(-sipArc * 0.22, sipArc * 0.28, sipArc * 0.14);
        rig.head.rotation.x = sipArc * 0.14;
      } else {
        rig.mateArm.position.set(0.34, 0.52, 0.06);
        rig.mateArm.rotation.set(0, 0, 0);
        rig.head.rotation.x = 0;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const nextW = Math.max(200, Math.floor(entry.contentRect.width));
        const nextH = Math.max(200, Math.floor(entry.contentRect.height));
        camera.aspect = nextW / nextH;
        camera.updateProjectionMatrix();
        renderer.setSize(nextW, nextH);
      }
    });
    resizeObserver.observe(container);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      rig.dispose();
      shadowPlaneGeo.dispose();
      shadowPlaneMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={ariaLabel}
      className="h-full w-full cursor-grab active:cursor-grabbing"
    />
  );
}
