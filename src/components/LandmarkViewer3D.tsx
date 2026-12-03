import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { Camera, RotateCw, Sun, Sunset, Eye, EyeOff } from 'lucide-react';
import { Landmark3DType } from '../data/quangNamData';

interface LandmarkViewer3DProps {
  landmarkId: Landmark3DType;
  title: string;
  caption: string;
}

type CameraPreset = 'overview' | 'closeup' | 'aerial';
type LightingMode = 'day' | 'dusk';

const PRESET_COORDS: Record<
  CameraPreset,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { pos: [8.5, 5.2, 9.2], target: [0, 1.2, 0] },
  closeup: { pos: [4.2, 2.3, 4.8], target: [0, 1.4, 0] },
  aerial: { pos: [0.5, 11.5, 6.2], target: [0, 0.5, 0] },
};

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function buildLandmarkDiorama(landmarkId: Landmark3DType): {
  root: THREE.Group;
  animatedParts: Array<{ obj: THREE.Object3D; type: 'bob' | 'spin' | 'sway'; baseY: number; phase: number }>;
  emissiveMaterials: THREE.MeshStandardMaterial[];
} {
  const root = new THREE.Group();
  const animatedParts: Array<{
    obj: THREE.Object3D;
    type: 'bob' | 'spin' | 'sway';
    baseY: number;
    phase: number;
  }> = [];
  const emissiveMaterials: THREE.MeshStandardMaterial[] = [];

  // Shared circular terrain plinth (grounded base)
  const plinthMat = new THREE.MeshStandardMaterial({
    color: 0x57534e,
    roughness: 0.9,
    metalness: 0.05,
  });
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(5.6, 5.9, 0.45, 48), plinthMat);
  plinth.position.y = -0.225;
  plinth.receiveShadow = true;
  root.add(plinth);

  if (landmarkId === 'hoi-an') {
    // Hoai River water slab
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.16,
      metalness: 0.12,
    });
    const river = new THREE.Mesh(new THREE.CylinderGeometry(5.48, 5.48, 0.08, 48), waterMat);
    river.position.y = 0.04;
    river.receiveShadow = true;
    root.add(river);

    // Stone embankments left & right
    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0xd6cfc2,
      roughness: 0.85,
      metalness: 0.02,
    });
    const bankGeo = new THREE.BoxGeometry(2.2, 0.55, 7.6);
    const leftBank = new THREE.Mesh(bankGeo, stoneMat);
    leftBank.position.set(-3.4, 0.275, 0);
    leftBank.receiveShadow = true;
    leftBank.castShadow = true;
    root.add(leftBank);

    const rightBank = new THREE.Mesh(bankGeo, stoneMat);
    rightBank.position.set(3.4, 0.275, 0);
    rightBank.receiveShadow = true;
    rightBank.castShadow = true;
    root.add(rightBank);

    // Chua Cau (Japanese Covered Bridge) composite group
    const bridgeGroup = new THREE.Group();
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      roughness: 0.72,
      metalness: 0.04,
    });
    const wallGoldMat = new THREE.MeshStandardMaterial({
      color: 0xeab308,
      roughness: 0.68,
      metalness: 0.03,
    });
    const roofTileMat = new THREE.MeshStandardMaterial({
      color: 0x451a03,
      roughness: 0.78,
      metalness: 0.06,
    });

    // Bridge deck & arch piers
    const deck = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.28, 1.85), woodMat);
    deck.position.y = 0.95;
    deck.castShadow = true;
    deck.receiveShadow = true;
    bridgeGroup.add(deck);

    for (const px of [-1.7, 0, 1.7]) {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.95, 1.65), stoneMat);
      pier.position.set(px, 0.475, 0);
      pier.castShadow = true;
      bridgeGroup.add(pier);
    }

    // Bridge pillars & side walls
    for (const px of [-2.2, -1.1, 0, 1.1, 2.2]) {
      for (const pz of [-0.76, 0.76]) {
        const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.45, 12), woodMat);
        pillar.position.set(px, 1.8, pz);
        pillar.castShadow = true;
        bridgeGroup.add(pillar);
      }
    }

    // Central pagoda shrine pavilion
    const shrineWall = new THREE.Mesh(new THREE.BoxGeometry(1.7, 1.4, 1.55), wallGoldMat);
    shrineWall.position.set(0, 1.75, 0.15);
    shrineWall.castShadow = true;
    bridgeGroup.add(shrineWall);

    // Tiered curved roof (3 layered roofs)
    const lowerRoof = new THREE.Mesh(new THREE.ConeGeometry(3.45, 0.75, 4), roofTileMat);
    lowerRoof.rotation.y = Math.PI / 4;
    lowerRoof.scale.set(1.25, 1, 0.55);
    lowerRoof.position.set(0, 2.72, 0);
    lowerRoof.castShadow = true;
    bridgeGroup.add(lowerRoof);

    const upperRoof = new THREE.Mesh(new THREE.ConeGeometry(1.45, 0.7, 4), roofTileMat);
    upperRoof.rotation.y = Math.PI / 4;
    upperRoof.position.set(0, 3.25, 0.12);
    upperRoof.castShadow = true;
    bridgeGroup.add(upperRoof);

    // Traditional Hoi An yellow shophouse on the bank
    const shopBody = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.9, 2.5), wallGoldMat);
    shopBody.position.set(-3.45, 1.5, -2.1);
    shopBody.castShadow = true;
    bridgeGroup.add(shopBody);

    const shopRoof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.85, 4), roofTileMat);
    shopRoof.rotation.y = Math.PI / 4;
    shopRoof.scale.set(0.85, 1, 1.15);
    shopRoof.position.set(-3.45, 2.85, -2.1);
    shopRoof.castShadow = true;
    bridgeGroup.add(shopRoof);

    // Glowing Silk Lanterns
    const lanternMatRed = new THREE.MeshStandardMaterial({
      color: 0xdc2626,
      emissive: 0xef4444,
      emissiveIntensity: 0.55,
      roughness: 0.4,
    });
    const lanternMatGold = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xfbbf24,
      emissiveIntensity: 0.55,
      roughness: 0.4,
    });
    emissiveMaterials.push(lanternMatRed, lanternMatGold);

    const lanternCoords: [number, number, number, boolean][] = [
      [-1.7, 2.35, 0.92, true],
      [1.7, 2.35, 0.92, false],
      [-2.55, 2.15, -1.6, true],
      [-2.55, 2.15, -2.5, false],
      [2.65, 1.25, 2.2, true],
    ];
    lanternCoords.forEach(([lx, ly, lz, isRed], idx) => {
      const lGroup = new THREE.Group();
      const body = new THREE.Mesh(
        new THREE.SphereGeometry(0.16, 16, 12),
        isRed ? lanternMatRed : lanternMatGold,
      );
      body.scale.y = 1.25;
      lGroup.add(body);
      lGroup.position.set(lx, ly, lz);
      bridgeGroup.add(lGroup);
      animatedParts.push({ obj: lGroup, type: 'sway', baseY: ly, phase: idx * 1.1 });
    });

    root.add(bridgeGroup);

    // Wooden sampan boat on Hoai River
    const boatGroup = new THREE.Group();
    const hull = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.16, 1.75, 12), woodMat);
    hull.rotation.z = Math.PI / 2;
    hull.scale.set(0.65, 1, 1.35);
    hull.castShadow = true;
    boatGroup.add(hull);
    const boatLantern = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 10), lanternMatGold);
    boatLantern.position.set(0.65, 0.34, 0);
    boatGroup.add(boatLantern);
    boatGroup.position.set(0.2, 0.14, 2.55);
    boatGroup.rotation.y = 0.25;
    root.add(boatGroup);
    animatedParts.push({ obj: boatGroup, type: 'bob', baseY: 0.14, phase: 0 });
  } else if (landmarkId === 'my-son') {
    // Lush green valley base
    const grassMat = new THREE.MeshStandardMaterial({
      color: 0x3f6212,
      roughness: 0.92,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.14, 48), grassMat);
    ground.position.y = 0.07;
    ground.receiveShadow = true;
    root.add(ground);

    // Sandstone pedestal
    const sandstoneMat = new THREE.MeshStandardMaterial({
      color: 0xa8a29e,
      roughness: 0.85,
      metalness: 0.04,
    });
    const basePlatform = new THREE.Mesh(new THREE.BoxGeometry(3.8, 0.45, 3.8), sandstoneMat);
    basePlatform.position.y = 0.32;
    basePlatform.receiveShadow = true;
    basePlatform.castShadow = true;
    root.add(basePlatform);

    // Main Champa Kalan Tower (Terracotta red-brick multi-tier)
    const brickMat = new THREE.MeshStandardMaterial({
      color: 0x9a3412,
      roughness: 0.82,
      metalness: 0.05,
    });
    const darkBrickMat = new THREE.MeshStandardMaterial({
      color: 0x7c2d12,
      roughness: 0.88,
      metalness: 0.04,
    });

    const towerGroup = new THREE.Group();
    // Main sanctuary body
    const body = new THREE.Mesh(new THREE.BoxGeometry(2.3, 2.2, 2.3), brickMat);
    body.position.y = 1.65;
    body.castShadow = true;
    body.receiveShadow = true;
    towerGroup.add(body);

    // Carved pilasters on sides
    for (const angle of [0, Math.PI / 2, Math.PI, (Math.PI * 3) / 2]) {
      const pilaster = new THREE.Mesh(new THREE.BoxGeometry(0.35, 2.15, 2.46), darkBrickMat);
      pilaster.position.y = 1.65;
      pilaster.rotation.y = angle;
      pilaster.castShadow = true;
      towerGroup.add(pilaster);
    }

    // Mandapa entrance vestibule (front arch)
    const porch = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.45, 0.9), brickMat);
    porch.position.set(0, 1.27, 1.4);
    porch.castShadow = true;
    towerGroup.add(porch);

    const doorway = new THREE.Mesh(
      new THREE.BoxGeometry(0.55, 0.95, 0.25),
      new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.9 }),
    );
    doorway.position.set(0, 1.02, 1.78);
    towerGroup.add(doorway);

    // 3 stepped pyramid tiers tapering to the top
    const tiers = [
      { size: 1.9, h: 0.72, y: 3.1 },
      { size: 1.42, h: 0.65, y: 3.76 },
      { size: 0.95, h: 0.6, y: 4.35 },
    ];
    tiers.forEach((t, i) => {
      const tier = new THREE.Mesh(
        new THREE.BoxGeometry(t.size, t.h, t.size),
        i % 2 === 0 ? brickMat : darkBrickMat,
      );
      tier.position.y = t.y;
      tier.castShadow = true;
      towerGroup.add(tier);
      // Corner spire accents
      for (const sx of [-1, 1]) {
        for (const sz of [-1, 1]) {
          const spire = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.38, 4), darkBrickMat);
          spire.position.set((sx * t.size) / 2.2, t.y + t.h / 2 + 0.14, (sz * t.size) / 2.2);
          spire.rotation.y = Math.PI / 4;
          towerGroup.add(spire);
        }
      }
    });

    // Crown lotus finial
    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.75, 8), brickMat);
    finial.position.y = 4.95;
    finial.castShadow = true;
    towerGroup.add(finial);

    root.add(towerGroup);

    // Secondary ruined tower & jungle trees
    const sideTower = new THREE.Mesh(new THREE.BoxGeometry(1.15, 1.6, 1.15), darkBrickMat);
    sideTower.position.set(-2.9, 0.85, -1.5);
    sideTower.castShadow = true;
    root.add(sideTower);

    const foliageMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.85 });
    const trunkMat = new THREE.MeshStandardMaterial({ color: 0x5c4033, roughness: 0.9 });
    const treeCoords: [number, number, number][] = [
      [3.2, 0, -2.2],
      [3.6, 0, 1.4],
      [-3.3, 0, 1.8],
      [-1.8, 0, -3.5],
      [1.4, 0, -3.4],
    ];
    treeCoords.forEach(([tx, ty, tz], idx) => {
      const tree = new THREE.Group();
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.16, 1.2, 8), trunkMat);
      trunk.position.y = 0.6;
      tree.add(trunk);
      const canopy = new THREE.Mesh(new THREE.DodecahedronGeometry(0.68 + (idx % 2) * 0.16, 1), foliageMat);
      canopy.position.y = 1.45;
      canopy.castShadow = true;
      tree.add(canopy);
      tree.position.set(tx, ty, tz);
      root.add(tree);
    });
  } else if (landmarkId === 'cu-lao-cham') {
    // Turquoise sea base
    const seaMat = new THREE.MeshStandardMaterial({
      color: 0x0891b2,
      roughness: 0.18,
      metalness: 0.15,
    });
    const sea = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.1, 48), seaMat);
    sea.position.y = 0.05;
    sea.receiveShadow = true;
    root.add(sea);

    // Sandy beach crescent
    const sandMat = new THREE.MeshStandardMaterial({
      color: 0xfde68a,
      roughness: 0.9,
      metalness: 0.02,
    });
    const islandSand = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 3.2, 0.32, 32), sandMat);
    islandSand.position.set(-1.1, 0.18, -0.7);
    islandSand.receiveShadow = true;
    root.add(islandSand);

    // Emerald mountain peak
    const hillMat = new THREE.MeshStandardMaterial({
      color: 0x166534,
      roughness: 0.85,
      metalness: 0.03,
    });
    const peak1 = new THREE.Mesh(new THREE.ConeGeometry(2.3, 2.8, 12), hillMat);
    peak1.position.set(-1.3, 1.65, -0.9);
    peak1.castShadow = true;
    root.add(peak1);

    const peak2 = new THREE.Mesh(new THREE.ConeGeometry(1.5, 1.9, 10), hillMat);
    peak2.position.set(-2.5, 1.15, 0.3);
    peak2.castShadow = true;
    root.add(peak2);

    // Coastal lighthouse
    const whiteMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
    const redMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, roughness: 0.5 });
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xfef08a,
      emissive: 0xfacc15,
      emissiveIntensity: 0.9,
      roughness: 0.2,
    });
    emissiveMaterials.push(beaconMat);

    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.25, 1.4, 16), whiteMat);
    tower.position.set(0.35, 0.95, -1.35);
    tower.castShadow = true;
    root.add(tower);

    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.22, 16), beaconMat);
    beacon.position.set(0.35, 1.72, -1.35);
    root.add(beacon);

    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.24, 16), redMat);
    cap.position.set(0.35, 1.95, -1.35);
    root.add(cap);

    // Coral rocks in clear bay
    const rockMat = new THREE.MeshStandardMaterial({ color: 0x78716c, roughness: 0.9 });
    for (const [rx, rz, rs] of [
      [2.6, 1.8, 0.36],
      [3.1, 1.4, 0.24],
      [1.8, 2.8, 0.28],
    ]) {
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(rs, 0), rockMat);
      rock.position.set(rx, 0.18, rz);
      rock.castShadow = true;
      root.add(rock);
    }

    // Two colorful wooden fishing boats bobbing on the lagoon
    const boatColors = [0x1d4ed8, 0xdc2626];
    boatColors.forEach((col, i) => {
      const bGroup = new THREE.Group();
      const hullMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.65 });
      const cabinMat = new THREE.MeshStandardMaterial({ color: 0xfef3c7, roughness: 0.7 });
      const hull = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.28, 0.52), hullMat);
      hull.castShadow = true;
      bGroup.add(hull);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.34, 0.38), cabinMat);
      cabin.position.set(-0.15, 0.28, 0);
      cabin.castShadow = true;
      bGroup.add(cabin);
      const bx = i === 0 ? 1.8 : 2.9;
      const bz = i === 0 ? 0.8 : -0.6;
      bGroup.position.set(bx, 0.18, bz);
      bGroup.rotation.y = i === 0 ? -0.45 : 0.6;
      root.add(bGroup);
      animatedParts.push({ obj: bGroup, type: 'bob', baseY: 0.18, phase: i * 1.6 });
    });
  } else if (landmarkId === 'bay-mau') {
    // Emerald palm canal water
    const canalMat = new THREE.MeshStandardMaterial({
      color: 0x047857,
      roughness: 0.2,
      metalness: 0.1,
    });
    const water = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.1, 48), canalMat);
    water.position.y = 0.05;
    water.receiveShadow = true;
    root.add(water);

    // Muddy palm banks on sides
    const bankMat = new THREE.MeshStandardMaterial({ color: 0x65523b, roughness: 0.92 });
    const leftIsland = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.35, 16), bankMat);
    leftIsland.position.set(-2.8, 0.18, -0.5);
    leftIsland.scale.set(1, 1, 1.7);
    root.add(leftIsland);

    const rightIsland = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 0.35, 16), bankMat);
    rightIsland.position.set(2.9, 0.18, 0.4);
    rightIsland.scale.set(1, 1, 1.6);
    root.add(rightIsland);

    // Nipa Palm clusters (Composite 7-frond curved palms)
    const palmLeafMat = new THREE.MeshStandardMaterial({
      color: 0x16a34a,
      roughness: 0.68,
      side: THREE.DoubleSide,
    });
    const palmStemMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.85 });

    const palmSites: [number, number][] = [
      [-2.8, -1.8],
      [-2.4, 0.2],
      [-3.1, 1.5],
      [2.8, -1.2],
      [2.5, 0.8],
      [3.2, 2.0],
    ];
    palmSites.forEach(([px, pz], idx) => {
      const palmGroup = new THREE.Group();
      for (let f = 0; f < 6; f++) {
        const frondGroup = new THREE.Group();
        const angle = (f / 6) * Math.PI * 2 + idx * 0.4;
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 2.1, 6), palmStemMat);
        stem.position.y = 1.05;
        stem.rotation.z = 0.42;
        frondGroup.add(stem);

        const blade = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.6, 5), palmLeafMat);
        blade.position.set(-0.55, 1.85, 0);
        blade.rotation.z = 1.15;
        blade.scale.set(0.25, 1, 1.1);
        blade.castShadow = true;
        frondGroup.add(blade);

        frondGroup.rotation.y = angle;
        palmGroup.add(frondGroup);
      }
      palmGroup.position.set(px, 0.25, pz);
      root.add(palmGroup);
      animatedParts.push({ obj: palmGroup, type: 'sway', baseY: 0.25, phase: idx * 0.8 });
    });

    // Woven bamboo basket boats (Thuyền thúng)
    const bambooMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.78 });
    const rimMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    const boatPositions: [number, number][] = [
      [0, 0.2],
      [-0.6, 2.2],
      [0.7, -2.0],
    ];
    boatPositions.forEach(([bx, bz], idx) => {
      const basket = new THREE.Group();
      const bowl = new THREE.Mesh(
        new THREE.SphereGeometry(0.72, 20, 12, 0, Math.PI * 2, Math.PI * 0.5, Math.PI * 0.5),
        bambooMat,
      );
      bowl.scale.y = 0.65;
      bowl.castShadow = true;
      basket.add(bowl);

      const rim = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.06, 8, 24), rimMat);
      rim.rotation.x = Math.PI / 2;
      basket.add(rim);

      const paddle = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.6, 6), rimMat);
      paddle.rotation.z = 1.25;
      paddle.position.set(0.3, 0.15, 0.35);
      basket.add(paddle);

      basket.position.set(bx, 0.32, bz);
      root.add(basket);
      animatedParts.push({ obj: basket, type: 'bob', baseY: 0.32, phase: idx * 1.4 });
    });
  } else {
    // thanh-ha pottery village
    const clayGroundMat = new THREE.MeshStandardMaterial({
      color: 0xd6b07c,
      roughness: 0.9,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 0.12, 48), clayGroundMat);
    ground.position.y = 0.06;
    ground.receiveShadow = true;
    root.add(ground);

    const terracottaMat = new THREE.MeshStandardMaterial({
      color: 0xb84b2a,
      roughness: 0.76,
      metalness: 0.04,
    });
    const kilnBrickMat = new THREE.MeshStandardMaterial({
      color: 0x9a3412,
      roughness: 0.85,
      metalness: 0.03,
    });
    const fireGlowMat = new THREE.MeshStandardMaterial({
      color: 0xf97316,
      emissive: 0xea580c,
      emissiveIntensity: 0.8,
      roughness: 0.4,
    });
    emissiveMaterials.push(fireGlowMat);

    // Traditional dome pottery kiln
    const kilnGroup = new THREE.Group();
    const dome = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      kilnBrickMat,
    );
    dome.scale.set(1, 1.15, 1.25);
    dome.position.set(-1.3, 0.12, -0.8);
    dome.castShadow = true;
    kilnGroup.add(dome);

    const chimney = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.5, 16), kilnBrickMat);
    chimney.position.set(-1.3, 2.3, -1.2);
    chimney.castShadow = true;
    kilnGroup.add(chimney);

    const kilnGlow = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.72, 0.3), fireGlowMat);
    kilnGlow.position.set(-1.3, 0.48, 1.18);
    kilnGroup.add(kilnGlow);
    root.add(kilnGroup);

    // Spinning Potter's wheel with LatheGeometry vase
    const wheelGroup = new THREE.Group();
    const wheelMat = new THREE.MeshStandardMaterial({ color: 0x57534e, roughness: 0.6, metalness: 0.25 });
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.14, 32), wheelMat);
    disc.position.y = 0.48;
    disc.castShadow = true;
    wheelGroup.add(disc);

    const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.35, 0.45, 16), wheelMat);
    stand.position.y = 0.22;
    wheelGroup.add(stand);

    const lathePoints = [
      new THREE.Vector2(0.0, 0),
      new THREE.Vector2(0.32, 0),
      new THREE.Vector2(0.46, 0.45),
      new THREE.Vector2(0.38, 0.88),
      new THREE.Vector2(0.22, 1.12),
      new THREE.Vector2(0.3, 1.28),
      new THREE.Vector2(0.25, 1.28),
    ];
    const heroVase = new THREE.Mesh(new THREE.LatheGeometry(lathePoints, 28), terracottaMat);
    heroVase.position.y = 0.55;
    heroVase.castShadow = true;
    wheelGroup.add(heroVase);

    wheelGroup.position.set(1.85, 0, 1.25);
    root.add(wheelGroup);
    animatedParts.push({ obj: wheelGroup, type: 'spin', baseY: 0, phase: 0 });

    // Drying terracotta jars around courtyard
    const jarPositions: [number, number, number][] = [
      [2.2, 0, -1.6],
      [2.9, 0, -0.8],
      [0.3, 0, 2.3],
    ];
    jarPositions.forEach(([jx, jy, jz], idx) => {
      const jar = new THREE.Mesh(new THREE.LatheGeometry(lathePoints, 20), terracottaMat);
      jar.scale.setScalar(0.58 + idx * 0.1);
      jar.position.set(jx, jy + 0.12, jz);
      jar.castShadow = true;
      root.add(jar);
    });
  }

  return { root, animatedParts, emissiveMaterials };
}

