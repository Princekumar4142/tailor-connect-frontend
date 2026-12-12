import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';
import TailorCard from '../components/TailorCard';
import {
  CameraIcon,
  RulerIcon,
  ScissorsIcon,
  UserIcon,
  MapPinIcon,
  CheckIcon,
} from '../components/Icons';

function GarmentVectorArt({ name }) {
  const B = { fill: 'rgba(156, 129, 184, 0.28)', stroke: '#3A1E58', strokeWidth: 2 };
  const L = { fill: 'none', stroke: 'rgba(58, 30, 88, 0.48)', strokeWidth: 1.3 };
  const A = { fill: 'none', stroke: '#CBBF81', strokeWidth: 3 };
  const AF = { fill: '#CBBF81', stroke: '#3A1E58', strokeWidth: 1.2 };

  const renderShape = () => {
    switch (name) {
      case 'Blouse':
        return (
          <>
            <path {...B} d="M38 50 L50 44 Q60 58 70 44 L82 50 L98 66 L90 76 L82 70 L82 104 Q60 110 38 104 L38 70 L30 76 L22 66 Z" />
            <path {...A} d="M50 44 Q60 58 70 44" />
            <path {...A} d="M39 99 Q60 105 81 99" />
            <path {...L} d="M50 66 L52 92 M70 66 L68 92" />
          </>
        );
      case 'Kurti':
        return (
          <>
            <path {...B} d="M44 24 L54 20 Q60 30 66 20 L76 24 L94 64 L86 68 L78 48 L80 78 L86 140 L34 140 L40 78 L42 48 L34 68 L26 64 Z" />
            <path {...A} d="M54 20 Q60 30 66 20" />
            <path {...L} d="M60 28 L60 52" />
            <path {...A} d="M36 133 L84 133" />
          </>
        );
      case 'Salwar Kameez':
        return (
          <>
            <path {...B} d="M44 102 L42 146 L56 146 L60 114 L64 146 L78 146 L76 102 Z" />
            <path {...A} d="M43 141 L55.5 141 M64.5 141 L77 141" />
            <path {...B} d="M46 18 L55 14 Q60 24 65 14 L74 18 L90 52 L83 56 L76 40 L78 64 L82 104 L38 104 L42 64 L44 40 L37 56 L30 52 Z" />
            <path {...A} d="M55 14 Q60 24 65 14" />
            <path stroke="#CBBF81" strokeWidth="4.5" fill="none" strokeLinecap="round" d="M48 18 Q28 62 40 100" />
          </>
        );
      case 'Lehenga':
        return (
          <>
            <path {...B} d="M48 60 L72 60 L100 144 Q60 154 20 144 Z" />
            <path {...L} d="M60 62 L60 150 M54 62 L40 148 M66 62 L80 148 M50 62 L28 145 M70 62 L92 145" />
            <path {...A} d="M22 138 Q60 147 98 138" />
            <path {...AF} d="M47 56 L73 56 L73 62 L47 62 Z" />
            <path {...B} d="M46 24 L54 20 Q60 30 66 20 L74 24 L86 36 L80 42 L74 38 L74 52 L46 52 L46 38 L40 42 L34 36 Z" />
          </>
        );
      case 'Dress':
        return (
          <>
            <path {...B} d="M48 22 L54 20 Q60 30 66 20 L72 22 L76 40 L72 64 L96 136 Q60 145 24 136 L48 64 L44 40 Z" />
            <path {...A} d="M48 64 L72 64" />
            <path {...L} d="M56 66 L46 138 M64 66 L74 138" />
          </>
        );
      case 'Topwear':
        return (
          <>
            <path {...B} d="M44 40 L54 36 Q60 46 66 36 L76 40 L92 54 L86 62 L78 56 L78 86 L90 108 Q60 114 30 108 L42 86 L42 56 L34 62 L28 54 Z" />
            <path {...A} d="M42 86 L78 86 M54 36 Q60 46 66 36" />
          </>
        );
      case 'Shirt':
        return (
          <>
            <path {...B} d="M42 30 L52 26 L60 36 L68 26 L78 30 L96 90 L88 93 L78 56 L78 122 L42 122 L42 56 L32 93 L24 90 Z" />
            <path {...B} d="M52 26 L56 42 L60 36 L64 42 L68 26" />
            <path {...L} d="M60 38 L60 122" />
            {[52, 68, 84, 100].map((y) => <circle key={y} cx="60" cy={y} r="2" {...AF} />)}
          </>
        );
      case 'Jumpsuit':
        return (
          <>
            <path {...B} d="M48 20 L54 18 Q60 30 66 18 L72 20 L76 40 L74 66 L82 144 L64 144 L60 94 L56 144 L38 144 L46 66 L44 40 Z" />
            <path {...AF} d="M46 63 L74 63 L74 69 L46 69 Z" />
            <path {...L} d="M60 30 L60 63" />
          </>
        );
      case 'Jacket':
        return (
          <>
            <path {...B} d="M40 28 L52 24 L60 54 L68 24 L80 28 L96 96 L88 99 L80 66 L82 124 L62 124 L60 62 L58 124 L38 124 L40 66 L32 99 L24 96 Z" />
            <path {...A} d="M52 24 L49 42 L60 62 M68 24 L71 42 L60 62" />
            {[80, 94].map((y) => <circle key={y} cx="62" cy={y} r="2" {...AF} />)}
          </>
        );
      case 'Skirt':
        return (
          <>
            <path {...AF} d="M44 30 L76 30 L76 39 L44 39 Z" />
            <path {...B} d="M44 39 L76 39 L96 136 Q60 144 24 136 Z" />
            <path {...L} d="M52 40 L40 138 M60 40 L60 141 M68 40 L80 138" />
          </>
        );
      case 'Trouser':
      case 'Pant':
        return (
          <>
            <path {...B} d="M42 24 L78 24 L84 144 L64 144 L60 62 L56 144 L36 144 Z" />
            <path {...AF} d="M42 24 L78 24 L78.5 32 L41.5 32 Z" />
            <path {...L} d="M49 34 L46 142 M71 34 L74 142" />
          </>
        );
      case 'Sherwani':
        return (
          <>
            <path {...B} d="M44 24 L54 20 L66 20 L76 24 L94 78 L86 82 L78 58 L80 142 L40 142 L42 58 L34 82 L26 78 Z" />
            <path {...AF} d="M53 14 L67 14 L67 21 L53 21 Z" />
            <path {...L} d="M60 22 L60 142" />
            {[32, 46, 60, 74, 88, 102, 116].map((y) => <circle key={y} cx="60" cy={y} r="2" {...AF} />)}
            <path {...A} d="M42 136 L78 136" />
          </>
        );
      case 'Suit / Blazer':
        return (
          <>
            <path {...B} d="M40 28 L52 24 L60 54 L68 24 L80 28 L96 96 L88 99 L80 66 L82 124 L62 124 L60 62 L58 124 L38 124 L40 66 L32 99 L24 96 Z" />
            <path {...L} d="M52 24 L49 42 L60 62 M68 24 L71 42 L60 62" />
            <path {...AF} d="M58 32 L62 32 L63.5 56 L60 62 L56.5 56 Z" />
          </>
        );
      case 'Bandi / Nehru Jacket':
        return (
          <>
            <path {...L} d="M38 36 L24 92 L32 95 L40 64 M82 36 L96 92 L88 95 L80 64" />
            <path {...B} d="M44 24 L54 20 L66 20 L76 24 L82 36 L80 116 Q60 122 40 116 L38 36 Z" />
            <path {...AF} d="M53 14 L67 14 L67 21 L53 21 Z" />
            {[36, 52, 68, 84, 100].map((y) => <circle key={y} cx="60" cy={y} r="2" {...AF} />)}
            <path {...A} d="M44 60 L52 60" />
          </>
        );
      case 'Designer Suit':
        return (
          <>
            <path {...B} d="M40 28 L52 24 L60 54 L68 24 L80 28 L96 96 L88 99 L80 66 L82 124 L62 124 L60 62 L58 124 L38 124 L40 66 L32 99 L24 96 Z" />
            <path {...A} d="M52 24 L49 42 L60 62 M68 24 L71 42 L60 62 M38 118 L82 118" />
            <path {...AF} d="M70 74 L77 72 L78 78 L71 79 Z" />
          </>
        );
      case 'Dhoti':
        return (
          <>
            <path {...B} d="M40 30 L80 30 L82 60 Q92 120 80 146 L64 146 Q62 104 60 82 Q58 104 56 146 L40 146 Q28 120 38 60 Z" />
            <path {...AF} d="M40 30 L80 30 L80.4 37 L39.6 37 Z" />
            <path {...A} d="M62 38 Q70 90 72 144" />
          </>
        );
      case 'Waist Coat':
        return (
          <>
            <path {...B} d="M46 22 L54 20 L60 56 L66 20 L74 22 L80 34 L82 114 L66 122 L60 112 L54 122 L38 114 L40 34 Z" />
            <path {...A} d="M54 20 L60 56 L66 20" />
            {[66, 80, 94].map((y) => <circle key={y} cx="60" cy={y} r="2" {...AF} />)}
          </>
        );
      default:
        return null;
    }
  };

  return (
    <svg viewBox="0 0 120 160" style={{ height: '80%', width: 'auto', maxWidth: '100%' }} aria-hidden="true" strokeLinejoin="round" strokeLinecap="round">
      {renderShape()}
    </svg>
  );
}

