import { useEffect, useRef } from "react";
import * as THREE from "three";

// A small, slowly turning 35mm reel rendered in WebGL for the site header.
export default function ReelMark({ size = 44 }) {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    } catch (error) {
      return undefined;
    }

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(size, size);
    renderer.domElement.style.display = "block";
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 60);
    camera.position.set(0, 0, 7.6);

    const reel = new THREE.Group();
    scene.add(reel);

    const flangeMat = new THREE.MeshStandardMaterial({
      color: 0x161616,
      metalness: 0.55,
      roughness: 0.34,
    });
    const rimMat = new THREE.MeshStandardMaterial({
      color: 0x2c2c2c,
      metalness: 0.65,
      roughness: 0.24,
    });
    const filmMat = new THREE.MeshStandardMaterial({
      color: 0x070707,
      metalness: 0.3,
      roughness: 0.7,
    });
    const hubMat = new THREE.MeshStandardMaterial({
      color: 0x842e3b,
      metalness: 0.45,
      roughness: 0.42,
    });

    const RADIUS = 2;

    // Two flanges with the wound film sandwiched between them.
    const flangeGeo = new THREE.CylinderGeometry(RADIUS, RADIUS, 0.07, 64);
    [-0.29, 0.29].forEach((z) => {
      const flange = new THREE.Mesh(flangeGeo, flangeMat);
      flange.rotation.x = Math.PI / 2;
      flange.position.z = z;
      reel.add(flange);
    });

    const filmGeo = new THREE.CylinderGeometry(RADIUS - 0.16, RADIUS - 0.16, 0.5, 64);
    const film = new THREE.Mesh(filmGeo, filmMat);
    film.rotation.x = Math.PI / 2;
    reel.add(film);

    // Polished rims catch the light along the edge of each flange.
    const rimGeo = new THREE.TorusGeometry(RADIUS - 0.02, 0.055, 12, 72);
    [-0.325, 0.325].forEach((z) => {
      const rim = new THREE.Mesh(rimGeo, rimMat);
      rim.position.z = z;
      reel.add(rim);
    });

    // Three spokes running from the hub to the rim.
    const spokeGeo = new THREE.BoxGeometry(1.48, 0.15, 0.08);
    for (let i = 0; i < 3; i += 1) {
      const arm = new THREE.Group();
      arm.rotation.z = (i * Math.PI * 2) / 3;
      arm.position.z = 0.36;
      const spoke = new THREE.Mesh(spokeGeo, rimMat);
      spoke.position.x = 1.14;
      arm.add(spoke);
      reel.add(arm);
    }

    const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.8, 32), hubMat);
    hub.rotation.x = Math.PI / 2;
    reel.add(hub);

    const hubRim = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.045, 10, 40), rimMat);
    hubRim.position.z = 0.4;
    reel.add(hubRim);

    scene.add(new THREE.HemisphereLight(0xf7f4ee, 0x141414, 1.9));
    const key = new THREE.DirectionalLight(0xfff4e4, 2.2);
    key.position.set(-3.5, 4, 6);
    scene.add(key);
    const accent = new THREE.DirectionalLight(0x842e3b, 1.6);
    accent.position.set(4, -3, 3.5);
    scene.add(accent);
    const fill = new THREE.DirectionalLight(0xffffff, 0.5);
    fill.position.set(0, -4, -5);
    scene.add(fill);

    const clock = new THREE.Clock();
    let frame = 0;

    const draw = () => {
      const t = clock.getElapsedTime();
      reel.rotation.x = 0.22;
      reel.rotation.y = -0.42 + Math.sin(t * 0.45) * 0.05;
      reel.rotation.z = t * 0.85;
      renderer.render(scene, camera);
    };

    if (reduced) {
      draw();
    } else {
      const tick = () => {
        draw();
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
      if (renderer.domElement.parentNode === host) host.removeChild(renderer.domElement);
    };
  }, [size]);

  return (
    <span
      ref={hostRef}
      aria-hidden="true"
      className="inline-block shrink-0"
      style={{ width: size, height: size }}
    />
  );
}