export const LandmarkViewer3D: React.FC<LandmarkViewer3DProps> = ({
  landmarkId,
  title,
  caption,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [preset, setPreset] = useState<CameraPreset>('overview');
  const [lighting, setLighting] = useState<LightingMode>('day');
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [controlsVisible, setControlsVisible] = useState<boolean>(true);
  const [webglError, setWebglError] = useState<boolean>(false);

  const presetRef = useRef<CameraPreset>('overview');
  const lightingRef = useRef<LightingMode>('day');
  const autoRotateRef = useRef<boolean>(true);
  const transitioningRef = useRef<boolean>(false);

  useEffect(() => {
    presetRef.current = preset;
    transitioningRef.current = true;
  }, [preset]);

  useEffect(() => {
    lightingRef.current = lighting;
  }, [lighting]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);

    const scene = new THREE.Scene();
    const daySky = new THREE.Color(0xf3efe4);
    const duskSky = new THREE.Color(0x1f1926);
    scene.background = daySky.clone();
    scene.fog = new THREE.Fog(0xf3efe4, 15, 34);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(...PRESET_COORDS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...PRESET_COORDS.overview.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 4;
    controls.maxDistance = 17;
    controls.maxPolarAngle = Math.PI / 2.08;
    controls.autoRotate = !isSoftwareGl && autoRotateRef.current;
    controls.autoRotateSpeed = 1.1;

    const cancelTransition = () => {
      transitioningRef.current = false;
    };
    controls.addEventListener('start', cancelTransition);

    // 3-point warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xfffbeb, 0x44403c, 0.75);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1d6, 1.8);
    keyLight.position.set(8, 12, 7);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -7;
    keyLight.shadow.camera.right = 7;
    keyLight.shadow.camera.top = 7;
    keyLight.shadow.camera.bottom = -7;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.55);
    rimLight.position.set(-7, 5, -6);
    scene.add(rimLight);

    const { root, animatedParts, emissiveMaterials } = buildLandmarkDiorama(landmarkId);
    scene.add(root);

    const targetPosVec = new THREE.Vector3();
    const targetLookVec = new THREE.Vector3();
    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w > 0 && h > 0) {
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.1);
      const elapsed = clock.getElapsedTime();

      // Animate water/boats/lanterns/potter wheel
      for (const item of animatedParts) {
        if (item.type === 'bob') {
          item.obj.position.y = item.baseY + Math.sin(elapsed * 2 + item.phase) * 0.035;
          item.obj.rotation.z = Math.sin(elapsed * 1.5 + item.phase) * 0.03;
        } else if (item.type === 'spin') {
          item.obj.rotation.y += delta * 0.7;
        } else if (item.type === 'sway') {
          item.obj.rotation.z = Math.sin(elapsed * 1.4 + item.phase) * 0.04;
        }
      }

      // Smooth lighting transition (Day vs Lantern Dusk)
      const isDusk = lightingRef.current === 'dusk';
      const targetBg = isDusk ? duskSky : daySky;
      if (scene.background instanceof THREE.Color) {
        scene.background.lerp(targetBg, 1 - Math.exp(-5 * delta));
      }
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.lerp(targetBg, 1 - Math.exp(-5 * delta));
      }
      keyLight.intensity = THREE.MathUtils.damp(keyLight.intensity, isDusk ? 0.55 : 1.8, 5, delta);
      hemiLight.intensity = THREE.MathUtils.damp(hemiLight.intensity, isDusk ? 0.35 : 0.75, 5, delta);
      for (const mat of emissiveMaterials) {
        mat.emissiveIntensity = THREE.MathUtils.damp(mat.emissiveIntensity, isDusk ? 1.85 : 0.55, 5, delta);
      }

      // Smooth camera preset transition
      if (transitioningRef.current) {
        const coords = PRESET_COORDS[presetRef.current];
        targetPosVec.set(...coords.pos);
        targetLookVec.set(...coords.target);
        const alpha = 1 - Math.exp(-6 * delta);
        camera.position.lerp(targetPosVec, alpha);
        controls.target.lerp(targetLookVec, alpha);
        if (camera.position.distanceTo(targetPosVec) < 0.05) {
          transitioningRef.current = false;
        }
      }

      controls.autoRotate = !isSoftwareGl && autoRotateRef.current && !transitioningRef.current;
      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', cancelTransition);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      envTex.dispose();
      renderer.dispose();
    };
  }, [landmarkId]);

  if (webglError) {
    return (
      <div className="relative w-full h-72 sm:h-96 rounded-xl bg-stone-900 text-stone-100 flex flex-col items-center justify-center p-6 text-center">
        <Camera className="w-8 h-8 text-amber-400 mb-2" />
        <p className="font-semibold text-base">{title}</p>
        <p className="text-sm text-stone-300 mt-1 max-w-md">{caption}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-72 sm:h-96 rounded-xl overflow-hidden bg-stone-100 border border-stone-200 select-none">
      {/* Isolated WebGL mount container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top minimal spec caption */}
      <div className="absolute top-3 left-3 right-3 flex items-start justify-between pointer-events-none gap-2">
        <div className="bg-stone-950/80 text-stone-50 px-3 py-1.5 rounded-lg text-xs max-w-md pointer-events-auto">
          <div className="font-semibold">{title}</div>
          <div className="text-stone-300 mt-0.5 hidden sm:block">{caption}</div>
        </div>
        <button
          type="button"
          onClick={() => setControlsVisible((prev) => !prev)}
          className="pointer-events-auto inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-stone-950/80 text-stone-100 text-xs font-medium hover:bg-stone-900 transition-colors whitespace-nowrap shrink-0"
          aria-label={controlsVisible ? 'Ẩn thanh điều khiển 3D' : 'Hiện thanh điều khiển 3D'}
        >
          {controlsVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
          <span>{controlsVisible ? 'Thu gọn' : 'Điều khiển'}</span>
        </button>
      </div>

      {/* Unified bottom control dock (zero backdrop-filter over WebGL) */}
      {controlsVisible && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 w-[94%] max-w-xl bg-stone-950/90 text-stone-100 rounded-xl px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-1">
            {(
              [
                ['overview', 'Toàn cảnh'],
                ['closeup', 'Cận cảnh'],
                ['aerial', 'Trên cao'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => setPreset(key)}
                className={`px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                  preset === key
                    ? 'bg-amber-500 text-stone-950'
                    : 'text-stone-200 hover:bg-stone-800'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setLighting((l) => (l === 'day' ? 'dusk' : 'day'))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-stone-800 hover:bg-stone-700 text-stone-100 font-medium transition-colors whitespace-nowrap shrink-0"
            >
              {lighting === 'day' ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ban ngày</span>
                </>
              ) : (
                <>
                  <Sunset className="w-3.5 h-3.5 text-orange-400" />
                  <span>Hoàng hôn</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setAutoRotate((r) => !r)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md font-medium transition-colors whitespace-nowrap shrink-0 ${
                autoRotate
                  ? 'bg-teal-700 text-white'
                  : 'bg-stone-800 text-stone-300 hover:bg-stone-700'
              }`}
              title="Bật hoặc tắt tự động xoay mô hình"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Xoay 360°</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