const GARMENTS = [
  {
    name: 'Blouse',
    group: 'women',
    slug: 'bridal-zardozi-saree-blouse',
    tryOnId: 'blouse',
    price: 750,
    cutout: '/garments/bridal-blouse.png',
    desc: 'Discover timeless elegance in our custom blouse collection, offering classic, contemporary and statement pieces for every occasion.',
    close: 'TailorConnect stitches the perfect zero-gap blouse for every saree, so you feel comfortable and confident.',
    subs: [
      ['Traditional Blouses', 'Adorned with embroidery and borders, ideal for weddings and festivals.'],
      ['Contemporary Blouses', 'Sleek princess cuts and modern back styling for parties and evening receptions.'],
      ['Statement Blouses', 'Cape sleeves, halter necks, and bespoke latkans tailored cleanly to your shoulders.'],
    ],
    styles: ['Princess Cut', 'Katori', 'Sleeveless', 'Embroidery', 'Designer', 'Boat Neck', 'High Neck', 'Keyhole Back', 'Cape Sleeve', 'Backless', 'Halter Neck'],
    top: 'Princess Cut with Designer Silhouette',
    fabric: 'Silk, brocade, cotton, organza, chiffon',
  },
  {
    name: 'Kurti',
    group: 'women',
    slug: 'womens-salwar-kameez-set',
    tryOnId: 'kurta',
    price: 650,
    cutout: '/garments/silk-kurta.png',
    desc: 'Redefine your everyday and festive wardrobe with custom-cut kurtis tailored to your posture and sleeve preference.',
    close: 'Comfortable everyday cotton kurtis and festive silk silhouettes cut specifically to your measurements.',
    subs: [
      ['Everyday Casual Kurtis', 'Breathable cotton & linen cuts ideal for daily comfort.'],
      ['Office Wear Kurtis', 'Clean mandarin or boat collars tailored for crisp all-day posture.'],
      ['Festive Embroidered Kurtis', 'Paneled Anarkalis & long A-line kurtis finished with fine piping.'],
    ],
    styles: ['Straight', 'Front Opening Straight', 'Designer', 'Anarkali', 'A-line', 'Flared Hem', 'Straight-Cut Slit', 'Layered', 'Kaftan Style', 'Peplum Style'],
    top: 'Straight Cut Kurti with Trouser',
    fabric: 'Cotton, Bhagalpuri silk, chanderi, georgette',
  },
  {
    name: 'Salwar Kameez',
    group: 'women',
    slug: 'womens-salwar-kameez-set',
    tryOnId: 'kurta',
    price: 850,
    desc: 'Embrace timeless elegance with tailored salwar kameez, palazzo and cigarette-pant sets stitched for effortless movement.',
    close: 'Designed to combine classic grace with modern tapering and breathable cotton lining.',
    subs: [
      ['Classic Salwar Suits', 'Traditional pleated salwars & churidars for ceremonies.'],
      ['Indo-Western Sets', 'Matched cigarette pants and straight-cut kurtas.'],
      ['Festive Gharara & Sharara', 'Wide flared sets tailored for sangeet and festive gatherings.'],
    ],
    styles: ['Straight Cut', 'Anarkali', 'A-line', 'Palazzo Style', 'Cigarette Pant', 'Patiala', 'Sharara Style', 'Churidar'],
    top: 'Straight Cut Salwar Kameez with Palazzo',
    fabric: 'Cotton, raw silk, organza, chanderi',
  },
  {
    name: 'Lehenga',
    group: 'women',
    slug: 'bridal-flared-lehenga-choli',
    tryOnId: 'blouse',
    price: 2600,
    desc: 'Experience grand flare and waist comfort with 16-to-24 kali panelled lehengas and contoured bridal cholis.',
    close: 'Layered can-can calibration and concealed waistband finishes crafted to make celebrations effortless.',
    subs: [
      ['Bridal Embroidered Lehengas', 'Structured flare engineered without waist bulk.'],
      ['Contemporary Fusion Sets', 'Lehenga skirts paired with cape or jacket cholis.'],
      ['Festive Ready Lehengas', 'Lightweight silk & georgette panelled silhouettes.'],
    ],
    styles: ['A-line', 'Mermaid Cut', 'Flared', 'Lehenga with Jacket', 'Panelled', 'Circular', 'Tiered', 'Velvet'],
    top: 'Panelled Bridal Lehenga with Contoured Choli',
    fabric: 'Banarasi silk, raw silk, velvet, georgette',
  },
  {
    name: 'Dress',
    group: 'women',
    slug: 'layered-anarkali-suit-gown',
    tryOnId: 'blouse',
    price: 1450,
    desc: 'Custom A-line day dresses, Indo-Western gowns and wrap silhouettes fitted cleanly at the shoulder and waist.',
    close: 'Tailored length and sleeve proportion without altering ready-made racks.',
    subs: [
      ['Chic Cocktail Dresses', 'Clean darts and structured waistlines for evening events.'],
      ['Flowing Evening Gowns', 'Floor-length flared cuts with hidden side zips.'],
      ['Casual Day Dresses', 'Linen & cotton shirtdresses with usable side pockets.'],
    ],
    styles: ['A-line', 'Wrap', 'Shift', 'Maxi', 'Fit and Flare', 'Shirtdress', 'Midi', 'Tiered', 'Sheath'],
    top: 'A-line Tailored Dress',
    fabric: 'Linen, silk blend, crepe, Egyptian cotton',
  },
  {
    name: 'Topwear',
    group: 'women',
    slug: 'womens-salwar-kameez-set',
    tryOnId: 'shirt',
    price: 550,
    desc: 'Wrap tops, peplum cuts and crisp tunics crafted to match trousers, sarees, or high-waisted skirts.',
    styles: ['Peplum Top', 'Wrap Blouse', 'Embroidered Tunic', 'Bell Sleeve', 'Button-Up Shirt', 'Cowl Neck'],
    top: 'Peplum Tailored Top',
    fabric: 'Poplin cotton, silk satin, linen',
  },
  {
    name: 'Shirt',
    group: 'women',
    slug: 'formal-tailored-dress-shirt',
    tryOnId: 'shirt',
    price: 480,
    cutout: '/garments/oxford-shirt.png',
    desc: 'Zero-gap button plackets and tailored dart placement for crisp office and everyday women’s shirts.',
    styles: ['Oxford Button-Down', 'Crisp Poplin Office', 'Relaxed Linen', 'Mandarin Collar'],
    top: 'Tailored Spread-Collar Cotton Shirt',
    fabric: 'Giza cotton, Oxford weave, pure linen',
  },
  {
    name: 'Jumpsuit',
    group: 'women',
    slug: 'layered-anarkali-suit-gown',
    tryOnId: 'blouse',
    price: 1350,
    desc: 'Custom-proportioned jumpsuits calibrated cleanly to both torso height and trouser inseam.',
    styles: ['Wide-Leg', 'Belted', 'Halter Neck', 'Culotte', 'V-Neck'],
    top: 'Wide-Leg Belted Jumpsuit',
    fabric: 'Tencel crepe, Irish linen, matte suiting',
  },
  {
    name: 'Jacket',
    group: 'women',
    slug: 'single-breasted-sports-blazer',
    tryOnId: 'suit',
    price: 1650,
    cutout: '/garments/bomber-jacket.png',
    desc: 'Structured blazers, cropped jackets and ethnic outer layers tailored for clean armhole movement.',
    styles: ['Classic Blazer', 'Cropped Jacket', 'Ethnic Cape Jacket', 'Linen Overcoat'],
    top: 'Single-Breasted Structured Blazer',
    fabric: 'Merino wool blend, linen, velvet',
  },
  {
    name: 'Skirt',
    group: 'women',
    slug: 'bridal-flared-lehenga-choli',
    tryOnId: 'blouse',
    price: 700,
    desc: 'Pleated maxis, flared A-line skirts and structured pencil skirts cut cleanly to your waist and hip.',
    styles: ['A-Line', 'Pleated', 'Midi', 'Maxi', 'Wrap', 'Pencil'],
    top: 'Pleated High-Waist A-Line Skirt',
    fabric: 'Raw silk, cotton twill, crepe',
  },
  {
    name: 'Trouser',
    group: 'women',
    slug: 'tailored-formal-trousers',
    tryOnId: 'suit',
    price: 550,
    desc: 'Wide-leg trousers, cigarette pants and relaxed palazzos engineered so waistbands stay flush without gaping.',
    styles: ['Straight Leg', 'Wide-Leg', 'Cigarette', 'Palazzo', 'High-Waisted', 'Pleated'],
    top: 'High-Waisted Straight Trouser',
    fabric: 'Breathable stretch cotton, wool blend, linen',
  },
  // MEN'S GARMENTS
  {
    name: 'Sherwani',
    group: 'men',
    slug: 'royal-wedding-sherwani',
    tryOnId: 'bandhgala',
    price: 3200,
    cutout: '/garments/sherwani.png',
    desc: 'Regal wedding sherwanis & embroidered Indo-Western sets cut with structured high collar interlining and matching churidar.',
    close: 'Includes complimentary trial session before final buttoning and hem closure.',
    styles: ['Mandarin Collar', 'Jodhpuri Sherwani', 'Asymmetric Angrakha', 'Brocade Wedding', 'Velvet Reception'],
    top: 'Royal Silk Wedding Sherwani & Churidar',
    fabric: 'Raw Tussar silk, banarasi brocade, velvet blend',
  },
  {
    name: 'Suit / Blazer',
    group: 'men',
    slug: 'two-three-piece-bespoke-suit',
    tryOnId: 'suit',
    price: 2450,
    cutout: '/garments/navy-suit.png',
    desc: 'Half-canvas & full-canvas bespoke two-piece suits and structured blazers tailored with crisp lapel roll and functional sleeve cuffs.',
    styles: ['2-Piece Formal', '3-Piece with Waistcoat', 'Double-Breasted', 'Unstructured Linen Blazer', 'Peak Lapel'],
    top: 'Midnight Navy Two-Piece Worsted Suit',
    fabric: 'Italian 120s wool, Raymond suiting, Irish linen',
  },
  {
    name: 'Bandi / Nehru Jacket',
    group: 'men',
    slug: 'nehru-jacket-modi-waistcoat',
    tryOnId: 'bandhgala',
    price: 850,
    cutout: '/garments/nehru-waistcoat.png',
    desc: 'Crisp stand-collar sleeveless Bandi / Nehru jackets designed to layer seamlessly over silk kurtas or dress shirts.',
    styles: ['Classic 5-Button', 'Textured Tussar Silk', 'Jacquard Festive', 'Linen Summer Bandi'],
    top: 'Mandarin Collar Tussar Silk Bandi',
    fabric: 'Bhagalpuri tussar silk, linen, textured jute silk',
  },
  {
    name: 'Designer Suit',
    group: 'men',
    slug: 'jodhpuri-bandhgala-suit',
    tryOnId: 'tuxedo',
    price: 1950,
    cutout: '/garments/black-tuxedo.png',
    desc: 'Jodhpuri bandhgalas, reception tuxedos and satin-lapel statement suits crafted for weddings and black-tie galas.',
    styles: ['Jodhpuri Bandhgala', 'Satin Shawl Tuxedo', 'Velvet Dinner Jacket', 'Concealed Placket Suit'],
    top: 'Jodhpuri Bandhgala Formal Suit',
    fabric: 'Superfine worsted wool, silk blend, velvet',
  },
  {
    name: 'Dhoti',
    group: 'men',
    slug: 'handloom-silk-kurta-pajama',
    tryOnId: 'kurta',
    price: 750,
    desc: 'Pre-pleated and ready-to-wear silk dhoti sets & kurta combinations tailored comfortably for ceremonies and pujas.',
    styles: ['Ready-Pleated Silk Dhoti', 'Bengali Contrast Border', 'South Silk Veshti Fit'],
    top: 'Pre-Stitched Ceremonial Silk Dhoti',
    fabric: 'Pure Mulberry silk, cotton-silk handloom',
  },
  {
    name: 'Shirt',
    group: 'men',
    slug: 'formal-tailored-dress-shirt',
    tryOnId: 'shirt',
    price: 480,
    cutout: '/garments/oxford-shirt.png',
    desc: 'Single-needle 20-SPI bespoke dress shirts with custom collar fusion, watch-calibrated cuffs, and darted slim or classic fit.',
    styles: ['Spread Collar', 'Button-Down Oxford', 'French Cuff Tuxedo', 'Mandarin Collar Linen'],
    top: 'Egyptian Giza Cotton Dress Shirt',
    fabric: 'Giza 100s cotton, Oxford weave, crisp linen',
  },
  {
    name: 'Pant',
    group: 'men',
    slug: 'tailored-formal-trousers',
    tryOnId: 'suit',
    price: 550,
    desc: 'Gurkhawaist, single-pleat, and clean flat-front formal trousers cut to prevent pocket flaring and match your exact break.',
    styles: ['Flat Front Slim', 'Single-Pleat Classic', 'Side-Tab Adjusters', 'Turn-Up Cuffs'],
    top: 'Side-Adjuster Worsted Wool Trousers',
    fabric: 'Merino worsted wool, cotton chino twill, linen',
  },
  {
    name: 'Waist Coat',
    group: 'men',
    slug: 'nehru-jacket-modi-waistcoat',
    tryOnId: 'waistcoat',
    price: 780,
    cutout: '/garments/nehru-waistcoat.png',
    desc: 'Fitted V-neck 3-piece waistcoats & double-breasted vests cut to close cleanly at the waist under suits or shirts.',
    styles: ['Single-Breasted 5-Button', 'Shawl Lapel Evening Vest', 'Back-Cinched Waistcoat'],
    top: 'Tailored Silk-Back Suit Waistcoat',
    fabric: 'Worsted wool suiting, raw silk, tweed',
  },
];

