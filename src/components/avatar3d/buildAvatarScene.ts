import * as THREE from "three";

export interface BuiltAvatarRig {
  root: THREE.Group;
  head: THREE.Group;
  mateArm: THREE.Group;
  typingHand: THREE.Object3D;
  steamGroup: THREE.Group;
  dispose: () => void;
}

const PALETTE = {
  skin: 0xe6ad82,
  hair: 0x3b2c26,
  hoodie: 0x2557a7,
  hoodieDark: 0x1a3f7a,
  gold: 0xf59e0b,
  pants: 0x1e293b,
  shoes: 0x57534e,
  sole: 0xe2e8f0,
  glasses: 0x2c221e,
  lens: 0xdbeafe,
  deskTop: 0xe7c697,
  deskLeg: 0xe2e8f0,
  chair: 0xcbd5e1,
  chairDark: 0x475569,
  laptop: 0x94a3b8,
  laptopDark: 0x1e293b,
  screenBg: 0x0f172a,
  cuia: 0x7c3f1d,
  cuiaRim: 0xcbd5e1,
  erva: 0x4d9e38,
  water: 0x5b4626,
  bomba: 0xdbe4ee,
  thermosBody: 0x1e3a8a,
  thermosSteel: 0xcbd5e1,
  thermosCap: 0x0f172a,
  pot: 0x2f855a,
  plant: 0x48bb78,
  codeBlue: 0x60a5fa,
  codeGold: 0xfbbf24,
  codeGreen: 0x34d399,
};

function mat(
  color: number,
  options?: Partial<THREE.MeshStandardMaterialParameters>
): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness: 0.68,
    metalness: 0.04,
    ...options,
  });
}

