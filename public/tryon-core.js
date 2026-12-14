/* TailorConnect Photorealistic Try-On Core Engine
 * Shared by ARCameraTryOn (React) and VirtualFit Spatial Arc (/virtualfit.html).
 * Provides:
 *  - GARMENT_WARDROBE (16 transparent studio garments with measured alpha anchors)
 *  - Luminance-preserving fabric tinting (with automatic crisp white collar/shirt preservation)
 *  - Soft throat back-collar cutout + Piecewise Affine Mesh deformation over MediaPipe Pose landmarks
 */
(function (global) {
  'use strict';

  const GARMENT_WARDROBE = [
    {
      id: 'suit',
      slug: 'navy-suit',
      name: 'Navy Bespoke Suit',
      category: 'Formals & Suits',
      fitNote: 'Structured Shoulder · Peak/Notch',
      baseStitch: 2450,
      meters: 3.5,
      lapels: ['Notch Lapel', 'Peak Lapel', 'Shawl Lapel'],
      defaultLapel: 'Notch Lapel',
      img: '/garments/navy-suit.png',
      preserveWhiteShirt: true,
      throatErase: { centerV: 0.072, rx: 0.055, ry: 0.040 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.1734, shoulderLeftU: 0.25, shoulderRightU: 0.75, armpitV: 0.4516, torsoLeftU: 0.2906, torsoRightU: 0.7063, hemV: 0.9578, cuffLeft: [0.1203, 0.8187], cuffRight: [0.8758, 0.8187] },
      colors: [
        ['Midnight Navy', '#1B2D4F', 'hue', 0],
        ['Charcoal Slate', '#363940', 'color', 0.92],
        ['Deep Burgundy', '#5C1B28', 'color', 0.88],
        ['Forest Emerald', '#184438', 'color', 0.88],
        ['Obsidian Black', '#16181D', 'multiply', 0.65],
      ],
    },
    {
      id: 'blazer',
      slug: 'ivory-blazer',
      name: 'Ivory Linen Blazer',
      category: 'Formals & Suits',
      fitNote: 'Tailored Drape · Pocket Square',
      baseStitch: 2150,
      meters: 2.6,
      lapels: ['Notch Lapel', 'Ticket Pocket', 'Soft Shoulder'],
      defaultLapel: 'Notch Lapel',
      img: '/garments/ivory-blazer.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.068, rx: 0.056, ry: 0.040 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.1359, shoulderLeftU: 0.3109, shoulderRightU: 0.6859, armpitV: 0.3703, torsoLeftU: 0.3094, torsoRightU: 0.6891, hemV: 0.9578, cuffLeft: [0.3109, 0.8106], cuffRight: [0.6859, 0.8106] },
      colors: [
        ['Pure Ivory', '#EFECE3', 'none', 0],
        ['Steel Blue', '#6E8CA8', 'multiply', 0.84],
        ['Warm Sand', '#D5C3A5', 'multiply', 0.76],
        ['Sage Olive', '#7E8E76', 'multiply', 0.82],
        ['Charcoal Linen', '#4B4F56', 'multiply', 0.88],
      ],
    },
    {
      id: 'tuxedo',
      slug: 'black-tuxedo',
      name: 'Satin Shawl Tuxedo',
      category: 'Formals & Suits',
      fitNote: 'Silk Shawl Lapel · Bow Tie',
      baseStitch: 3200,
      meters: 3.6,
      lapels: ['Shawl Satin', 'Peak Satin', 'Dinner Single-Btn'],
      defaultLapel: 'Shawl Satin',
      img: '/garments/black-tuxedo.png',
      preserveWhiteShirt: true,
      throatErase: { centerV: 0.068, rx: 0.054, ry: 0.036 },
      anchors: { collarTopV: 0.0422, shoulderV: 0.1562, shoulderLeftU: 0.2719, shoulderRightU: 0.725, armpitV: 0.45, torsoLeftU: 0.2891, torsoRightU: 0.7063, hemV: 0.9578, cuffLeft: [0.1617, 0.8203], cuffRight: [0.8352, 0.8203] },
      colors: [
        ['Obsidian Satin', '#17191E', 'none', 0],
        ['Midnight Velvet', '#1C284C', 'color', 0.85],
        ['Royal Plum', '#36215E', 'color', 0.88],
        ['Deep Wine', '#5A1B27', 'color', 0.88],
      ],
    },
    {
      id: 'bandhgala',
      slug: 'bandhgala',
      name: 'Jodhpuri Bandhgala',
      category: 'Ethnic & Festive',
      fitNote: 'Mandarin Collar · Metal Buttons',
      baseStitch: 2250,
      meters: 2.8,
      lapels: ['Mandarin Collar', 'Military Stand', 'Silk Welt'],
      defaultLapel: 'Mandarin Collar',
      img: '/garments/bandhgala.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.065, rx: 0.054, ry: 0.034 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.1516, shoulderLeftU: 0.2703, shoulderRightU: 0.7312, armpitV: 0.4406, torsoLeftU: 0.2953, torsoRightU: 0.7, hemV: 0.9578, cuffLeft: [0.1422, 0.8187], cuffRight: [0.8555, 0.8187] },
      colors: [
        ['Royal Indigo', '#252652', 'none', 0],
        ['Obsidian Black', '#1B1C22', 'multiply', 0.70],
        ['Burgundy Wine', '#631D2D', 'color', 0.92],
        ['Emerald Silk', '#17463A', 'color', 0.92],
        ['Slate Charcoal', '#43464E', 'color', 0.90],
      ],
    },
    {
      id: 'waistcoat',
      slug: 'nehru-waistcoat',
      name: 'Silk Nehru Waistcoat',
      category: 'Ethnic & Festive',
      fitNote: 'Layered Over Crisp Linen',
      baseStitch: 1450,
      meters: 2.2,
      lapels: ['Mandarin Vest', 'Brass Buttoned', 'Welt Pocket'],
      defaultLapel: 'Mandarin Vest',
      img: '/garments/nehru-waistcoat.png',
      preserveWhiteShirt: true,
      throatErase: { centerV: 0.072, rx: 0.054, ry: 0.038 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.1672, shoulderLeftU: 0.2469, shoulderRightU: 0.75, armpitV: 0.5062, torsoLeftU: 0.2859, torsoRightU: 0.7109, hemV: 0.9578, cuffLeft: [0.1313, 0.8187], cuffRight: [0.8648, 0.8187] },
      colors: [
        ['Royal Burgundy', '#6A202D', 'none', 0],
        ['Midnight Blue', '#1F3154', 'color', 0.92],
        ['Emerald Green', '#1A4B3D', 'color', 0.92],
        ['Onyx Black', '#222429', 'color', 0.95],
        ['Antique Gold', '#9E7E48', 'color', 0.85],
      ],
    },
    {
      id: 'sherwani',
      slug: 'sherwani',
      name: 'Wedding Jacquard Sherwani',
      category: 'Ethnic & Festive',
      fitNote: 'Long Coat · Gold Placket',
      baseStitch: 4200,
      meters: 4.0,
      lapels: ['Zardozi Stand', 'Royal Placket', 'Antique Buttons'],
      defaultLapel: 'Zardozi Stand',
      img: '/garments/sherwani.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.064, rx: 0.044, ry: 0.030 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.1266, shoulderLeftU: 0.325, shoulderRightU: 0.6703, armpitV: 0.375, torsoLeftU: 0.3375, torsoRightU: 0.6578, hemV: 0.9578, cuffLeft: [0.2555, 0.7219], cuffRight: [0.7367, 0.7234] },
      colors: [
        ['Champagne Ivory', '#EAE2D0', 'none', 0],
        ['Blush Peach', '#E6B9B2', 'multiply', 0.78],
        ['Pistachio Sage', '#C6D2B8', 'multiply', 0.82],
        ['Crimson Silk', '#8D2835', 'multiply', 0.86],
        ['Royal Navy', '#2A3F63', 'multiply', 0.86],
      ],
    },
    {
      id: 'kurta',
      slug: 'silk-kurta',
      name: 'Handloom Silk Kurta',
      category: 'Ethnic & Festive',
      fitNote: 'Festive Tunic · Nehru Neck',
      baseStitch: 850,
      meters: 2.5,
      lapels: ['Nehru Collar', 'Embroidered Placket', 'Relaxed Side Slit'],
      defaultLapel: 'Nehru Collar',
      img: '/garments/silk-kurta.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.064, rx: 0.044, ry: 0.030 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.15, shoulderLeftU: 0.3063, shoulderRightU: 0.6906, armpitV: 0.3375, torsoLeftU: 0.3516, torsoRightU: 0.6453, hemV: 0.9578, cuffLeft: [0.3063, 0.7777], cuffRight: [0.7609, 0.6109] },
      colors: [
        ['Pearl Silk', '#EDE8DA', 'none', 0],
        ['Haldi Marigold', '#DFAD45', 'multiply', 0.82],
        ['Royal Blue', '#355B8C', 'multiply', 0.86],
        ['Mint Sage', '#A8BEA6', 'multiply', 0.82],
        ['Wine Maroon', '#7D283A', 'multiply', 0.86],
      ],
    },
    {
      id: 'shirt',
      slug: 'oxford-shirt',
      name: 'Egyptian Oxford Shirt',
      category: 'Shirts & Casuals',
      fitNote: 'Tailored Fit · French Placket',
      baseStitch: 550,
      meters: 1.8,
      lapels: ['Spread Collar', 'Cutaway Collar', 'Button-Down'],
      defaultLapel: 'Spread Collar',
      img: '/garments/oxford-shirt.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.068, rx: 0.052, ry: 0.035 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.1578, shoulderLeftU: 0.2875, shoulderRightU: 0.7109, armpitV: 0.4594, torsoLeftU: 0.3, torsoRightU: 0.6984, hemV: 0.9578, cuffLeft: [0.1812, 0.8187], cuffRight: [0.8172, 0.8187] },
      colors: [
        ['Steel Blue', '#99B2CE', 'none', 0],
        ['Crisp White', '#F4F6F9', 'screen', 0.45],
        ['Navy Executive', '#243554', 'multiply', 0.86],
        ['Blush Pink', '#DFB6BD', 'color', 0.82],
        ['Charcoal Slate', '#4B505A', 'multiply', 0.78],
      ],
    },
    {
      id: 'linen',
      slug: 'linen-shirt',
      name: 'White Resort Linen Shirt',
      category: 'Shirts & Casuals',
      fitNote: 'Breathable Pure Linen',
      baseStitch: 680,
      meters: 1.9,
      lapels: ['Resort Collar', 'Mandarin Linen', 'Rolled Cuffs'],
      defaultLapel: 'Resort Collar',
      img: '/garments/linen-shirt.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.072, rx: 0.052, ry: 0.038 },
      anchors: { collarTopV: 0.0422, shoulderV: 0.1359, shoulderLeftU: 0.2844, shoulderRightU: 0.7219, armpitV: 0.6844, torsoLeftU: 0.2687, torsoRightU: 0.7312, hemV: 0.9563, cuffLeft: [0.1734, 0.8187], cuffRight: [0.8266, 0.8187] },
      colors: [
        ['Pure Ivory', '#F5F4EF', 'none', 0],
        ['Warm Sand', '#D7C9B1', 'multiply', 0.78],
        ['Sky Breeze', '#A8C5DE', 'multiply', 0.78],
        ['Olive Earth', '#7C8565', 'multiply', 0.84],
        ['Terracotta', '#BD6D5A', 'multiply', 0.82],
      ],
    },
    {
      id: 'bomber',
      slug: 'bomber-jacket',
      name: 'Wool-Suede Bomber',
      category: 'Jackets & Knitwear',
      fitNote: 'Open Zip Over White Tee',
      baseStitch: 1850,
      meters: 2.2,
      lapels: ['Ribbed Bomber', 'Silver Zip', 'Side Welt'],
      defaultLapel: 'Ribbed Bomber',
      img: '/garments/bomber-jacket.png',
      preserveWhiteShirt: true,
      throatErase: { centerV: 0.072, rx: 0.062, ry: 0.038 },
      anchors: { collarTopV: 0.0422, shoulderV: 0.1625, shoulderLeftU: 0.2359, shoulderRightU: 0.7547, armpitV: 0.5266, torsoLeftU: 0.25, torsoRightU: 0.7391, hemV: 0.9422, cuffLeft: [0.1094, 0.8063], cuffRight: [0.8867, 0.8063] },
      colors: [
        ['Forest Olive', '#464C3A', 'none', 0],
        ['Espresso Brown', '#4F3A2F', 'color', 0.92],
        ['Midnight Navy', '#23324D', 'color', 0.92],
        ['Charcoal Suede', '#36393F', 'color', 0.95],
      ],
    },
    {
      id: 'hoodie',
      slug: 'casual-hoodie',
      name: 'Heavyweight Cotton Hoodie',
      category: 'Jackets & Knitwear',
      fitNote: 'Double Hood · Kangaroo Pocket',
      baseStitch: 790,
      meters: 2.0,
      lapels: ['Double Hood', 'Drop Shoulder', 'Ribbed Hem'],
      defaultLapel: 'Double Hood',
      img: '/garments/casual-hoodie.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.078, rx: 0.064, ry: 0.042 },
      anchors: { collarTopV: 0.0406, shoulderV: 0.2188, shoulderLeftU: 0.2437, shoulderRightU: 0.7531, armpitV: 0.5281, torsoLeftU: 0.2828, torsoRightU: 0.7094, hemV: 0.9469, cuffLeft: [0.1195, 0.8109], cuffRight: [0.8766, 0.8109] },
      colors: [
        ['Heather Grey', '#A6A8AB', 'none', 0],
        ['Obsidian Black', '#222429', 'multiply', 0.82],
        ['Forest Pine', '#2D4B3E', 'multiply', 0.80],
        ['Navy Fleece', '#253554', 'multiply', 0.80],
        ['Crimson Sport', '#7C232E', 'multiply', 0.78],
      ],
    },
    {
      id: 'sweater',
      slug: 'basic-sweater',
      name: 'Merino Knit Pullover',
      category: 'Jackets & Knitwear',
      fitNote: 'Soft Relaxed Ribbed Knit',
      baseStitch: 890,
      meters: 1.8,
      lapels: ['Crew Rib', 'Raglan Soft', 'Cuffed Sleeve'],
      defaultLapel: 'Crew Rib',
      img: '/garments/basic-sweater.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.076, rx: 0.066, ry: 0.042 },
      anchors: { collarTopV: 0.0469, shoulderV: 0.1609, shoulderLeftU: 0.2531, shoulderRightU: 0.75, armpitV: 0.3641, torsoLeftU: 0.3094, torsoRightU: 0.6891, hemV: 0.9281, cuffLeft: [0.1406, 0.7953], cuffRight: [0.8594, 0.7953] },
      colors: [
        ['Cloud Cream', '#F1EFE9', 'none', 0],
        ['Oat Beige', '#D7CCBA', 'multiply', 0.78],
        ['Sage Leaf', '#A8B79E', 'multiply', 0.80],
        ['Midnight Charcoal', '#35373D', 'multiply', 0.85],
      ],
    },
    {
      id: 'tee',
      slug: 'basic-tee',
      name: 'Supima Crewneck Tee',
      category: 'Shirts & Casuals',
      fitNote: 'Heavy 240GSM Combed Cotton',
      baseStitch: 390,
      meters: 1.2,
      lapels: ['Crew Collar', 'Relaxed Drop', 'Boxy Tee'],
      defaultLapel: 'Crew Collar',
      img: '/garments/basic-tee.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.095, rx: 0.078, ry: 0.036 },
      anchors: { collarTopV: 0.0766, shoulderV: 0.1328, shoulderLeftU: 0.2719, shoulderRightU: 0.7281, armpitV: 0.4437, torsoLeftU: 0.2766, torsoRightU: 0.7266, hemV: 0.9563, cuffLeft: [0.2719, 0.866], cuffRight: [0.7516, 0.4672] },
      colors: [
        ['Optic White', '#F3F2EE', 'none', 0],
        ['Slate Ash', '#B4B6BA', 'multiply', 0.78],
        ['Cobalt Blue', '#2D528F', 'multiply', 0.84],
        ['Olive Sage', '#68745B', 'multiply', 0.84],
        ['Jet Black', '#222428', 'multiply', 0.86],
      ],
    },
    {
      id: 'ringer',
      slug: 'ringer-tee',
      name: 'Contrast Trim Ringer Tee',
      category: 'Shirts & Casuals',
      fitNote: 'Retro Bound Neckline & Cuffs',
      baseStitch: 440,
      meters: 1.2,
      lapels: ['Contrast Rib', 'Classic Cut', 'Slim Tailored'],
      defaultLapel: 'Contrast Rib',
      img: '/garments/ringer-tee.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.072, rx: 0.072, ry: 0.036 },
      anchors: { collarTopV: 0.0437, shoulderV: 0.1047, shoulderLeftU: 0.2578, shoulderRightU: 0.7438, armpitV: 0.4016, torsoLeftU: 0.2531, torsoRightU: 0.7422, hemV: 0.9578, cuffLeft: [0.2578, 0.8403], cuffRight: [0.7875, 0.4391] },
      colors: [
        ['White / Black', '#F2F0EB', 'none', 0],
        ['Cream / Olive', '#EDE4D1', 'multiply', 0.78],
        ['Sky Mist', '#BCD2E8', 'multiply', 0.80],
        ['Warm Blush', '#E8C5C8', 'multiply', 0.80],
      ],
    },
    {
      id: 'navytee',
      slug: 'navy-tee',
      name: 'Midnight Navy Essential Tee',
      category: 'Shirts & Casuals',
      fitNote: 'Dense Mercerized Cotton',
      baseStitch: 410,
      meters: 1.2,
      lapels: ['Crew Rib', 'Executive Trim', 'Tailored Fit'],
      defaultLapel: 'Crew Rib',
      img: '/garments/navy-tee.png',
      preserveWhiteShirt: false,
      throatErase: { centerV: 0.072, rx: 0.074, ry: 0.036 },
      anchors: { collarTopV: 0.0453, shoulderV: 0.1016, shoulderLeftU: 0.2578, shoulderRightU: 0.7453, armpitV: 0.4234, torsoLeftU: 0.2531, torsoRightU: 0.7469, hemV: 0.9563, cuffLeft: [0.2578, 0.8607], cuffRight: [0.7719, 0.45] },
      colors: [
        ['Midnight Navy', '#212D46', 'none', 0],
        ['Forest Green', '#1F463B', 'color', 0.90],
        ['Deep Burgundy', '#5E202C', 'color', 0.90],
        ['Charcoal', '#34363B', 'color', 0.92],
      ],
    },
    {
      id: 'blouse',
      slug: 'bridal-blouse',
      name: 'Bridal Zardozi Saree Blouse',
      category: 'Women & Bridal',
      fitNote: 'Princess Cut · Gold Zardozi',
      baseStitch: 850,
      meters: 1.0,
      lapels: ['Sweetheart Zardozi', 'Deep-V Princess', 'Elbow Sleeve'],
      defaultLapel: 'Sweetheart Zardozi',
      img: '/garments/bridal-blouse.png',
      preserveWhiteShirt: false,
      throatErase: { rx: 0 },
      anchors: { collarTopV: 0.1859, shoulderV: 0.26, shoulderLeftU: 0.145, shoulderRightU: 0.855, armpitV: 0.5891, torsoLeftU: 0.2391, torsoRightU: 0.7594, hemV: 0.8141, cuffLeft: [0.1625, 0.7375], cuffRight: [0.8367, 0.7375] },
      colors: [
        ['Bridal Crimson', '#7E1A2A', 'none', 0],
        ['Royal Purple', '#482468', 'color', 0.92],
        ['Peacock Emerald', '#175249', 'color', 0.92],
        ['Magenta Rani', '#981F5B', 'color', 0.92],
        ['Midnight Navy', '#1F2C52', 'color', 0.92],
      ],
    },
  ];

  // Image + Tinted Sprite Cache
  const imageCache = new Map();
  const tintCache = new Map();

  function loadGarmentImage(src) {
    if (imageCache.has(src)) return Promise.resolve(imageCache.get(src));
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        imageCache.set(src, img);
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  function preloadPriority(priorityId) {
    const first = GARMENT_WARDROBE.find((g) => g.id === priorityId || g.slug === priorityId) || GARMENT_WARDROBE[0];
    const firstPromise = first ? loadGarmentImage(first.img) : Promise.resolve(null);
    // Warm up remaining wardrobe asynchronously right after the active garment is ready
    const restPromise = firstPromise.then(() =>
      Promise.all(
        GARMENT_WARDROBE.filter((g) => g.img !== first?.img).map((g) => loadGarmentImage(g.img))
      )
    );
    return { firstPromise, restPromise };
  }

  function preloadAllGarments() {
    return Promise.all(GARMENT_WARDROBE.map((g) => loadGarmentImage(g.img)));
  }

  function hexToRgb(hex) {
    const clean = hex.replace('#', '');
    const n = parseInt(clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }

  /**
   * Produces a cached 640x640 offscreen canvas with:
   *  1) Realistic dye shade applied (keeping shadows & crisp white dress-shirt areas untouched when preserveWhiteShirt=true)
   *  2) Soft feathered throat aperture inside the top back-collar oval so real neck skin remains visible
   */
  function getPreparedSprite(garment, colorTuple, punchThroat) {
    const srcImg = imageCache.get(garment.img);
    if (!srcImg) return null;

    const cName = (colorTuple && colorTuple[0]) || 'default';
    const cHex = (colorTuple && colorTuple[1]) || '#ffffff';
    const cMode = (colorTuple && colorTuple[2]) || 'none';
    const cStrength = (colorTuple && colorTuple[3]) || 0;
    const key = `${garment.slug}::${cName}::${punchThroat ? 'neck' : 'full'}`;
    if (tintCache.has(key)) return tintCache.get(key);

    const W = srcImg.naturalWidth || 640;
    const H = srcImg.naturalHeight || 640;
    const buf = document.createElement('canvas');
    buf.width = W;
    buf.height = H;
    const ctx = buf.getContext('2d');
    ctx.drawImage(srcImg, 0, 0, W, H);

    // Apply fabric color dye cleanly
    if (cMode !== 'none' && cStrength > 0) {
      if (garment.preserveWhiteShirt) {
        // Compute a luminance-preserving tint ONLY on non-white cloth pixels (preserves crisp shirt + tie whites!)
        const imgData = ctx.getImageData(0, 0, W, H);
        const d = imgData.data;
        const [tr, tg, tb] = hexToRgb(cHex);
        const tLuma = (0.299 * tr + 0.587 * tg + 0.114 * tb) || 1;
        for (let i = 0; i < d.length; i += 4) {
          const a = d[i + 3];
          if (a < 15) continue;
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const mn = Math.min(r, g, b);
          const mx = Math.max(r, g, b);
          // Skip bright low-chroma shirt/pocket-square whites
          if (mn > 185 && mx - mn < 26) continue;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const ratio = Math.min(2.1, lum / Math.max(28, tLuma));
          const nr = cMode === 'multiply' ? (r * tr) / 255 : Math.min(255, tr * (0.22 + 0.78 * ratio));
          const ng = cMode === 'multiply' ? (g * tg) / 255 : Math.min(255, tg * (0.22 + 0.78 * ratio));
          const nb = cMode === 'multiply' ? (b * tb) / 255 : Math.min(255, tb * (0.22 + 0.78 * ratio));
          d[i] = Math.round(r + (nr - r) * cStrength);
          d[i + 1] = Math.round(g + (ng - g) * cStrength);
          d[i + 2] = Math.round(b + (nb - b) * cStrength);
        }
        ctx.putImageData(imgData, 0, 0);
      } else {
        const tintBuf = document.createElement('canvas');
        tintBuf.width = W;
        tintBuf.height = H;
        const tctx = tintBuf.getContext('2d');
        tctx.drawImage(buf, 0, 0);
        tctx.globalCompositeOperation = cMode === 'screen' ? 'screen' : cMode === 'color' ? 'color' : 'multiply';
        tctx.globalAlpha = cStrength;
        tctx.fillStyle = cHex;
        tctx.fillRect(0, 0, W, H);
        // Clip cleanly back to alpha silhouette
        ctx.globalCompositeOperation = 'source-in';
        ctx.drawImage(tintBuf, 0, 0);
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    // Soft feathered cutout inside hollow upper back collar when wearing over a real face/neck
    if (punchThroat && garment.throatErase && garment.throatErase.rx > 0) {
      const te = garment.throatErase;
      const cx = W * 0.5;
      const cy = H * te.centerV;
      const rx = W * te.rx;
      const ry = H * te.ry;

      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      const grad = ctx.createRadialGradient(0, 0, rx * 0.45, 0, 0, rx * 1.15);
      grad.addColorStop(0, 'rgba(0,0,0,0.96)');
      grad.addColorStop(0.68, 'rgba(0,0,0,0.72)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, rx * 1.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    tintCache.set(key, buf);
    return buf;
  }

  /**
   * Draw one textured triangle (src -> dst) with 0.75px centroid expansion to eliminate anti-alias hairlines.
   */
  function drawTexturedTriangle(ctx, img, s0, s1, s2, d0, d1, d2) {
    const cx = (d0.x + d1.x + d2.x) / 3;
    const cy = (d0.y + d1.y + d2.y) / 3;
    const expand = (p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const l = Math.hypot(dx, dy) || 1;
      return { x: p.x + (dx / l) * 0.75, y: p.y + (dy / l) * 0.75 };
    };
    const e0 = expand(d0);
    const e1 = expand(d1);
    const e2 = expand(d2);

    const denom = s0.x * (s1.y - s2.y) + s1.x * (s2.y - s0.y) + s2.x * (s0.y - s1.y);
    if (Math.abs(denom) < 1e-4) return;

    const a = (d0.x * (s1.y - s2.y) + d1.x * (s2.y - s0.y) + d2.x * (s0.y - s1.y)) / denom;
    const b = (d0.y * (s1.y - s2.y) + d1.y * (s2.y - s0.y) + d2.y * (s0.y - s1.y)) / denom;
    const c = (d0.x * (s2.x - s1.x) + d1.x * (s0.x - s2.x) + d2.x * (s1.x - s0.x)) / denom;
    const d = (d0.y * (s2.x - s1.x) + d1.y * (s0.x - s2.x) + d2.y * (s1.x - s0.x)) / denom;
    const e = (d0.x * (s1.x * s2.y - s2.x * s1.y) + d1.x * (s2.x * s0.y - s0.x * s2.y) + d2.x * (s0.x * s1.y - s1.x * s0.y)) / denom;
    const f = (d0.y * (s1.x * s2.y - s2.x * s1.y) + d1.y * (s2.x * s0.y - s0.x * s2.y) + d2.y * (s0.x * s1.y - s1.x * s0.y)) / denom;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(e0.x, e0.y);
    ctx.lineTo(e1.x, e1.y);
    ctx.lineTo(e2.x, e2.y);
    ctx.closePath();
    ctx.clip();
    ctx.transform(a, b, c, d, e, f);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  /**
   * Computes high-accuracy anatomical pose geometry from raw MediaPipe Pose Landmarks.
   * Ensures the collar rises up around the neck/traps (not below clavicle) and padded shoulders
   * cover outer deltoids seamlessly.
   */
  function buildPoseGeometry(pose, srcW, srcH, viewW, viewH, shouldMirror, cal) {
    const scale = cal?.scale ?? 1.0;
    const offsetY = cal?.offsetY ?? 0;
    const shoulderFactor = cal?.shoulderFactor ?? 1.0;

    const mapPt = (lm) => {
      if (!lm) return null;
      const coverScale = Math.max(viewW / srcW, viewH / srcH);
      const renW = srcW * coverScale;
      const renH = srcH * coverScale;
      const offX = (viewW - renW) * 0.5;
      const offY = (viewH - renH) * 0.5;
      const nx = shouldMirror ? 1 - lm.x : lm.x;
      return { x: nx * renW + offX, y: lm.y * renH + offY, vis: lm.visibility ?? 1 };
    };

    if (pose && pose[11] && pose[12] && (pose[11].visibility ?? 1) > 0.3 && (pose[12].visibility ?? 1) > 0.3) {
      const p11 = mapPt(pose[11]);
      const p12 = mapPt(pose[12]);
      const p13 = mapPt(pose[13]);
      const p14 = mapPt(pose[14]);
      const p15 = mapPt(pose[15]);
      const p16 = mapPt(pose[16]);
      const p23 = mapPt(pose[23]);
      const p24 = mapPt(pose[24]);
      const p9 = mapPt(pose[9]);
      const p10 = mapPt(pose[10]);

      const leftIs11 = p11.x <= p12.x;
      const shL = leftIs11 ? p11 : p12;
      const shR = leftIs11 ? p12 : p11;
      const elL = leftIs11 ? p13 : p14;
      const elR = leftIs11 ? p14 : p13;
      const wrL = leftIs11 ? p15 : p16;
      const wrR = leftIs11 ? p16 : p15;

      const rawShW = Math.hypot(shR.x - shL.x, shR.y - shL.y);
      const cx = (shL.x + shR.x) * 0.5;
      const cy = (shL.y + shR.y) * 0.5 + offsetY;
      const tilt = Math.atan2(shR.y - shL.y, shR.x - shL.x);

      // True anatomical collar height above shoulder line (#11-#12 sit below collar ring)
      let neckRise = rawShW * 0.23 * scale;
      if (p9 && p10 && p9.vis > 0.4 && p10.vis > 0.4) {
        const mouthMidY = (p9.y + p10.y) * 0.5;
        const measuredRise = ((shL.y + shR.y) * 0.5 - mouthMidY) * 0.54 * scale;
        if (measuredRise > rawShW * 0.14 && measuredRise < rawShW * 0.45) {
          neckRise = lerp(rawShW * 0.23 * scale, measuredRise, 0.65);
        }
      }

      const hipsOk = p23 && p24 && p23.vis > 0.35 && p24.vis > 0.35;
      const hipW = hipsOk ? Math.hypot(p24.x - p23.x, p24.y - p23.y) * 1.15 * scale : rawShW * 0.96 * scale;
      const rawTorsoH = hipsOk
        ? Math.max(rawShW * 1.18, ((p23.y + p24.y) * 0.5 - (shL.y + shR.y) * 0.5) * scale)
        : rawShW * 1.46 * scale;

      // Calibrated deltoid width (1.26x anatomical shoulder joints) + natural trapezius drape
      const outerShW = rawShW * 1.26 * shoulderFactor * scale;
      const ratio = outerShW / Math.max(1, viewW);
      const estimatedSize = ratio < 0.25 ? 'S (38")' : ratio < 0.35 ? 'M (40")' : ratio < 0.45 ? 'L (42")' : 'XL (44")';

      return {
        isRealPerson: true,
        rawLandmarks: true,
        estimatedSize,
        cx,
        cy,
        rawShW,
        outerShW,
        hipW,
        torsoH: rawTorsoH,
        neckRise,
        tilt,
        shL,
        shR,
        elL: elL && elL.vis > 0.32 ? elL : null,
        elR: elR && elR.vis > 0.32 ? elR : null,
        wrL: wrL && wrL.vis > 0.25 ? wrL : null,
        wrR: wrR && wrR.vis > 0.25 ? wrR : null,
      };
    }

    // Studio default geometry (no person in frame / Studio 3D mode)
    const outerShW = Math.min(viewW * 0.44, 240) * shoulderFactor * scale;
    const cx = viewW * 0.5;
    const cy = viewH * 0.31 + offsetY;
    return {
      isRealPerson: false,
      rawLandmarks: false,
      estimatedSize: 'M (40")',
      cx,
      cy,
      rawShW: outerShW / 1.26,
      outerShW,
      hipW: outerShW * 0.78,
      torsoH: outerShW * 1.14,
      neckRise: outerShW * 0.18,
      tilt: 0,
      shL: { x: cx - outerShW * 0.38, y: cy },
      shR: { x: cx + outerShW * 0.38, y: cy },
      elL: null,
      elR: null,
      wrL: null,
      wrR: null,
    };
  }

  /**
   * Renders the photorealistic garment onto `ctx` using a 5x4 anatomical piecewise-affine triangle warp,
   * soft depth shadow, optional elbow steering, and optional skeleton points.
   */
  function renderAnatomicalGarment(ctx, geom, garment, colorTuple, options) {
    const opts = options || {};
    const sprite = getPreparedSprite(garment, colorTuple, geom.isRealPerson);
    if (!sprite) return false;

    const W = sprite.width;
    const H = sprite.height;
    const a = garment.anchors;
    const spanU = Math.max(0.25, a.shoulderRightU - a.shoulderLeftU);
    const drawW = geom.outerShW / spanU;

    // Vertical scale harmonizes sprite proportions with user's measured neck rise & torso length
    const expectedTorsoPx = Math.max(1, (a.hemV - a.shoulderV) * 0.72 * drawW);
    const targetTorsoPx = garment.id === 'blouse' ? geom.torsoH * 0.55 : geom.torsoH * 1.05;
    const heightStretch = Math.max(0.86, Math.min(1.22, targetTorsoPx / expectedTorsoPx));
    const drawH = drawW * heightStretch;

    const cosT = Math.cos(geom.tilt);
    const sinT = Math.sin(geom.tilt);
    const downX = -sinT;
    const downY = cosT;

    // Shoulder top anchors cleanly above #11-#12 along the trapezius line so real collars tuck inside
    const collarDrop = garment.id === 'blouse' ? 0 : geom.neckRise * 0.34;
    const anchorScreenY = (uV) => (uV - a.shoulderV) * drawH - collarDrop;

    const toScreen = (u, v, dxExtra = 0, dyExtra = 0) => {
      const lx = (u - 0.5) * drawW + dxExtra;
      const ly = anchorScreenY(v) + dyExtra;
      return {
        x: geom.cx + lx * cosT + ly * downX,
        y: geom.cy + lx * sinT + ly * downY,
      };
    };

    // Subtle taper/expansion for hip row + natural 2-joint arm tracking (upper arm + wrist cuff)
    const hipAdjustPx = ((geom.hipW - geom.outerShW * 0.76) * 0.45);
    const shortSleeves = garment.id === 'blouse' || garment.id === 'tee' || garment.id === 'ringer' || garment.id === 'navytee';

    const steerArm = (isLeft, rowIdx, defPt) => {
      const shPt = isLeft ? geom.shL : geom.shR;
      const elPt = isLeft ? geom.elL : geom.elR;
      const wrPt = isLeft ? geom.wrL : geom.wrR;
      if (!shPt) return defPt;

      // Upper arm (row 2 = armpit/bicep level) tracks toward elbow; cuff row (row 3) tracks toward wrist if visible
      const jointPt = rowIdx === 3 && !shortSleeves && wrPt ? wrPt : elPt;
      if (!jointPt) return defPt;

      const jVecX = jointPt.x - shPt.x;
      const jVecY = jointPt.y - shPt.y;
      const jLen = Math.hypot(jVecX, jVecY) || 1;
      const defVecX = defPt.x - shPt.x;
      const defVecY = defPt.y - shPt.y;
      const defLen = Math.hypot(defVecX, defVecY) || 1;
      const targetX = shPt.x + (jVecX / jLen) * defLen;
      const targetY = shPt.y + (jVecY / jLen) * defLen;

      // Guard against inverted behind-head foldover on webcam flicker
      if (targetY < shPt.y - 24) return defPt;
      const blend = rowIdx === 3 && wrPt ? 0.50 : 0.44;
      return {
        x: lerp(defPt.x, targetX, blend),
        y: lerp(defPt.y, targetY, blend * 0.85),
      };
    };

    // 5 U-columns x 4 V-rows mesh
    const us = [0.0, a.shoulderLeftU, 0.5, a.shoulderRightU, 1.0];
    const vs = [a.collarTopV, a.shoulderV, a.armpitV, a.hemV];

    const srcPts = [];
    const dstPts = [];

    for (let r = 0; r < vs.length; r++) {
      const sRow = [];
      const dRow = [];
      const v = vs[r];
      for (let c = 0; c < us.length; c++) {
        const u = us[c];
        sRow.push({ x: u * W, y: v * H });

        let dxExtra = 0;
        let dyExtra = 0;
        if (r === 0) {
          if (c === 2) {
            // Raise center collar apex smoothly up to neck base
            dyExtra = -Math.max(0, geom.neckRise - (a.shoulderV - a.collarTopV) * drawH) * 0.78;
          } else if (c === 1 || c === 3) {
            // Raise trapezius slope slightly above inner shoulder joints
            dyExtra = -geom.neckRise * 0.24;
          }
        }
        if (r === 3 && (c === 1 || c === 3)) {
          dxExtra = c === 1 ? -hipAdjustPx : hipAdjustPx;
        }
        let pt = toScreen(u, v, dxExtra, dyExtra);
        if (r >= 2 && (c === 0 || c === 4)) {
          pt = steerArm(c === 0, r, pt);
        }
        dRow.push(pt);
      }
      srcPts.push(sRow);
      dstPts.push(dRow);
    }

    const renderW = ctx.canvas.width;
    const renderH = ctx.canvas.height;
    ctx.save();
    // Draw warp mesh into offscreen garment buffer for crisp silhouette contact shadow + lighting match
    const meshCanvas = opts.tempCanvas || document.createElement('canvas');
    if (meshCanvas.width !== renderW || meshCanvas.height !== renderH) {
      meshCanvas.width = renderW;
      meshCanvas.height = renderH;
    }
    const mctx = meshCanvas.getContext('2d');
    mctx.setTransform(1, 0, 0, 1, 0, 0);
    mctx.clearRect(0, 0, renderW, renderH);
    const dpr = ctx.getTransform().a || 1;
    mctx.scale(dpr, dpr);

    for (let r = 0; r < vs.length - 1; r++) {
      for (let c = 0; c < us.length - 1; c++) {
        drawTexturedTriangle(
          mctx, sprite,
          srcPts[r][c], srcPts[r][c + 1], srcPts[r + 1][c + 1],
          dstPts[r][c], dstPts[r][c + 1], dstPts[r + 1][c + 1]
        );
        drawTexturedTriangle(
          mctx, sprite,
          srcPts[r][c], srcPts[r + 1][c + 1], srcPts[r + 1][c],
          dstPts[r][c], dstPts[r + 1][c + 1], dstPts[r + 1][c]
        );
      }
    }

    // Subtle neck-to-collar contact shadow over worn person before garment composite
    if (geom.isRealPerson && garment.throatErase && garment.throatErase.rx > 0) {
      const nPt = dstPts[0][2];
      const neckRx = geom.rawShW * 0.21;
      const neckRy = geom.rawShW * 0.10;
      const nGrad = ctx.createRadialGradient(nPt.x, nPt.y + neckRy * 0.45, neckRx * 0.15, nPt.x, nPt.y + neckRy * 0.45, neckRx);
      nGrad.addColorStop(0, 'rgba(18, 12, 24, 0.28)');
      nGrad.addColorStop(1, 'rgba(18, 12, 24, 0)');
      ctx.fillStyle = nGrad;
      ctx.beginPath();
      ctx.ellipse(nPt.x, nPt.y + neckRy * 0.45, neckRx, neckRy, geom.tilt, 0, Math.PI * 2);
      ctx.fill();
    }

    // Composite complete garment over scene with realistic lighting blend + body contact shadow
    ctx.save();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (opts.lightingGain && Math.abs(opts.lightingGain - 1) > 0.02) {
      ctx.filter = `brightness(${opts.lightingGain.toFixed(2)}) contrast(1.03)`;
    }
    ctx.shadowColor = 'rgba(18, 12, 28, 0.34)';
    ctx.shadowBlur = 14 * dpr;
    ctx.shadowOffsetY = 4 * dpr;
    ctx.drawImage(meshCanvas, 0, 0);
    ctx.restore();
    ctx.restore();

    // Optional calibrated pose landmarks (CloudTailor Gold & Plum accents)
    if (opts.showSkeleton && geom.rawLandmarks) {
      ctx.save();
      ctx.strokeStyle = 'rgba(203, 191, 129, 0.85)';
      ctx.lineWidth = 2;
      const pts = [geom.shL, geom.shR, geom.elL, geom.elR, geom.wrL, geom.wrR].filter(Boolean);
      if (geom.shL && geom.shR) {
        ctx.beginPath();
        ctx.moveTo(geom.shL.x, geom.shL.y);
        ctx.lineTo(geom.shR.x, geom.shR.y);
        ctx.stroke();
      }
      [[geom.shL, geom.elL, geom.wrL], [geom.shR, geom.elR, geom.wrR]].forEach(([s, e, w]) => {
        if (s && e) {
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(e.x, e.y);
          if (w) ctx.lineTo(w.x, w.y);
          ctx.stroke();
        }
      });
      pts.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = '#EF4444';
        ctx.fill();
        ctx.strokeStyle = '#991B1B';
        ctx.lineWidth = 1.5;
        ctx.stroke();
      });
      ctx.restore();
    }

    return true;
  }

  /**
   * Renders full composited person (with soft MediaPipe SelfieSegmenter foreground cutout or original photo)
   * + fitted garment onto a destination canvas of dimensions (W, H) using object-fit: cover / contain framing.
   */
  function compositePersonAndGarment(outCanvas, personImg, segMask, poseLandmarks, garment, colorTuple, cal) {
    const W = outCanvas.width;
    const H = outCanvas.height;
    const ctx = outCanvas.getContext('2d');
    ctx.clearRect(0, 0, W, H);

    if (!personImg || !personImg.naturalWidth) return;
    const srcW = personImg.naturalWidth;
    const srcH = personImg.naturalHeight;

    // Fit nicely inside tall portrait container (cover horizontally, anchor upper body comfortably)
    const coverScale = Math.max(W / srcW, H / srcH);
    const renW = srcW * coverScale;
    const renH = srcH * coverScale;
    const offX = (W - renW) * 0.5;
    const offY = (H - renH) * 0.25; // keep head slightly higher so bottom fade looks clean

    const personBuf = document.createElement('canvas');
    personBuf.width = W;
    personBuf.height = H;
    const pctx = personBuf.getContext('2d');
    pctx.drawImage(personImg, offX, offY, renW, renH);

    // Apply SelfieSegmenter foreground mask if provided (cut out user cleanly over blurred room)
    if (segMask && cal?.cutoutBg !== false) {
      const mw = segMask.width;
      const mh = segMask.height;
      const maskCanvas = document.createElement('canvas');
      maskCanvas.width = mw;
      maskCanvas.height = mh;
      const mctx = maskCanvas.getContext('2d');
      const mData = mctx.createImageData(mw, mh);
      const md = mData.data;
      const floatBuf = segMask.data;
      for (let i = 0; i < floatBuf.length; i++) {
        // Soft smoothstep ramp around foreground threshold 0.45
        const v = floatBuf[i];
        const a = Math.max(0, Math.min(1, (v - 0.30) / 0.38));
        const off = i * 4;
        md[off] = 255;
        md[off + 1] = 255;
        md[off + 2] = 255;
        md[off + 3] = Math.round(a * 255);
      }
      mctx.putImageData(mData, 0, 0);

      pctx.save();
      pctx.globalCompositeOperation = 'destination-in';
      pctx.filter = 'blur(1.5px)';
      pctx.drawImage(maskCanvas, offX, offY, renW, renH);
      pctx.restore();
    }

    ctx.drawImage(personBuf, 0, 0);

    // Map Pose Landmarks identically to offX, offY, renW, renH
    if (poseLandmarks) {
      const mapCustom = (lm) =>
        lm
          ? { x: lm.x * renW + offX, y: lm.y * renH + offY, vis: lm.visibility ?? 1 }
          : null;
      const leftIs11 = poseLandmarks[11].x <= poseLandmarks[12].x;
      const shL = mapCustom(leftIs11 ? poseLandmarks[11] : poseLandmarks[12]);
      const shR = mapCustom(leftIs11 ? poseLandmarks[12] : poseLandmarks[11]);
      const elL = mapCustom(leftIs11 ? poseLandmarks[13] : poseLandmarks[14]);
      const elR = mapCustom(leftIs11 ? poseLandmarks[14] : poseLandmarks[13]);
      const wrL = mapCustom(leftIs11 ? poseLandmarks[15] : poseLandmarks[16]);
      const wrR = mapCustom(leftIs11 ? poseLandmarks[16] : poseLandmarks[15]);
      const p23 = mapCustom(poseLandmarks[23]);
      const p24 = mapCustom(poseLandmarks[24]);
      const p9 = mapCustom(poseLandmarks[9]);
      const p10 = mapCustom(poseLandmarks[10]);

      const sc = cal?.scale ?? 1.0;
      const oy = cal?.offsetY ?? 0;
      const sf = cal?.shoulderFactor ?? 1.0;
      const rawShW = Math.hypot(shR.x - shL.x, shR.y - shL.y);
      const cx = (shL.x + shR.x) * 0.5;
      const cy = (shL.y + shR.y) * 0.5 + oy;
      const tilt = Math.atan2(shR.y - shL.y, shR.x - shL.x);

      let neckRise = rawShW * 0.23 * sc;
      if (p9 && p10 && p9.vis > 0.4 && p10.vis > 0.4) {
        const mouthMidY = (p9.y + p10.y) * 0.5;
        const measuredRise = ((shL.y + shR.y) * 0.5 - mouthMidY) * 0.54 * sc;
        if (measuredRise > rawShW * 0.14 && measuredRise < rawShW * 0.45) {
          neckRise = lerp(rawShW * 0.23 * sc, measuredRise, 0.65);
        }
      }
      const hipsOk = p23 && p24 && p23.vis > 0.35 && p24.vis > 0.35;
      const hipW = hipsOk ? Math.hypot(p24.x - p23.x, p24.y - p23.y) * 1.15 * sc : rawShW * 0.96 * sc;
      const rawTorsoH = hipsOk
        ? Math.max(rawShW * 1.18, ((p23.y + p24.y) * 0.5 - (shL.y + shR.y) * 0.5) * sc)
        : rawShW * 1.46 * sc;

      const geom = {
        isRealPerson: true,
        rawLandmarks: true,
        cx,
        cy,
        rawShW,
        outerShW: rawShW * 1.32 * sf * sc,
        hipW,
        torsoH: rawTorsoH,
        neckRise,
        tilt,
        shL,
        shR,
        elL: elL && elL.vis > 0.32 ? elL : null,
        elR: elR && elR.vis > 0.32 ? elR : null,
        wrL: wrL && wrL.vis > 0.25 ? wrL : null,
        wrR: wrR && wrR.vis > 0.25 ? wrR : null,
      };
      renderAnatomicalGarment(ctx, geom, garment, colorTuple, {});
    } else {
      // Fallback centered chest fit if face/pose wasn't fully visible
      const geom = {
        isRealPerson: true,
        rawLandmarks: false,
        cx: W * 0.5,
        cy: H * 0.35 + (cal?.offsetY ?? 0),
        rawShW: W * 0.36,
        outerShW: W * 0.48 * (cal?.scale ?? 1.0) * (cal?.shoulderFactor ?? 1.0),
        hipW: W * 0.38,
        torsoH: H * 0.42 * (cal?.scale ?? 1.0),
        neckRise: W * 0.11,
        tilt: 0,
        shL: { x: W * 0.31, y: H * 0.35 },
        shR: { x: W * 0.69, y: H * 0.35 },
      };
      renderAnatomicalGarment(ctx, geom, garment, colorTuple, {});
    }

    // Subtle bottom fade when background removed so user floats cleanly inside the spatial room
    if (segMask && cal?.cutoutBg !== false) {
      ctx.save();
      ctx.globalCompositeOperation = 'destination-out';
      const fade = ctx.createLinearGradient(0, H * 0.88, 0, H);
      fade.addColorStop(0, 'rgba(0,0,0,0)');
      fade.addColorStop(1, 'rgba(0,0,0,0.92)');
      ctx.fillStyle = fade;
      ctx.fillRect(0, H * 0.88, W, H * 0.12);
      ctx.restore();
    }
  }

  global.TailorTryOnCore = {
    GARMENT_WARDROBE,
    loadGarmentImage,
    preloadPriority,
    preloadAllGarments,
    getPreparedSprite,
    buildPoseGeometry,
    renderAnatomicalGarment,
    compositePersonAndGarment,
  };
})(typeof window !== 'undefined' ? window : globalThis);