const OCCASION_MAP = {
  Wedding: ['Lehenga', 'Blouse', 'Salwar Kameez', 'Sherwani', 'Bandi / Nehru Jacket', 'Designer Suit', 'Dhoti', 'Waist Coat'],
  Festive: ['Lehenga', 'Salwar Kameez', 'Kurti', 'Blouse', 'Sherwani', 'Bandi / Nehru Jacket', 'Dhoti'],
  Office: ['Kurti', 'Shirt', 'Trouser', 'Jacket', 'Skirt', 'Topwear', 'Suit / Blazer', 'Pant', 'Waist Coat'],
  Party: ['Dress', 'Jumpsuit', 'Skirt', 'Topwear', 'Lehenga', 'Designer Suit', 'Suit / Blazer', 'Waist Coat'],
  Everyday: ['Kurti', 'Topwear', 'Shirt', 'Trouser', 'Skirt', 'Dress', 'Pant'],
};

const OCCASIONS = ['All', 'Wedding', 'Festive', 'Office', 'Party', 'Everyday'];

const TESTIMONIALS = [
  {
    name: 'Ramesh Verma',
    occasion: 'Couple wedding outfits',
    img: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=700&auto=format&fit=crop&q=80',
    quote:
      'We checked our outfits in 3D before ordering stitching here, and the experience was effortless. The shoulder fit and cloth fall turned out spot-on without repeated shop visits.',
  },
  {
    name: 'Arpita Verma',
    occasion: 'Bridal blouse & lehenga',
    img: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=700&auto=format&fit=crop&q=80',
    quote:
      'From my embroidered bridal blouse to matching lehenga flare, the master tailor took exact measurements at home and delivered two days ahead of our sangeet.',
  },
  {
    name: 'Shreya Singh',
    occasion: 'Festive couture',
    img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&auto=format&fit=crop&q=80',
    quote:
      'Both of my festive outfits matched the neckline and fit preview I chose on the site. Clean lining, zero neck slipping, and smooth doorstep tracking.',
  },
];