function addBox(
  parent: THREE.Object3D,
  size: [number, number, number],
  material: THREE.Material,
  pos: [number, number, number] = [0, 0, 0],
  rot: [number, number, number] = [0, 0, 0],
  castShadow = true
): THREE.Mesh {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(size[0], size[1], size[2]), material);
  mesh.position.set(pos[0], pos[1], pos[2]);
  mesh.rotation.set(rot[0], rot[1], rot[2]);
  mesh.castShadow = castShadow;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function buildDeskAndProps(root: THREE.Group) {
  const desk = new THREE.Group();
  root.add(desk);

  const woodMat = mat(PALETTE.deskTop);
  const legMat = mat(PALETTE.deskLeg);
  const laptopMat = mat(PALETTE.laptop, { metalness: 0.35, roughness: 0.35 });
  const keyMat = mat(PALETTE.laptopDark, { roughness: 0.72 });
  const screenMat = new THREE.MeshStandardMaterial({
    color: PALETTE.screenBg,
    emissive: 0x172554,
    emissiveIntensity: 0.65,
    roughness: 0.25,
  });

  // Desk tabletop & 4 legs
  addBox(desk, [2.25, 0.11, 1.08], woodMat, [0, 0.92, 0.32]);
  const legPos: [number, number][] = [
    [-0.98, -0.1],
    [0.98, -0.1],
    [-0.98, 0.74],
    [0.98, 0.74],
  ];
  legPos.forEach(([lx, lz]) => {
    addBox(desk, [0.1, 0.92, 0.1], legMat, [lx, 0.46, lz]);
  });

  // Laptop centered in front of character, screen facing character (-Z)
  const laptop = new THREE.Group();
  laptop.position.set(-0.04, 0.99, 0.24);
  laptop.rotation.y = 0;
  desk.add(laptop);

  addBox(laptop, [0.7, 0.032, 0.48], laptopMat, [0, 0, 0]);
  // Keyboard near the hinge/screen (+Z)
  addBox(laptop, [0.56, 0.014, 0.24], keyMat, [0, 0.02, 0.06], [0, 0, 0], false);
  // Trackpad in front, closer to the user (-Z)
  addBox(laptop, [0.18, 0.008, 0.11], keyMat, [0, 0.018, -0.14], [0, 0, 0], false);

  const lid = new THREE.Group();
  lid.position.set(0, 0.016, 0.23);
  lid.rotation.x = -0.26;
  laptop.add(lid);
  addBox(lid, [0.7, 0.46, 0.028], laptopMat, [0, 0.23, 0]);
  addBox(lid, [0.62, 0.38, 0.012], screenMat, [0, 0.23, -0.015], [0, 0, 0], false);

  // Glowing code lines on screen facing character (-Z)
  const barColors = [PALETTE.codeBlue, PALETTE.codeGold, PALETTE.codeGreen, PALETTE.codeBlue];
  barColors.forEach((col, i) => {
    const barMat = new THREE.MeshBasicMaterial({ color: col });
    const width = 0.22 + ((i * 7) % 3) * 0.1;
    addBox(
      lid,
      [width, 0.026, 0.008],
      barMat,
      [-0.22 + width / 2, 0.34 - i * 0.068, -0.022],
      [0, 0, 0],
      false
    );
  });

  // Thermos flask (Garrafa Térmica) on the right side of the character (-X)
  const thermos = new THREE.Group();
  thermos.position.set(-0.76, 0.98, 0.22);
  thermos.rotation.y = 0.4;
  desk.add(thermos);

  const thermosBodyMat = mat(PALETTE.thermosBody, { roughness: 0.42 });
  const thermosSteelMat = mat(PALETTE.thermosSteel, { metalness: 0.55, roughness: 0.28 });
  const thermosCapMat = mat(PALETTE.thermosCap, { roughness: 0.55 });

  // Base + Stainless Steel Body + Top Collar + Stopper Cap + Side Handle
  addBox(thermos, [0.24, 0.06, 0.24], thermosCapMat, [0, 0.03, 0]);
  addBox(thermos, [0.22, 0.38, 0.22], thermosSteelMat, [0, 0.25, 0]);
  addBox(thermos, [0.23, 0.22, 0.23], thermosBodyMat, [0, 0.24, 0]);
  addBox(thermos, [0.2, 0.07, 0.2], thermosCapMat, [0, 0.47, 0]);
  addBox(thermos, [0.12, 0.06, 0.12], thermosSteelMat, [0, 0.53, 0]);
  // Spout pointing slightly forward
  addBox(thermos, [0.05, 0.04, 0.09], thermosCapMat, [0, 0.48, 0.12]);
  // Voxel handle on the outer side
  addBox(thermos, [0.045, 0.24, 0.06], thermosCapMat, [-0.14, 0.28, 0]);
  addBox(thermos, [0.06, 0.045, 0.06], thermosCapMat, [-0.12, 0.38, 0]);
  addBox(thermos, [0.06, 0.045, 0.06], thermosCapMat, [-0.12, 0.18, 0]);

  // Mini voxel succulent on front-left corner of desk
  const potMat = mat(PALETTE.pot);
  const plantMat = mat(PALETTE.plant);
  addBox(desk, [0.2, 0.18, 0.2], potMat, [-0.84, 1.06, 0.58]);
  addBox(desk, [0.16, 0.1, 0.16], plantMat, [-0.84, 1.19, 0.58]);
  addBox(desk, [0.09, 0.09, 0.09], plantMat, [-0.84, 1.27, 0.58]);

  // Warm amber gold sticky-note holder on front-right of desk
  const goldMat = mat(PALETTE.gold);
  const paperMat = mat(0xfef9c3);
  addBox(desk, [0.22, 0.07, 0.22], goldMat, [0.64, 1.01, 0.56], [0, -0.22, 0]);
  addBox(desk, [0.17, 0.05, 0.17], paperMat, [0.64, 1.045, 0.56], [0, -0.22, 0], false);
}

function buildChair(root: THREE.Group) {
  const chair = new THREE.Group();
  chair.position.set(0.0, 0, -0.56);
  root.add(chair);

  const seatMat = mat(PALETTE.chair);
  const darkMat = mat(PALETTE.chairDark);

  addBox(chair, [0.76, 0.12, 0.72], seatMat, [0, 0.62, 0]);
  addBox(chair, [0.72, 0.85, 0.12], seatMat, [0, 1.12, -0.34]);
  addBox(chair, [0.1, 0.07, 0.48], seatMat, [-0.38, 0.92, -0.06]);
  addBox(chair, [0.1, 0.07, 0.48], seatMat, [0.38, 0.92, -0.06]);
  addBox(chair, [0.06, 0.28, 0.08], darkMat, [-0.38, 0.76, -0.1]);
  addBox(chair, [0.06, 0.28, 0.08], darkMat, [0.38, 0.76, -0.1]);

  addBox(chair, [0.1, 0.48, 0.1], darkMat, [0, 0.34, 0]);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = new THREE.Group();
    leg.position.set(0, 0.12, 0);
    leg.rotation.y = a;
    chair.add(leg);
    addBox(leg, [0.07, 0.06, 0.38], seatMat, [0, 0, 0.19]);
    addBox(leg, [0.09, 0.09, 0.09], darkMat, [0, -0.06, 0.35]);
  }
}

