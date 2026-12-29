'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

/**
 * Interactive Three.js figure for the homepage.
 * Purpose: one core with four orbiting nodes (API, app, server, data)
 * mirrors the hero claim, one system owned end to end, in the site's
 * engineering notebook language: hairline wireframe, one violet accent.
 */

const NODES = [
  { label: 'API', colorVar: '--accent', radius: 2.35, speed: 0.32, phase: 0.4, tilt: 0.42 },
  { label: 'App', colorVar: '--info', radius: 2.9, speed: -0.22, phase: 2.2, tilt: -0.3 },
  { label: 'Server', colorVar: '--success', radius: 3.35, speed: 0.16, phase: 4.1, tilt: 0.18 },
  { label: 'Data', colorVar: '--text', radius: 2.6, speed: -0.27, phase: 5.4, tilt: 0.62 }
] as const;

const readVarColor = (name: string) => {
  const raw = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  const [h, s, l] = raw.split(/\s+/).map((part) => parseFloat(part));
  return new THREE.Color().setHSL((h || 258) / 360, (s || 0) / 100, (l || 50) / 100);
};

export const SystemScene = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const resetRef = useRef<(() => void) | null>(null);
  const [paused, setPaused] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      pausedRef.current = true;
      setPaused(true);
    }

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch {
      setFailed(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.setAttribute('role', 'img');
    renderer.domElement.setAttribute(
      'aria-label',
      'Interactive 3D diagram: one core system with API, app, server, and data nodes orbiting it. Drag to rotate.'
    );
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.touchAction = 'pan-y';
    renderer.domElement.style.cursor = 'grab';
    mount.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 1.6, 9.2);
    camera.lookAt(0, 0, 0);

    const group = new THREE.Group();
    group.rotation.x = 0.32;
    scene.add(group);

    const disposables: Array<{ dispose: () => void }> = [];
    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const coreMaterial = track(
      new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.9 })
    );
    const core = new THREE.Mesh(track(new THREE.IcosahedronGeometry(1.26, 1)), coreMaterial);
    group.add(core);

    const innerMaterial = track(
      new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.35 })
    );
    const inner = new THREE.Mesh(track(new THREE.IcosahedronGeometry(0.74, 0)), innerMaterial);
    group.add(inner);

    const ringMaterial = track(
      new THREE.LineBasicMaterial({ transparent: true, opacity: 0.68 })
    );
    const nodeMeshes = NODES.map((node) => {
      const ringPoints: THREE.Vector3[] = [];
      for (let i = 0; i <= 96; i += 1) {
        const angle = (i / 96) * Math.PI * 2;
        ringPoints.push(
          new THREE.Vector3(Math.cos(angle) * node.radius, 0, Math.sin(angle) * node.radius)
        );
      }
      const ring = new THREE.Line(
        track(new THREE.BufferGeometry().setFromPoints(ringPoints)),
        ringMaterial
      );
      ring.rotation.x = node.tilt;
      group.add(ring);

      const material = track(new THREE.MeshBasicMaterial());
      const mesh = new THREE.Mesh(track(new THREE.SphereGeometry(0.17, 24, 24)), material);
      group.add(mesh);

      const linkGeometry = track(
        new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()])
      );
      const link = new THREE.Line(linkGeometry, ringMaterial);
      group.add(link);

      const labelCanvas = document.createElement('canvas');
      labelCanvas.width = 256;
      labelCanvas.height = 80;
      const labelTexture = track(new THREE.CanvasTexture(labelCanvas));
      labelTexture.colorSpace = THREE.SRGBColorSpace;
      const labelMaterial = track(
        new THREE.SpriteMaterial({ map: labelTexture, transparent: true, depthTest: false })
      );
      const label = new THREE.Sprite(labelMaterial);
      label.scale.set(1.15, 0.36, 1);
      group.add(label);

      return { node, mesh, material, linkGeometry, label, labelCanvas, labelTexture };
    });

    const applyTheme = () => {
      coreMaterial.color.copy(readVarColor('--accent'));
      innerMaterial.color.copy(readVarColor('--text'));
      ringMaterial.color.copy(readVarColor('--border-strong'));
      nodeMeshes.forEach(({ node, material, labelCanvas, labelTexture }) => {
        material.color.copy(readVarColor(node.colorVar));
        const ctx = labelCanvas.getContext('2d');
        if (ctx) {
          const textColor = readVarColor('--text');
          ctx.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
          ctx.font = '600 40px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = `#${textColor.getHexString()}`;
          ctx.fillText(node.label, labelCanvas.width / 2, labelCanvas.height / 2);
          labelTexture.needsUpdate = true;
        }
      });
    };
    applyTheme();
    const themeObserver = new MutationObserver(applyTheme);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });

    const resize = () => {
      const width = mount.clientWidth;
      const height = mount.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = camera.aspect > 1.8 ? 6.1 : 8.4;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let velocityY = 0.0035;
    const onPointerDown = (event: PointerEvent) => {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      renderer.domElement.style.cursor = 'grabbing';
      renderer.domElement.setPointerCapture(event.pointerId);
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - lastX;
      const dy = event.clientY - lastY;
      lastX = event.clientX;
      lastY = event.clientY;
      group.rotation.y += dx * 0.006;
      group.rotation.x = THREE.MathUtils.clamp(group.rotation.x + dy * 0.004, -0.9, 1.1);
      velocityY = dx * 0.0006;
    };
    const onPointerUp = () => {
      dragging = false;
      renderer.domElement.style.cursor = 'grab';
    };
    renderer.domElement.addEventListener('pointerdown', onPointerDown);
    renderer.domElement.addEventListener('pointermove', onPointerMove);
    renderer.domElement.addEventListener('pointerup', onPointerUp);
    renderer.domElement.addEventListener('pointercancel', onPointerUp);

    resetRef.current = () => {
      group.rotation.set(0.32, 0, 0);
      velocityY = 0.0035;
    };

    const clock = new THREE.Clock();
    let elapsed = 0;
    let frame = 0;
    const tick = () => {
      frame = requestAnimationFrame(tick);
      const delta = Math.min(clock.getDelta(), 0.05);
      if (!pausedRef.current) {
        elapsed += delta;
        if (!dragging) {
          group.rotation.y += velocityY;
          velocityY += (0.0035 - velocityY) * 0.02;
        }
        core.rotation.y += delta * 0.25;
        core.rotation.x += delta * 0.1;
        inner.rotation.y -= delta * 0.4;
      }
      nodeMeshes.forEach(({ node, mesh, linkGeometry, label }) => {
        const angle = node.phase + elapsed * node.speed;
        const local = new THREE.Vector3(
          Math.cos(angle) * node.radius,
          0,
          Math.sin(angle) * node.radius
        );
        local.applyEuler(new THREE.Euler(node.tilt, 0, 0));
        mesh.position.copy(local);
        label.position.set(local.x, local.y + 0.34, local.z);
        const positions = linkGeometry.attributes.position as THREE.BufferAttribute;
        positions.setXYZ(1, local.x, local.y, local.z);
        positions.needsUpdate = true;
      });
      renderer.render(scene, camera);
    };
    tick();

    return () => {
      cancelAnimationFrame(frame);
      themeObserver.disconnect();
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointermove', onPointerMove);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('pointercancel', onPointerUp);
      disposables.forEach((item) => item.dispose());
      renderer.dispose();
      mount.removeChild(renderer.domElement);
      resetRef.current = null;
    };
  }, []);

  return (
    <figure className="overflow-hidden rounded-panel border border-border bg-card">
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
        {failed ? (
          <p className="flex h-full items-center justify-center px-6 text-center text-muted">
            The 3D diagram needs WebGL, which this browser has turned off. The system it
            shows: one core, with the API, the app, the server, and the data around it.
          </p>
        ) : (
          <div ref={mountRef} className="absolute inset-0" />
        )}
      </div>
      <figcaption className="flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-border px-5 py-4">
        <span className="font-mono text-xs text-muted">One system, end to end</span>
        <span className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-muted">
          {NODES.map((node) => (
            <span key={node.label} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: `hsl(var(${node.colorVar}))` }}
              />
              {node.label}
            </span>
          ))}
        </span>
        <span className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => setPaused((value) => !value)}
            aria-pressed={paused}
            className="inline-flex min-h-11 items-center rounded-full border border-borderStrong px-4 text-sm font-semibold text-text transition duration-fast ease-expo hover:border-accent hover:text-accent"
          >
            {paused ? 'Resume motion' : 'Pause motion'}
          </button>
          <button
            type="button"
            onClick={() => resetRef.current?.()}
            className="inline-flex min-h-11 items-center rounded-full border border-borderStrong px-4 text-sm font-semibold text-text transition duration-fast ease-expo hover:border-accent hover:text-accent"
          >
            Reset view
          </button>
        </span>
      </figcaption>
    </figure>
  );
};