export default function Home() {
  const [group, setGroup] = useState('women');
  const [occ, setOcc] = useState('All');
  const [activeGarmentName, setActiveGarmentName] = useState('Blouse');
  const [tailors, setTailors] = useState([]);
  const [copiedKey, setCopiedKey] = useState('');

  useEffect(() => {
    getTailors()
      .then((res) => setTailors(res.data.tailors || []))
      .catch((err) => console.error(err));
  }, []);

  const visibleGarments = GARMENTS.filter(
    (g) => g.group === group && (occ === 'All' || OCCASION_MAP[occ]?.includes(g.name))
  );

  const selectedGarment =
    visibleGarments.find((g) => g.name === activeGarmentName) || visibleGarments[0] || GARMENTS[0];

  const handleGroupChange = (nextGroup) => {
    setGroup(nextGroup);
    setOcc('All');
    const first = GARMENTS.find((g) => g.group === nextGroup);
    if (first) setActiveGarmentName(first.name);
  };

  const handleOccChange = (nextOcc) => {
    setOcc(nextOcc);
    const matches = GARMENTS.filter(
      (g) => g.group === group && (nextOcc === 'All' || OCCASION_MAP[nextOcc]?.includes(g.name))
    );
    if (matches.length && !matches.some((m) => m.name === activeGarmentName)) {
      setActiveGarmentName(matches[0].name);
    }
  };

  const jumpToGroup = (targetGroup) => {
    handleGroupChange(targetGroup);
    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
  };

  const copyContact = (key, value) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1600);
    });
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="ct-hero">
        <div className="container-page">
          <div className="ct-hero-grid">
            {/* Hero Copy */}
            <div>
              <p className="eyebrow" style={{ marginBottom: 14 }}>#TailoringMadeEasy</p>

              <h1 className="ct-hero-title">Custom tailoring, made easy</h1>

              <p style={{ marginTop: 16, maxWidth: '48ch', fontSize: 15.5, lineHeight: 1.65, color: '#4B566B' }}>
                Blouses, lehengas, kurtis, dresses, sherwanis and suits — previewed on your photo in 3D before stitching, custom-cut by verified master tailors, and delivered to your door.
              </p>

              <div className="ct-hero-actions" style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18 }}>
                <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-lg">
                  <CameraIcon size={18} />
                  <span>Try Outfits in 3D</span>
                </Link>
                <a href="#categories" className="btn btn-text" style={{ fontSize: 14.5 }}>
                  See what we stitch &rsaquo;
                </a>
              </div>

              <dl className="ct-hero-stats num">
                <div className="ct-hero-stat">
                  <dd style={{ fontSize: 22, fontWeight: 700, color: '#3A1E58', margin: 0 }}>16+</dd>
                  <dt style={{ fontSize: 12, color: '#4B566B', marginTop: 2 }}>3D photo outfits</dt>
                </div>
                <div className="ct-hero-stat">
                  <dd style={{ fontSize: 22, fontWeight: 700, color: '#3A1E58', margin: 0 }}>4.8 ★</dd>
                  <dt style={{ fontSize: 12, color: '#4B566B', marginTop: 2 }}>Verified tailors</dt>
                </div>
                <div className="ct-hero-stat">
                  <dd style={{ fontSize: 22, fontWeight: 700, color: '#3A1E58', margin: 0 }}>3&ndash;5 Days</dd>
                  <dt style={{ fontSize: 12, color: '#4B566B', marginTop: 2 }}>Doorstep delivery</dt>
                </div>
              </dl>
            </div>

            {/* Hero Right Visual + Floating Badge */}
            <div className="ct-hero-media-wrap">
              <div className="ct-hero-img-box">
                <img
                  src="/images/hero-couple.jpg"
                  alt="Couple wearing bespoke silk saree blouse and tailored bandhgala suit"
                />
              </div>

              <Link to="/virtual-try-on?mode=camera" className="ct-hero-badge-card">
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: '50%',
                    background: 'rgba(203, 191, 129, 0.24)',
                    color: '#3A1E58',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <CameraIcon size={18} />
                </span>
                <div>
                  <span style={{ display: 'block', fontSize: 12.5, fontWeight: 600, color: '#141726' }}>
                    Free 3D photo try-on
                  </span>
                  <span style={{ display: 'block', fontSize: 11, color: '#4B566B' }}>
                    Preview fit before stitching
                  </span>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ENTRY TILES ("How can we help you today?") */}
      <section style={{ padding: '16px 0 48px' }}>
        <div className="container-page">
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 16 }}>
            How can we help you today?
          </h2>

          <div className="ct-tiles-grid">
            <button type="button" onClick={() => jumpToGroup('women')} className="ct-entry-tile">
              <span className="ct-entry-img">
                <img src="/images/tile-women.jpg" alt="Women's custom tailoring" />
              </span>
              <span style={{ display: 'block', marginTop: 8, textAlign: 'center', fontSize: 15, fontWeight: 600, color: '#141726' }}>
                Women
              </span>
            </button>

            <button type="button" onClick={() => jumpToGroup('men')} className="ct-entry-tile">
              <span className="ct-entry-img">
                <img src="/images/tile-men.jpg" alt="Men's bespoke tailoring" />
              </span>
              <span style={{ display: 'block', marginTop: 8, textAlign: 'center', fontSize: 15, fontWeight: 600, color: '#141726' }}>
                Men
              </span>
            </button>

            <Link to="/virtual-try-on?mode=camera" className="ct-entry-tile">
              <span className="ct-entry-img">
                <img src="/images/atelier_hero.jpg" alt="Try outfits on photo or find master tailors" />
              </span>
              <span style={{ display: 'block', marginTop: 8, textAlign: 'center', fontSize: 15, fontWeight: 600, color: '#141726' }}>
                3D Photo Try-On
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE GARMENTS EXPLORER ("What would you like stitched?") */}
      <section id="categories" style={{ borderTop: '1px solid #F3F5F9', background: '#FFFFFF', padding: '44px 0' }}>
        <div className="container-page">
          <div className="flex-between" style={{ marginBottom: 18, alignItems: 'flex-end' }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700 }}>What would you like stitched?</h2>
              <p style={{ margin: '4px 0 0', color: '#4B566B', fontSize: 14 }}>
                Filter by occasion, then pick a garment to see the styles we make &amp; try it in 3D.
              </p>
            </div>

            <div className="ct-group-toggle" role="group" aria-label="Show garments for">
              <button
                type="button"
                onClick={() => handleGroupChange('women')}
                className={`ct-group-btn ${group === 'women' ? 'active' : ''}`}
              >
                Women
              </button>
              <button
                type="button"
                onClick={() => handleGroupChange('men')}
                className={`ct-group-btn ${group === 'men' ? 'active' : ''}`}
              >
                Men
              </button>
            </div>
          </div>

          {/* Occasion Filter Row */}
          <div className="ct-occ-row" role="group" aria-label="Filter by occasion">
            {OCCASIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => handleOccChange(item)}
                className={`ct-occ-pill ${occ === item ? 'active' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>

          {/* Horizontal Garment Illustration Cards */}
          <div className="ct-cat-row" role="tablist" aria-label="Garments">
            {visibleGarments.map((c) => {
              const isSelected = selectedGarment.name === c.name;
              return (
                <button
                  key={`${c.group}-${c.name}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveGarmentName(c.name)}
                  className="ct-cat-tab"
                >
                  <span className="ct-cat-art-box">
                    <span className="ct-cat-surface">
                      {c.cutout ? (
                        <img src={c.cutout} alt={c.name} loading="lazy" />
                      ) : (
                        <GarmentVectorArt name={c.name} />
                      )}
                    </span>
                  </span>
                  <span className={`ct-cat-bar ${isSelected ? 'active' : ''}`} />
                  <span
                    style={{
                      display: 'block',
                      marginTop: 5,
                      textAlign: 'center',
                      fontSize: 13.5,
                      fontWeight: 600,
                      color: isSelected ? '#3A1E58' : '#141726',
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {c.name}
                  </span>
                  <span style={{ display: 'block', textAlign: 'center', fontSize: 11.5, color: '#AEB4BE' }}>
                    {c.styles?.length ? `${c.styles.length} styles · ₹${c.price}` : `Made to measure · ₹${c.price}`}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Detail Panel */}
          <div className="ct-cat-panel" role="tabpanel" aria-live="polite">
            <div className="ct-cat-panel-grid">
              <div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#3A1E58' }}>
                  {selectedGarment.name}
                </h3>
                <p style={{ marginTop: 6, lineHeight: 1.65, color: '#4B566B' }}>
                  {selectedGarment.desc}
                </p>

                {selectedGarment.subs && (
                  <ul style={{ listStyle: 'none', padding: 0, margin: '16px 0 0' }}>
                    {selectedGarment.subs.map(([subTitle, subText], idx) => (
                      <li
                        key={subTitle}
                        style={{
                          padding: '11px 0',
                          borderTop: idx > 0 ? '1px solid #F3F5F9' : 'none',
                        }}
                      >
                        <p style={{ margin: 0, fontSize: 13.5, fontWeight: 600, color: '#141726' }}>{subTitle}</p>
                        <p style={{ margin: '2px 0 0', fontSize: 13, color: '#4B566B' }}>{subText}</p>
                      </li>
                    ))}
                  </ul>
                )}

                {selectedGarment.close && (
                  <p style={{ marginTop: 12, fontStyle: 'italic', color: '#4B566B', fontSize: 13 }}>
                    {selectedGarment.close}
                  </p>
                )}
              </div>

              <div>
                {selectedGarment.styles?.length > 0 && (
                  <>
                    <p style={{ marginBottom: 8, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#AEB4BE' }}>
                      Styles we stitch
                    </p>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                      {selectedGarment.styles.map((st) => {
                        const highlight = selectedGarment.top?.toLowerCase().startsWith(st.toLowerCase());
                        return (
                          <li
                            key={st}
                            style={{
                              borderRadius: 9999,
                              padding: '4px 12px',
                              fontSize: 12,
                              border: `1px solid ${highlight ? '#CBBF81' : '#DAE1E7'}`,
                              background: highlight ? 'rgba(203, 191, 129, 0.20)' : '#FFFFFF',
                              fontWeight: highlight ? 600 : 400,
                              color: highlight ? '#3A1E58' : '#141726',
                            }}
                          >
                            {st}
                          </li>
                        );
                      })}
                    </ul>
                  </>
                )}

                <dl style={{ marginTop: 16, display: 'grid', gap: 10, fontSize: 12 }}>
                  {selectedGarment.top && (
                    <div>
                      <dt style={{ color: '#AEB4BE' }}>Most opted design</dt>
                      <dd style={{ margin: '2px 0 0', fontWeight: 600, color: '#141726' }}>{selectedGarment.top}</dd>
                    </div>
                  )}
                  {selectedGarment.fabric && (
                    <div>
                      <dt style={{ color: '#AEB4BE' }}>Recommended fabrics</dt>
                      <dd style={{ margin: '2px 0 0', fontWeight: 600, color: '#141726' }}>{selectedGarment.fabric}</dd>
                    </div>
                  )}
                  <div>
                    <dt style={{ color: '#AEB4BE' }}>Starting stitching rate</dt>
                    <dd className="num" style={{ margin: '2px 0 0', fontSize: 15, fontWeight: 700, color: '#3A1E58' }}>
                      ₹{selectedGarment.price.toLocaleString('en-IN')} onwards
                    </dd>
                  </div>
                </dl>

                <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <Link to={`/item/${selectedGarment.slug}`} className="btn btn-primary">
                    Get My {selectedGarment.name} Stitched
                  </Link>
                  <Link
                    to={`/virtual-try-on?mode=camera&garment=${selectedGarment.tryOnId}`}
                    className="btn btn-secondary"
                  >
                    <CameraIcon size={15} />
                    <span>Try on Photo (3D)</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <p style={{ marginTop: 16, fontSize: 12, color: '#4B566B' }}>
            We also stitch for kids, corporate uniforms, and matching festive family sets.{' '}
            <Link to="/item/kids-ethnic-kurta-suit" style={{ color: '#5B2E8A', fontWeight: 600 }}>
              Explore kids wear &rsaquo;
            </Link>
          </p>
        </div>
      </section>

      {/* 4. HOW YOUR ORDER WORKS */}
      <section id="how" style={{ background: '#F3F5F9', padding: '52px 0' }}>
        <div className="container-page">
          <h2 style={{ fontSize: 24, fontWeight: 700, textAlign: 'center', marginBottom: 4 }}>
            How your order works
          </h2>
          <p style={{ margin: '0 auto 36px', maxWidth: '58ch', textAlign: 'center', color: '#4B566B' }}>
            No guesswork and no repeated visits to a crowded local tailor shop.
          </p>

          <ol className="ct-timeline">
            <span className="ct-timeline-line" aria-hidden="true" />

            <li className="ct-step-item">
              <span className="ct-step-circle">
                <ScissorsIcon size={22} />
              </span>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#5B2E8A', margin: 0 }}>
                  Step 1
                </p>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 3 }}>Pick your garment</h3>
                <p style={{ margin: '6px auto 0', maxWidth: '24ch', fontSize: 13, color: '#4B566B', lineHeight: 1.6 }}>
                  Choose what you want stitched, or preview it live on your photo first.
                </p>
              </div>
            </li>

            <li className="ct-step-item">
              <span className="ct-step-circle">
                <CameraIcon size={22} />
              </span>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#5B2E8A', margin: 0 }}>
                  Step 2
                </p>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 3 }}>Try in 3D &amp; customize</h3>
                <p style={{ margin: '6px auto 0', maxWidth: '24ch', fontSize: 13, color: '#4B566B', lineHeight: 1.6 }}>
                  Test collars, fabrics, silhouettes &amp; shades in our AI fit mirror.
                </p>
              </div>
            </li>

            <li className="ct-step-item">
              <span className="ct-step-circle">
                <RulerIcon size={22} />
              </span>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#5B2E8A', margin: 0 }}>
                  Step 3
                </p>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 3 }}>Share measurements</h3>
                <p style={{ margin: '6px auto 0', maxWidth: '24ch', fontSize: 13, color: '#4B566B', lineHeight: 1.6 }}>
                  Book a verified master tailor to visit your doorstep with swatch books.
                </p>
              </div>
            </li>

            <li className="ct-step-item">
              <span className="ct-step-circle">
                <CheckIcon size={22} />
              </span>
              <div>
                <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em', color: '#5B2E8A', margin: 0 }}>
                  Step 4
                </p>
                <h3 style={{ fontSize: 16, fontWeight: 600, marginTop: 3 }}>Track it to your door</h3>
                <p style={{ margin: '6px auto 0', maxWidth: '24ch', fontSize: 13, color: '#4B566B', lineHeight: 1.6 }}>
                  Follow stitching &amp; QC live, backed by a 7-day free alteration guarantee.
                </p>
              </div>
            </li>
          </ol>

          <div className="ct-consult-box">
            <span
              className="hide-mobile"
              style={{
                width: 54,
                height: 54,
                borderRadius: '50%',
                background: 'rgba(203, 191, 129, 0.22)',
                color: '#3A1E58',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <CameraIcon size={24} />
            </span>
            <div>
              <h3 style={{ fontSize: 19, fontWeight: 600 }}>Not sure how an outfit looks? Try your photo in 3D.</h3>
              <p style={{ margin: '4px 0 0', color: '#4B566B', fontSize: 13.5, maxWidth: '60ch' }}>
                Upload any portrait selfie or open your camera to check 16 bespoke silhouettes, or consult a master tailor before placing your stitching order.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
              <Link to="/virtual-try-on?mode=camera" className="btn btn-secondary">
                Open 3D Try-On
              </Link>
              <p className="num" style={{ margin: 0, fontSize: 12, fontWeight: 600, color: '#4B566B' }}>
                +91 6201670460
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TESTIMONIALS + VERIFIED MASTER TAILORS */}
      <section id="reviews" style={{ padding: '52px 0', background: '#FFFFFF' }}>
        <div className="container-page">
          <div className="flex-between" style={{ marginBottom: 24, alignItems: 'flex-end' }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700 }}>Stitched for real occasions</h2>
              <p style={{ margin: '4px 0 0', color: '#4B566B' }}>
                What customers say after wearing their TailorConnect bespoke outfits.
              </p>
            </div>
            <Link to="/tailors" className="btn btn-text">
              View Master Tailors &rsaquo;
            </Link>
          </div>

          <div className="grid-3">
            {TESTIMONIALS.map((t) => (
              <figure
                key={t.name}
                style={{
                  margin: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  borderRadius: 10,
                  border: '1px solid #DAE1E7',
                  background: '#FFFFFF',
                }}
              >
                <div style={{ aspectRatio: '4 / 3', overflow: 'hidden', background: '#F5F5F5' }}>
                  <img
                    src={t.img}
                    alt={t.name}
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                  />
                </div>
                <blockquote style={{ flex: 1, margin: 0, padding: '18px 20px 8px', color: '#141726', fontSize: 13.5, lineHeight: 1.65 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="#9C81B8" aria-hidden="true" style={{ marginBottom: 8 }}>
                    <path d="M4 18v-5.5C4 8.4 6.3 6 10 5.5V8c-2 .5-3 1.9-3 4h3v6zm10 0v-5.5c0-4.1 2.3-6.5 6-7V8c-2 .5-3 1.9-3 4h3v6z" />
                  </svg>
                  {t.quote}
                </blockquote>
                <figcaption style={{ padding: '8px 20px 20px' }}>
                  <span style={{ display: 'block', fontSize: 14, fontWeight: 600, color: '#3A1E58' }}>{t.name}</span>
                  <span style={{ fontSize: 12, color: '#AEB4BE' }}>{t.occasion}</span>
                </figcaption>
              </figure>
            ))}
          </div>

          {tailors.length > 0 && (
            <div style={{ marginTop: 48 }}>
              <div className="flex-between" style={{ marginBottom: 18 }}>
                <h2 style={{ fontSize: 22, fontWeight: 700 }}>Book verified master tailors</h2>
                <Link to="/tailors" className="btn btn-text">
                  Explore all tailors &rsaquo;
                </Link>
              </div>
              <div className="grid-4">
                {tailors.slice(0, 4).map((t, idx) => (
                  <TailorCard key={t._id} tailor={t} featured={idx < 2} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. WHY GET IT TAILORED? */}
      <section style={{ background: '#F3F5F9', padding: '52px 0' }}>
        <div className="container-page">
          <div className="ct-why-grid">
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700 }}>Why get it tailored?</h2>
              <p style={{ marginTop: 10, maxWidth: '40ch', color: '#4B566B', lineHeight: 1.65 }}>
                Ready-made sizes are built for an average body. A TailorConnect garment is tested on you in 3D and stitched specifically for yours.
              </p>
            </div>

            <ul className="ct-why-list">
              <li style={{ display: 'flex', gap: 16 }}>
                <span style={{ width: 44, height: 44, borderRadius: '50%', background: '#FFFFFF', color: '#5B2E8A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <RulerIcon size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600 }}>It actually fits</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5, color: '#4B566B', lineHeight: 1.6 }}>
                    Cut to your measurements, so it sits cleanly at the shoulders, chest and waist.
                  </p>
                </div>
              </li>

              <li style={{ display: 'flex', gap: 16 }}>
                <span style={{ width: 44, height: 44, borderRadius: '50%', background: '#FFFFFF', color: '#5B2E8A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <CameraIcon size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600 }}>It&rsquo;s previewed in 3D</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5, color: '#4B566B', lineHeight: 1.6 }}>
                    Choose necklines, sleeves &amp; fabrics and preview them on your photo live first.
                  </p>
                </div>
              </li>

              <li style={{ display: 'flex', gap: 16 }}>
                <span style={{ width: 44, height: 44, borderRadius: '50%', background: '#FFFFFF', color: '#5B2E8A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <ScissorsIcon size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600 }}>Verified expert hands</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5, color: '#4B566B', lineHeight: 1.6 }}>
                    Authorised local master tailors with quality control and 7-day free alterations.
                  </p>
                </div>
              </li>

              <li style={{ display: 'flex', gap: 16 }}>
                <span style={{ width: 44, height: 44, borderRadius: '50%', background: '#FFFFFF', color: '#5B2E8A', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <UserIcon size={20} />
                </span>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 600 }}>3-role transparent tracking</h3>
                  <p style={{ margin: '4px 0 0', fontSize: 13.5, color: '#4B566B', lineHeight: 1.6 }}>
                    Dedicated Customer, Master Tailor &amp; Admin portals keep every deadline on track.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 7. ORDER ONLINE OR DOORSTEP VISIT */}
      <section id="stores" style={{ padding: '52px 0', background: '#FFFFFF' }}>
        <div className="container-page">
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 4 }}>
            Try online in 3D or book home visit
          </h2>
          <p style={{ marginBottom: 24, maxWidth: '58ch', color: '#4B566B' }}>
            Both connect you to the same verified tailors and mill fabrics. Pick whichever suits you best.
          </p>

          <div className="ct-dual-grid">
            {/* Online 3D Card */}
            <article style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 10, border: '1px solid #DAE1E7', background: '#FFFFFF' }}>
              <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#F3F5F9', overflow: 'hidden' }}>
                <img
                  src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=900&auto=format&fit=crop&q=80"
                  alt="Online 3D outfit fitting and bespoke tailoring"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span style={{ position: 'absolute', top: 12, left: 12, borderRadius: 9999, background: '#FFFFFF', padding: '3px 10px', fontSize: 11, fontWeight: 600, color: '#3A1E58' }}>
                  From anywhere
                </span>
              </div>
              <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: 24 }}>
                <h3 style={{ fontSize: 20, fontWeight: 600 }}>Online &amp; 3D Photo Fitting</h3>
                <p style={{ marginTop: 4, color: '#4B566B' }}>
                  Best when you want to preview 16+ bespoke outfits on yourself right now.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'grid', gap: 8, fontSize: 13.5, color: '#141726' }}>
                  <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CheckIcon size={15} /> Upload photo or open camera 3D mirror</li>
                  <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CheckIcon size={15} /> Customize collar, fabric &amp; body measurements</li>
                  <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CheckIcon size={15} /> Track live stitching progress from home</li>
                </ul>
                <div style={{ marginTop: 'auto', paddingTop: 22 }}>
                  <Link to="/virtual-try-on?mode=camera" className="btn btn-secondary">
                    Open 3D Try-On
                  </Link>
                </div>
              </div>
            </article>

            {/* Doorstep Cities & Mill Fabrics Card */}
            <article style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 10, border: '1px solid #DAE1E7', background: '#FFFFFF' }}>
              <div style={{ position: 'relative', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 3, aspectRatio: '16 / 9', background: '#F3F5F9', overflow: 'hidden' }}>
                <img
                  src="/images/atelier_hero.jpg"
                  alt="Master tailor cutting table and swatches"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <img
                  src="/images/tile-women.jpg"
                  alt="Custom fitted silk couture"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
                />
                <span style={{ position: 'absolute', top: 12, left: 12, borderRadius: 9999, background: '#FFFFFF', padding: '3px 10px', fontSize: 11, fontWeight: 600, color: '#3A1E58' }}>
                  At your doorstep
                </span>
              </div>
              <div style={{ display: 'flex', flex: 1, flexDirection: 'column', padding: 24 }}>
                <h3 style={{ fontSize: 20, fontWeight: 600 }}>Doorstep Tailors &amp; Mill Fabrics</h3>
                <p style={{ marginTop: 4, color: '#4B566B' }}>
                  Best when you want a master tailor to bring physical cloth swatches &amp; tape.
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'grid', gap: 8, fontSize: 13.5, color: '#141726' }}>
                  <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CheckIcon size={15} /> Accurate home body measurements</li>
                  <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CheckIcon size={15} /> Compare Raymond, Bhagalpuri Silk &amp; Linen</li>
                  <li style={{ display: 'flex', gap: 8, alignItems: 'center' }}><CheckIcon size={15} /> Portal support for Customer, Tailor &amp; Admin</li>
                </ul>

                <p style={{ marginTop: 14, marginBottom: 8, fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#AEB4BE' }}>
                  Active cities
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {['Patna', 'Bhagalpur', 'Ranchi', 'Kolkata', 'New Delhi'].map((city) => (
                    <Link
                      key={city}
                      to={`/tailors?city=${encodeURIComponent(city)}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                        borderRadius: 9999,
                        border: '1px solid #DAE1E7',
                        padding: '4px 12px',
                        fontSize: 12,
                        fontWeight: 600,
                        color: '#3A1E58',
                      }}
                    >
                      <MapPinIcon size={13} />
                      <span>{city}</span>
                    </Link>
                  ))}
                </div>

                <div style={{ marginTop: 'auto', paddingTop: 20, display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center' }}>
                  <Link to="/tailors" className="btn btn-secondary">
                    Book a Master Tailor
                  </Link>
                  <Link to="/fabrics" className="btn btn-text">
                    Browse mill fabrics &rsaquo;
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 8. HELP & DIRECT CONCIERGE */}
      <section id="contact" style={{ background: '#F3F5F9', padding: '52px 0' }}>
        <div className="container-page">
          <div className="ct-dual-grid" style={{ gap: 40, alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: 24, fontWeight: 700 }}>Questions before you order?</h2>
              <p style={{ marginTop: 8, maxWidth: '52ch', color: '#4B566B', lineHeight: 1.65 }}>
                Need help picking a garment, fabric quantity, or signing up as a Customer, Tailor, or Admin? Reach our concierge team directly.
              </p>
              <div style={{ marginTop: 18, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                <Link to="/connect" className="btn btn-secondary">
                  Open Support Desk
                </Link>
                <Link to="/login" className="btn btn-outline">
                  Customer · Tailor · Admin Login
                </Link>
              </div>
            </div>

            <div style={{ background: '#FFFFFF', borderRadius: 10, border: '1px solid #DAE1E7', padding: '6px 18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid #F3F5F9' }}>
                <div>
                  <p style={{ margin: 0, fontSize: 11.5, color: '#AEB4BE' }}>Helpline / WhatsApp</p>
                  <p className="num" style={{ margin: 0, fontWeight: 600, color: '#141726' }}>+91 6201670460</p>
                </div>
                <button type="button" onClick={() => copyContact('phone', '+91 6201670460')} className="btn btn-text" style={{ fontSize: 12 }}>
                  {copiedKey === 'phone' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0', borderBottom: '1px solid #F3F5F9' }}>
                <div>
                  <p style={{ margin: 0, fontSize: 11.5, color: '#AEB4BE' }}>Concierge Email</p>
                  <p style={{ margin: 0, fontWeight: 600, color: '#141726' }}>rajpratik440@gmail.com</p>
                </div>
                <button type="button" onClick={() => copyContact('email', 'rajpratik440@gmail.com')} className="btn btn-text" style={{ fontSize: 12 }}>
                  {copiedKey === 'email' ? 'Copied' : 'Copy'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 0' }}>
                <div>
                  <p style={{ margin: 0, fontSize: 11.5, color: '#AEB4BE' }}>3D Fit Assistance</p>
                  <p style={{ margin: 0, fontWeight: 600, color: '#141726' }}>Free photo try-on &amp; measurement check</p>
                </div>
                <Link to="/virtual-try-on?mode=camera" className="btn btn-text" style={{ fontSize: 12 }}>
                  Try Now &rsaquo;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Support / WhatsApp Button matching CloudTailor */}
      <Link
        to="/connect"
        aria-label="Talk to TailorConnect Support"
        className="ct-wa-float"
        title="Concierge & Fit Support"
      >
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
      </Link>
    </div>
  );
}