function buildChimarrao(parent: THREE.Object3D): THREE.Group {
  const mate = new THREE.Group();
  parent.add(mate);

  const cuiaMat = mat(PALETTE.cuia, { roughness: 0.65 });
  const rimMat = mat(PALETTE.cuiaRim, { metalness: 0.45, roughness: 0.3 });
  const ervaMat = mat(PALETTE.erva, { roughness: 0.95 });
  const waterMat = mat(PALETTE.water, { roughness: 0.15, metalness: 0.12 });
  const bombaMat = mat(PALETTE.bomba, { metalness: 0.72, roughness: 0.22 });
  const goldMat = mat(PALETTE.gold, { metalness: 0.5, roughness: 0.3 });

  // Cuia body & silver rim
  addBox(mate, [0.14, 0.07, 0.14], cuiaMat, [0, -0.13, 0]);
  addBox(mate, [0.22, 0.18, 0.22], cuiaMat, [0, 0, 0]);
  addBox(mate, [0.24, 0.04, 0.24], rimMat, [0, 0.1, 0]);

  // Split top: LEFT half (+X from character perspective) = green erva-mate mound,
  // RIGHT half (-X) = lower hot water surface
  addBox(mate, [0.095, 0.065, 0.19], ervaMat, [0.048, 0.138, 0]);
  addBox(mate, [0.075, 0.03, 0.15], ervaMat, [0.052, 0.175, 0]);
  addBox(mate, [0.095, 0.022, 0.19], waterMat, [-0.048, 0.114, 0], [0, 0, 0], false);

  // Bomba (metal straw) emerging from the water side and angled toward the character (-Z)
  const bombaPivot = new THREE.Group();
  bombaPivot.position.set(-0.04, 0.12, -0.02);
  bombaPivot.rotation.set(-0.42, 0, -0.12);
  mate.add(bombaPivot);

  addBox(bombaPivot, [0.032, 0.34, 0.032], bombaMat, [0, 0.15, 0]);
  addBox(bombaPivot, [0.046, 0.038, 0.046], goldMat, [0, 0.21, 0]);
  // Mouthpiece tip pointing slightly more toward mouth
  addBox(bombaPivot, [0.036, 0.05, 0.036], bombaMat, [0, 0.33, -0.01], [-0.25, 0, 0]);

  // Subtle voxel steam rising from the hot water side
  const steamGroup = new THREE.Group();
  steamGroup.position.set(-0.045, 0.16, 0);
  mate.add(steamGroup);
  const steamMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.45,
    roughness: 1,
  });
  for (let i = 0; i < 3; i++) {
    addBox(
      steamGroup,
      [0.048, 0.048, 0.048],
      steamMat,
      [(i - 1) * 0.03, i * 0.1, ((i % 2) - 0.5) * 0.03],
      [0, 0, 0],
      false
    );
  }

  return steamGroup;
}

function buildCharacter(root: THREE.Group): {
  head: THREE.Group;
  mateArm: THREE.Group;
  typingHand: THREE.Object3D;
  steamGroup: THREE.Group;
} {
  // Character seated squarely behind the desk facing +Z (toward the laptop)
  const char = new THREE.Group();
  char.position.set(0.0, 0.68, -0.44);
  root.add(char);

  const skinMat = mat(PALETTE.skin);
  const hairMat = mat(PALETTE.hair);
  const hoodieMat = mat(PALETTE.hoodie);
  const hoodieDarkMat = mat(PALETTE.hoodieDark);
  const goldMat = mat(PALETTE.gold);
  const pantsMat = mat(PALETTE.pants);
  const shoeMat = mat(PALETTE.shoes);
  const soleMat = mat(PALETTE.sole);
  const glassesMat = mat(PALETTE.glasses, { roughness: 0.35 });
  const lensMat = new THREE.MeshStandardMaterial({
    color: PALETTE.lens,
    transparent: true,
    opacity: 0.32,
    roughness: 0.15,
    metalness: 0.1,
  });
  const eyeMat = mat(0x1f1410, { roughness: 0.25 });

  // Torso + hood + amber gold drawstrings
  addBox(char, [0.62, 0.66, 0.44], hoodieMat, [0, 0.35, 0]);
  addBox(char, [0.56, 0.16, 0.48], hoodieDarkMat, [0, 0.68, -0.05]);
  addBox(char, [0.03, 0.22, 0.03], goldMat, [-0.08, 0.5, 0.23]);
  addBox(char, [0.03, 0.22, 0.03], goldMat, [0.08, 0.5, 0.23]);

  // Seated legs + sneakers
  [-0.16, 0.16].forEach((lx) => {
    addBox(char, [0.2, 0.18, 0.44], pantsMat, [lx, 0.04, 0.22]);
    addBox(char, [0.18, 0.44, 0.18], pantsMat, [lx, -0.22, 0.4]);
    addBox(char, [0.2, 0.12, 0.32], shoeMat, [lx, -0.48, 0.47]);
    addBox(char, [0.21, 0.045, 0.34], soleMat, [lx, -0.55, 0.47]);
  });

  // Right arm (anatomical right, -X) reaching forward onto the laptop keyboard
  const rightTypingArm = new THREE.Group();
  rightTypingArm.position.set(-0.34, 0.54, 0.04);
  char.add(rightTypingArm);
  addBox(rightTypingArm, [0.18, 0.18, 0.48], hoodieMat, [0.04, -0.1, 0.22], [0.35, -0.18, 0]);
  const typingHand = addBox(rightTypingArm, [0.15, 0.11, 0.16], skinMat, [0.12, -0.19, 0.48]);

  // Left arm (anatomical left, +X) holding the chimarrão cuia comfortably in front of chest
  const mateArm = new THREE.Group();
  mateArm.position.set(0.34, 0.42, 0.08);
  char.add(mateArm);
  addBox(mateArm, [0.18, 0.18, 0.42], hoodieMat, [-0.02, -0.08, 0.18], [0.22, 0.32, 0]);
  addBox(mateArm, [0.15, 0.13, 0.15], skinMat, [-0.1, -0.1, 0.38]);

  const mateHolder = new THREE.Group();
  mateHolder.position.set(-0.14, -0.06, 0.44);
  mateArm.add(mateHolder);
  const steamGroup = buildChimarrao(mateHolder);

  // Voxel Head
  const head = new THREE.Group();
  head.position.set(0, 1.06, 0.02);
  char.add(head);

  addBox(head, [0.68, 0.64, 0.64], skinMat, [0, 0, 0]);
  addBox(head, [0.1, 0.16, 0.12], skinMat, [-0.36, -0.03, 0]);
  addBox(head, [0.1, 0.16, 0.12], skinMat, [0.36, -0.03, 0]);

  // Wavy voxel hair
  addBox(head, [0.74, 0.22, 0.72], hairMat, [0, 0.28, -0.02]);
  addBox(head, [0.74, 0.46, 0.2], hairMat, [0, 0.08, -0.28]);
  addBox(head, [0.24, 0.14, 0.24], hairMat, [-0.2, 0.42, 0.12]);
  addBox(head, [0.26, 0.16, 0.22], hairMat, [0.06, 0.44, 0.08]);
  addBox(head, [0.22, 0.12, 0.22], hairMat, [0.24, 0.4, -0.04]);

  // Eyes + brows
  addBox(head, [0.08, 0.1, 0.04], eyeMat, [-0.14, 0.02, 0.32], [0, 0, 0], false);
  addBox(head, [0.08, 0.1, 0.04], eyeMat, [0.14, 0.02, 0.32], [0, 0, 0], false);
  addBox(head, [0.14, 0.04, 0.04], hairMat, [-0.14, 0.14, 0.33], [0, 0, 0], false);
  addBox(head, [0.14, 0.04, 0.04], hairMat, [0.14, 0.14, 0.33], [0, 0, 0], false);

  // Voxel glasses frames + bridge + temples
  const frameThick = 0.035;
  [-0.15, 0.15].forEach((gx) => {
    addBox(head, [0.22, frameThick, 0.04], glassesMat, [gx, 0.11, 0.36]);
    addBox(head, [0.22, frameThick, 0.04], glassesMat, [gx, -0.07, 0.36]);
    addBox(head, [frameThick, 0.2, 0.04], glassesMat, [gx - 0.1, 0.02, 0.36]);
    addBox(head, [frameThick, 0.2, 0.04], glassesMat, [gx + 0.1, 0.02, 0.36]);
    addBox(head, [0.18, 0.16, 0.02], lensMat, [gx, 0.02, 0.35], [0, 0, 0], false);
  });
  addBox(head, [0.1, frameThick, 0.04], glassesMat, [0, 0.04, 0.36]);
  addBox(head, [0.03, 0.03, 0.32], glassesMat, [-0.35, 0.03, 0.2]);
  addBox(head, [0.03, 0.03, 0.32], glassesMat, [0.35, 0.03, 0.2]);

  // Smile
  addBox(head, [0.16, 0.03, 0.03], glassesMat, [0, -0.17, 0.32], [0, 0, 0], false);

  return { head, mateArm, typingHand, steamGroup };
}

export function buildAvatarRig(): BuiltAvatarRig {
  const root = new THREE.Group();

  buildDeskAndProps(root);
  buildChair(root);
  const { head, mateArm, typingHand, steamGroup } = buildCharacter(root);

  root.position.set(0.0, -0.1, 0);

  const dispose = () => {
    root.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
  };

  return { root, head, mateArm, typingHand, steamGroup, dispose };
}
