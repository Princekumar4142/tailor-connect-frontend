import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getTailors, bookAppointment } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';
import { useLocationGeo } from '../context/LocationContext';
import TailorCard from '../components/TailorCard';
import {
  CameraIcon,
  RulerIcon,
  ScissorsIcon,
  UserIcon,
  MapPinIcon,
  CheckIcon,
  CloseIcon,
} from '../components/Icons';

const GARMENTS = [
  {
    name: 'Blouse',
    group: 'women',
    slug: 'bridal-zardozi-saree-blouse',
    tryOnId: 'blouse',
    price: 750,
    img: '/images/catalog/blouse.jpg',
    desc: 'Discover timeless elegance in our custom blouse collection, offering classic, contemporary and statement pieces for every saree and lehenga.',
    close: 'Zero-gap contoured bust fitting stitched accurately to your posture, lined with breathable pure cotton.',
    subs: [
      ['Traditional Blouses', 'Intricate zardozi borders and scalloped sleeves tailored for weddings and pujas.'],
      ['Contemporary Blouses', 'Princess cuts, elbow sleeves, and modern clean necklines for evening receptions.'],
      ['Statement Blouses', 'Backless tie-up dori, keyhole backs, and custom latkans tailored to fit smoothly.'],
    ],
    styles: ['Princess Cut', 'Katori', 'Sleeveless', 'Embroidery', 'Designer', 'Boat Neck', 'High Neck', 'Keyhole Back', 'Cape Sleeve', 'Backless'],
    top: 'Princess Cut with Designer Silhouette',
    fabric: 'Silk, brocade, cotton, organza, velvet',
  },
  {
    name: 'Kurti',
    group: 'women',
    slug: 'womens-salwar-kameez-set',
    tryOnId: 'kurta',
    price: 650,
    img: '/images/catalog/kurti.jpg',
    desc: 'Redefine your daily and festive wardrobe with custom-cut cotton, linen, and silk kurtis matched to your sleeve & slit preferences.',
    close: 'Comfortable everyday straight cuts and festive Anarkalis cut exclusively to your measurements.',
    subs: [
      ['Everyday Casual Kurtis', 'Breathable cotton & chanderi cuts tailored with convenient hidden side pockets.'],
      ['Office Wear Kurtis', 'Structured mandarin or boat necklines that keep a crisp shape all workday.'],
      ['Festive Embroidered Kurtis', 'Flared festive A-line cuts finished neatly with fine piping and tassels.'],
    ],
    styles: ['Straight', 'Front Opening', 'Designer', 'Anarkali', 'A-line', 'Flared Hem', 'Layered', 'Kaftan Style', 'Peplum Style'],
    top: 'Straight Cut Kurti with Cigarette Trousers',
    fabric: 'Egyptian cotton, Bhagalpuri silk, chanderi, georgette',
  },
  {
    name: 'Salwar Kameez',
    group: 'women',
    slug: 'womens-salwar-kameez-set',
    tryOnId: 'kurta',
    price: 850,
    img: '/images/catalog/salwar.jpg',
    desc: 'Timeless embroidered salwar suits, palazzos, and churidar sets tailored with balanced armhole comfort and dupatta finishing.',
    close: 'Traditional grace combined with crisp tailoring across shoulders, waist, and bottom hem.',
    subs: [
      ['Classic Salwar Suits', 'Traditional pleated salwars & matched dupattas for celebrations.'],
      ['Indo-Western Sets', 'Straight long kurtas paired with tailored cigarette pants.'],
      ['Festive Sharara & Palazzo', 'Full flared festive bottoms stitched without waistband bulk.'],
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
    img: '/images/catalog/lehenga.jpg',
    desc: 'Experience grand flare and weightless waist comfort with 16-to-24 kali panelled lehengas and contoured bridal cholis.',
    close: 'Built with calibrated double can-can stiffness, concealed side pockets, and structured waistbands.',
    subs: [
      ['Bridal Embroidered Lehengas', 'Expert kali grading for effortless swirl without extra waist bulk.'],
      ['Contemporary Cape Lehengas', 'Lehenga skirts paired with belted jacket or cape cholis.'],
      ['Sangeet & Haldi Sets', 'Light silk and georgette panelled silhouettes built for movement.'],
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
    img: '/images/catalog/dress.jpg',
    desc: 'Floor-length evening gowns, A-line cocktail dresses, and tailored linen day dresses fitted precisely at bust, waist, and hem.',
    close: 'Hidden side zippers, breathable crepe linings, and exact posture balance without rack alterations.',
    subs: [
      ['Chic Cocktail Dresses', 'Clean darts and contoured silhouettes for parties & dinners.'],
      ['Evening Cape Gowns', 'Flowing panelled skirts calibrated to your exact heel height.'],
      ['Day & Linen Dresses', 'Easy button-front and wrap dresses with practical deep pockets.'],
    ],
    styles: ['A-line', 'Wrap', 'Shift', 'Maxi', 'Fit and Flare', 'Shirtdress', 'Midi', 'Tiered', 'Sheath'],
    top: 'Flowing Cape-Sleeve Evening Gown',
    fabric: 'Silk chiffon, linen, crepe, Egyptian cotton',
  },
  {
    name: 'Topwear',
    group: 'women',
    slug: 'womens-salwar-kameez-set',
    tryOnId: 'shirt',
    price: 550,
    img: '/images/catalog/topwear.jpg',
    desc: 'Tailored tunics, wrap tops, and belted peplum silhouettes crafted to pair cleanly with office trousers or sarees.',
    styles: ['Peplum Top', 'Wrap Blouse', 'Belted Tunic', 'Bell Sleeve', 'Button-Up Shirt', 'Cowl Neck'],
    top: 'Belted Embroidered Tunic & Trouser',
    fabric: 'Poplin cotton, silk satin, linen',
  },
  {
    name: 'Shirt',
    group: 'women',
    slug: 'formal-tailored-dress-shirt',
    tryOnId: 'shirt',
    price: 480,
    img: '/images/tile-women.jpg',
    desc: 'Zero-gap button plackets and tailored bust dart placement for crisp formal and weekend shirts.',
    styles: ['Oxford Button-Down', 'Crisp Poplin Office', 'Relaxed Linen', 'Mandarin Collar'],
    top: 'Tailored Spread-Collar Cotton Shirt',
    fabric: 'Giza cotton, Oxford weave, pure linen',
  },
  {
    name: 'Jacket',
    group: 'women',
    slug: 'single-breasted-sports-blazer',
    tryOnId: 'suit',
    price: 1650,
    img: 'https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=700&auto=format&fit=crop&q=80',
    desc: 'Structured blazers, cropped festive jackets, and long silk overlays cut cleanly for shoulder mobility.',
    styles: ['Classic Blazer', 'Cropped Jacket', 'Ethnic Cape Jacket', 'Linen Overcoat'],
    top: 'Single-Breasted Structured Blazer',
    fabric: 'Merino wool blend, linen, velvet',
  },
  // MEN'S GARMENTS
  {
    name: 'Sherwani',
    group: 'men',
    slug: 'royal-wedding-sherwani',
    tryOnId: 'bandhgala',
    price: 3200,
    img: '/images/catalog/sherwani.jpg',
    desc: 'Regal groom wedding sherwanis & embroidered Indo-Western sets with structured mandarin collars and matched churidar.',
    close: 'Includes complimentary basted trial fit before final hand-embroidery closure.',
    styles: ['Velvet Zardozi', 'Jodhpuri Sherwani', 'Asymmetric Angrakha', 'Brocade Wedding', 'Indo-Western'],
    top: 'Royal Maroon Embroidered Velvet Sherwani',
    fabric: 'velvet, raw tussar silk, banarasi brocade',
  },
  {
    name: 'Suit / Blazer',
    group: 'men',
    slug: 'two-three-piece-bespoke-suit',
    tryOnId: 'suit',
    price: 2450,
    img: '/images/catalog/suit.jpg',
    desc: 'Half-canvas & full-canvas bespoke two-piece suits and blazers tailored with rolled lapels and surgeon cuffs.',
    styles: ['2-Piece Formal', '3-Piece Waistcoat Suit', 'Double-Breasted', 'Notch Lapel', 'Peak Lapel'],
    top: 'Bespoke Burgundy Two-Piece Worsted Suit',
    fabric: 'Italian 120s wool, Raymond suiting, Irish linen',
  },
  {
    name: 'Bandi / Nehru Jacket',
    group: 'men',
    slug: 'nehru-jacket-modi-waistcoat',
    tryOnId: 'bandhgala',
    price: 850,
    img: '/images/catalog/bandi.jpg',
    desc: 'Crisp stand-collar sleeveless Nehru jackets & Silk Bandis crafted to layer sharply over kurtas and formal shirts.',
    styles: ['Classic 5-Button', 'Brocade Festive', 'Textured Tussar Silk', 'Linen Summer Bandi'],
    top: 'Champagne Gold Brocade Bandi & Kurta',
    fabric: 'Bhagalpuri tussar silk, jacquard, Irish linen',
  },
  {
    name: 'Designer Suit',
    group: 'men',
    slug: 'jodhpuri-bandhgala-suit',
    tryOnId: 'tuxedo',
    price: 1950,
    img: '/images/tile-men.jpg',
    desc: 'Jodhpuri Bandhgalas, black-tie dinner jackets, and embroidered reception suits tailored for evening statements.',
    styles: ['Jodhpuri Bandhgala', 'Satin Shawl Tuxedo', 'Velvet Dinner Jacket', 'Concealed Placket Suit'],
    top: 'Midnight Charcoal Bandhgala Suit',
    fabric: 'Superfine worsted wool, velvet, raw silk',
  },
  {
    name: 'Kurta / Dhoti',
    group: 'men',
    slug: 'handloom-silk-kurta-pajama',
    tryOnId: 'kurta',
    price: 750,
    img: '/images/catalog/kurta-dhoti.jpg',
    desc: 'Handloom silk kurtas paired with comfortable tapered pyjamas, Aligarh bottoms, or ready-pleated ceremonial dhotis.',
    styles: ['Classic Silk Kurta', 'Pre-Pleated Silk Dhoti', 'Pathani Pocket Style', 'Churidar Set'],
    top: 'Handloom Bhagalpuri Silk Kurta Set',
    fabric: 'Bhagalpuri silk, cotton-mulmul, pure linen',
  },
  {
    name: 'Shirt',
    group: 'men',
    slug: 'formal-tailored-dress-shirt',
    tryOnId: 'shirt',
    price: 480,
    img: '/images/catalog/shirt.jpg',
    desc: 'Single-needle 20-SPI tailored dress shirts with watch-calibrated cuffs, fused collars, and custom waist suppression.',
    styles: ['Spread Collar', 'Oxford Button-Down', 'French Cuff Tuxedo', 'Breezy Roll-Sleeve Linen'],
    top: 'Crisp Irish Linen & Giza Cotton Shirt',
    fabric: 'Egyptian Giza cotton, Oxford weave, pure linen',
  },
  {
    name: 'Pant',
    group: 'men',
    slug: 'tailored-formal-trousers',
    tryOnId: 'suit',
    price: 550,
    img: '/images/catalog/pant.jpg',
    desc: 'Gurkhawaist, single-pleat, and sharp flat-front formal trousers cut to sit comfortably without pocket flaring.',
    styles: ['Flat Front Slim', 'Single-Pleat Classic', 'Side-Tab Adjusters', 'Turn-Up Cuffs'],
    top: 'Side-Adjuster Merino Formal Trousers',
    fabric: 'Worsted wool, cotton twill chino, linen',
  },
];

const OCCASION_MAP = {
  Wedding: ['Lehenga', 'Blouse', 'Salwar Kameez', 'Sherwani', 'Bandi / Nehru Jacket', 'Designer Suit', 'Kurta / Dhoti'],
  Festive: ['Lehenga', 'Salwar Kameez', 'Kurti', 'Blouse', 'Sherwani', 'Bandi / Nehru Jacket', 'Kurta / Dhoti'],
  Office: ['Kurti', 'Shirt', 'Jacket', 'Topwear', 'Suit / Blazer', 'Pant'],
  Party: ['Dress', 'Topwear', 'Lehenga', 'Designer Suit', 'Suit / Blazer'],
  Everyday: ['Kurti', 'Topwear', 'Shirt', 'Dress', 'Pant'],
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
  const { user } = useAuth();
  const {
    status: geoStatus,
    coords: geoCoords,
    city: geoCity,
    area: geoArea,
    error: geoError,
    requestLocation,
    selectPresetCity,
    citiesList,
  } = useLocationGeo();
  const navigate = useNavigate();

  const [group, setGroup] = useState('women');
  const [occ, setOcc] = useState('All');
  const [activeGarmentName, setActiveGarmentName] = useState('Blouse');
  const [tailors, setTailors] = useState([]);
  const [tailorsLoading, setTailorsLoading] = useState(true);
  const [nearbyServiceFilter, setNearbyServiceFilter] = useState('All');
  const [copiedKey, setCopiedKey] = useState('');

  // Full Working Guided Consultation & Booking Flow Modal
  const [flowOpen, setFlowOpen] = useState(false);
  const [flowGroup, setFlowGroup] = useState('women');
  const [flowGarmentName, setFlowGarmentName] = useState('Blouse');
  const [flowTailorId, setFlowTailorId] = useState('');
  const [flowMode, setFlowMode] = useState('stitch'); // 'stitch' | 'visit'
  const [visitDate, setVisitDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [visitSlot, setVisitSlot] = useState('11:00 AM - 1:00 PM');
  const [visitCity, setVisitCity] = useState('Patna');
  const [visitStreet, setVisitStreet] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitSubmitting, setVisitSubmitting] = useState(false);
  const [visitStatusMsg, setVisitStatusMsg] = useState('');

  useEffect(() => {
    let active = true;
    setTailorsLoading(true);
    const params = {};
    if (geoCoords?.lat && geoCoords?.lng) {
      params.lat = geoCoords.lat;
      params.lng = geoCoords.lng;
      if (geoCity) params.userCity = geoCity;
    }
    getTailors(params)
      .then((res) => {
        if (!active) return;
        const list = res.data.tailors || [];
        setTailors(list);
        if (list.length > 0 && !flowTailorId) setFlowTailorId(list[0]._id);
      })
      .catch((err) => console.error(err))
      .finally(() => {
        if (active) setTailorsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [geoCoords?.lat, geoCoords?.lng, geoCity]);

  useEffect(() => {
    if (geoCity) setVisitCity(geoCity);
  }, [geoCity]);

  const filteredNearbyTailors =
    nearbyServiceFilter === 'All'
      ? tailors
      : tailors.filter((t) => {
          const hay = [
            ...(t.servicesOffered || []),
            ...(t.specialties || []),
            ...(t.portfolio || []).map((p) => p.category),
          ]
            .join(' ')
            .toLowerCase();
          return hay.includes(nearbyServiceFilter.toLowerCase());
        });

  useEffect(() => {
    if (user?.phone && !visitPhone) setVisitPhone(user.phone);
  }, [user]);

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

  const openGuidedFlow = (targetGroup = 'women', defaultGarment = null, mode = 'stitch') => {
    setFlowGroup(targetGroup);
    const list = GARMENTS.filter((g) => g.group === targetGroup);
    setFlowGarmentName(defaultGarment || list[0]?.name || 'Blouse');
    setFlowMode(mode);
    setVisitStatusMsg('');
    if (!flowTailorId && tailors[0]?._id) setFlowTailorId(tailors[0]._id);
    setFlowOpen(true);
  };

  const copyContact = (key, value) => {
    navigator.clipboard?.writeText(value).then(() => {
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(''), 1600);
    });
  };

  const modalGarmentOptions = GARMENTS.filter((g) => g.group === flowGroup);
  const chosenModalGarment =
    modalGarmentOptions.find((g) => g.name === flowGarmentName) || modalGarmentOptions[0] || GARMENTS[0];

  const handleProceedToOrderCheckout = () => {
    sessionStorage.setItem(
      'tc_selected_garment_item',
      JSON.stringify({
        slug: chosenModalGarment.slug,
        title: `${chosenModalGarment.name} — Custom Tailored`,
        includeFabric: false,
        price: chosenModalGarment.price,
        fabricMetersRequired: 2.0,
        selectedOption: chosenModalGarment.top || chosenModalGarment.styles?.[0] || 'Standard Fit',
        recommendedFabric: chosenModalGarment.fabric || 'Custom Mill Fabric',
      })
    );
    const tid = flowTailorId || tailors[0]?._id;
    setFlowOpen(false);
    if (tid) {
      navigate(`/order/new/${tid}?item=${chosenModalGarment.slug}`);
    } else {
      navigate(`/item/${chosenModalGarment.slug}`);
    }
  };

  const handleConfirmHomeVisit = async (e) => {
    e.preventDefault();
    if (!user) {
      setFlowOpen(false);
      navigate(`/login?redirect=${encodeURIComponent('/tailors')}`);
      return;
    }
    const tid = flowTailorId || tailors[0]?._id;
    if (!tid) {
      navigate('/tailors');
      return;
    }
    setVisitSubmitting(true);
    setVisitStatusMsg('');
    try {
      await bookAppointment({
        tailor: tid,
        date: visitDate,
        timeSlot: visitSlot,
        address: {
          street: visitStreet.trim() || 'Home Address (Call on Arrival)',
          city: visitCity,
          pincode: '800001',
          phone: visitPhone.trim() || user.phone || '9876543210',
        },
        notes: `Guided Booking for ${chosenModalGarment.name} (${flowGroup.toUpperCase()})`,
      });
      setVisitStatusMsg('Doorstep visit scheduled! Redirecting to your appointments dashboard...');
      setTimeout(() => {
        setFlowOpen(false);
        navigate('/dashboard');
      }, 1400);
    } catch (err) {
      setVisitStatusMsg(err.response?.data?.message || 'Sign in as a customer account to schedule a home visit.');
    } finally {
      setVisitSubmitting(false);
    }
  };

  const locationDisplay =
    geoArea && geoCity && !geoCity.toLowerCase().includes(geoArea.toLowerCase())
      ? `${geoArea}, ${geoCity}`
      : geoCity || geoArea || 'Your Area';

  return (
    <div>
      {/* 0. LIVE LOCATION ACCESS & NEARBY HUB SELECTOR */}
      <div className="ct-loc-bar">
        <div className="container-page ct-loc-inner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flexWrap: 'wrap' }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: '50%',
                background: geoStatus === 'granted' ? '#DCFCE7' : '#F5F2FB',
                color: geoStatus === 'granted' ? '#166534' : '#5B2E8A',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <MapPinIcon size={15} />
            </span>
            <div style={{ fontSize: 13, color: '#141726' }}>
              {geoStatus === 'requesting' ? (
                <span>
                  <strong>Detecting your GPS location...</strong> Allow browser access to see verified tailors closest to you.
                </span>
              ) : geoStatus === 'granted' || geoStatus === 'manual' ? (
                <span>
                  Tailors around <strong>{locationDisplay}</strong>
                  {geoCoords && (
                    <span className="num" style={{ color: '#61636D', fontSize: 12, marginLeft: 8 }}>
                      ({tailors.length} masters ready)
                    </span>
                  )}
                </span>
              ) : (
                <span>
                  <strong>Location access needed:</strong>{' '}
                  <span style={{ color: '#4B566B' }}>{geoError || 'Enable GPS or select your city to find tailors around you.'}</span>
                </span>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={requestLocation}
              className="olx-chip"
              style={{
                background: geoStatus === 'granted' ? '#FFFFFF' : '#5B2E8A',
                color: geoStatus === 'granted' ? '#3A1E58' : '#FFFFFF',
                borderColor: '#5B2E8A',
                padding: '5px 12px',
                fontSize: 12,
              }}
            >
              {geoStatus === 'granted' ? '↻ Refresh GPS' : 'Allow Location'}
            </button>

            <select
              aria-label="Select nearby city"
              value={citiesList.some((c) => c.city === geoCity) ? geoCity : ''}
              onChange={(e) => {
                const match = citiesList.find((c) => c.city === e.target.value);
                if (match) selectPresetCity(match);
              }}
              style={{
                height: 32,
                padding: '0 10px',
                borderRadius: 9999,
                border: '1px solid #DFD9EA',
                fontSize: 12,
                fontWeight: 600,
                color: '#3A1E58',
                background: '#FFFFFF',
              }}
            >
              <option value="" disabled>Switch City…</option>
              {citiesList.map((c) => (
                <option key={c.city} value={c.city}>
                  {c.city} ({c.area})
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section className="ct-hero">
        <div className="container-page">
          <div className="ct-hero-grid">
            {/* Hero Copy */}
            <div>
              <p className="eyebrow" style={{ marginBottom: 14 }}>#TailoringMadeEasy</p>

              <h1 className="ct-hero-title">Custom tailoring, made easy</h1>

              <p style={{ marginTop: 16, maxWidth: '48ch', fontSize: 15.5, lineHeight: 1.65, color: '#4B566B' }}>
                Blouses, lehengas, kurtis, dresses, sherwanis and suits — previewed on your own photo in 3D before stitching, custom-cut by verified master tailors, and delivered to your door.
              </p>

              <div className="ct-hero-actions" style={{ marginTop: 24, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 18 }}>
                <Link to="/virtual-try-on?mode=camera" className="btn btn-primary btn-lg">
                  <CameraIcon size={18} />
                  <span>Try Outfits in 3D</span>
                </Link>
                <button
                  type="button"
                  onClick={() => openGuidedFlow('women', 'Blouse', 'stitch')}
                  className="btn btn-text"
                  style={{ fontSize: 14.5 }}
                >
                  Book stitching order &rsaquo;
                </button>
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

      {/* 1B. NEARBY MASTER TAILORS AROUND YOUR LOCATION (FIRST-SCREEN PRIORITY) */}
      <section id="nearby-tailors" style={{ padding: '32px 0 46px', background: '#FAF8F4', borderTop: '1px solid #EBE7F2', borderBottom: '1px solid #EBE7F2' }}>
        <div className="container-page">
          <div className="flex-between" style={{ marginBottom: 16, alignItems: 'flex-end' }}>
            <div>
              <p className="eyebrow" style={{ marginBottom: 6 }}>
                <MapPinIcon size={12} />
                <span>{geoCoords ? `Sorted Nearest to ${locationDisplay}` : 'Verified Master Ateliers'}</span>
              </p>
              <h2 style={{ fontSize: 24, fontWeight: 700, color: '#3A1E58', margin: 0 }}>
                Tailors near your location
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: 13.5, color: '#4B566B' }}>
                Explore verified local tailors, check their past stitched work, and book home measurement or bespoke orders directly.
              </p>
            </div>

            <Link to="/tailors" className="btn btn-outline btn-sm btn-pill">
              Explore Full Directory &rsaquo;
            </Link>
          </div>

          {/* Specialty quick filter */}
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 12, marginBottom: 14 }}>
            {['All', 'Suits & Blazers', 'Wedding Wear', 'Women Clothing', 'Alterations', 'Home Measurements'].map((svc) => (
              <button
                key={svc}
                type="button"
                onClick={() => setNearbyServiceFilter(svc)}
                className="olx-chip"
                style={{
                  background: nearbyServiceFilter === svc ? '#3A1E58' : '#FFFFFF',
                  color: nearbyServiceFilter === svc ? '#FFFFFF' : '#3A1E58',
                  borderColor: nearbyServiceFilter === svc ? '#3A1E58' : '#DFD9EA',
                }}
              >
                {svc === 'All' ? `All Nearby (${tailors.length})` : svc}
              </button>
            ))}
          </div>

          {tailorsLoading ? (
            <div style={{ padding: '36px 0', textAlign: 'center', color: '#4B566B', fontSize: 14 }}>
              Finding verified tailors around your location...
            </div>
          ) : filteredNearbyTailors.length === 0 ? (
            <div className="card" style={{ padding: 28, textAlign: 'center', background: '#FFFFFF' }}>
              <p style={{ margin: '0 0 12px', color: '#4B566B' }}>No nearby tailors matched that filter.</p>
              <button type="button" onClick={() => setNearbyServiceFilter('All')} className="btn btn-primary btn-sm">
                Show All Nearby Tailors
              </button>
            </div>
          ) : (
            <div className="grid-4">
              {filteredNearbyTailors.slice(0, 8).map((t, idx) => (
                <TailorCard key={t._id} tailor={t} featured={idx < 2} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 2. ENTRY PROMO BANNERS ("How can we help you today?") */}
      <section style={{ padding: '40px 0 50px' }}>
        <div className="container-page">
          <h2 style={{ fontSize: 22, fontWeight: 700, marginBottom: 18 }}>
            How can we help you today?
          </h2>

          <div className="ct-tiles-grid">
            {/* Banner 1: Women Tailoring (Mustard Gold) */}
            <button
              type="button"
              onClick={() => openGuidedFlow('women', 'Blouse', 'stitch')}
              className="ct-promo-card"
              style={{ background: 'linear-gradient(135deg, #E2BE42 0%, #C79B24 100%)', color: '#141726' }}
            >
              <div className="ct-promo-top">
                <div>
                  <div style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.1 }}>Women</div>
                  <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>Tailoring</div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px', fontSize: 12.5, lineHeight: 1.55, fontWeight: 500 }}>
                    <li>&ndash; Blouse</li>
                    <li>&ndash; Kurti</li>
                    <li>&ndash; Dress</li>
                    <li>&ndash; Lehenga</li>
                  </ul>
                  <span
                    className="num"
                    style={{
                      display: 'inline-block',
                      background: '#A1123F',
                      color: '#FFFFFF',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 6,
                    }}
                  >
                    ₹ 650/- Onwards
                  </span>
                </div>
                <div className="ct-promo-photo">
                  <img src="/images/catalog/blouse.jpg" alt="Women Tailoring" />
                </div>
              </div>
              <div className="ct-promo-bar">Book Consultation</div>
            </button>

            {/* Banner 2: Men Tailoring (Burgundy Maroon) */}
            <button
              type="button"
              onClick={() => openGuidedFlow('men', 'Sherwani', 'stitch')}
              className="ct-promo-card"
              style={{ background: 'linear-gradient(135deg, #A32F3D 0%, #6D1724 100%)', color: '#FFFFFF' }}
            >
              <div className="ct-promo-top">
                <div>
                  <div style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.1 }}>Men</div>
                  <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 10, opacity: 0.92 }}>Tailoring</div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px', fontSize: 12.5, lineHeight: 1.55, fontWeight: 500, opacity: 0.95 }}>
                    <li>&ndash; Sherwani</li>
                    <li>&ndash; Blazer</li>
                    <li>&ndash; Bandi Jacket</li>
                    <li>&ndash; Shirt</li>
                  </ul>
                  <span
                    className="num"
                    style={{
                      display: 'inline-block',
                      background: '#E11D48',
                      color: '#FFFFFF',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 6,
                    }}
                  >
                    ₹ 480/- Onwards
                  </span>
                </div>
                <div className="ct-promo-photo">
                  <img src="/images/catalog/bandi.jpg" alt="Men Tailoring" />
                </div>
              </div>
              <div className="ct-promo-bar">Book Consultation</div>
            </button>

            {/* Banner 3: Find Tailors & 3D Studio (Warm Cream) */}
            <button
              type="button"
              onClick={() => openGuidedFlow('women', 'Blouse', 'visit')}
              className="ct-promo-card"
              style={{ background: 'linear-gradient(135deg, #FBF2D5 0%, #ECD89E 100%)', color: '#141726' }}
            >
              <div className="ct-promo-top">
                <div>
                  <div style={{ fontSize: 21, fontWeight: 700, lineHeight: 1.1 }}>Doorstep</div>
                  <div style={{ fontSize: 16, fontWeight: 500, marginBottom: 10 }}>&amp; 3D Studio</div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 12px', fontSize: 12.5, lineHeight: 1.55, fontWeight: 500 }}>
                    <li>&ndash; Patna &amp; Bhagalpur</li>
                    <li>&ndash; Ranchi &amp; Delhi</li>
                    <li>&ndash; Home Visit Fit</li>
                    <li>&ndash; 3D Photo Mirror</li>
                  </ul>
                </div>
                <div className="ct-promo-photo">
                  <img src="/images/atelier_hero.jpg" alt="Doorstep Tailoring & 3D Studio" />
                </div>
              </div>
              <div className="ct-promo-bar">Schedule Home Visit</div>
            </button>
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
                Filter by occasion, then pick a garment to see the styles, pricing &amp; 3D fit preview.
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

          {/* Horizontal Garment Fashion Model Cards */}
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
                    <img src={c.img} alt={c.name} loading="lazy" />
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
                    {c.styles?.length ? `${c.styles.length} styles` : 'Made to measure'} &middot; ₹{c.price}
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
                  <button
                    type="button"
                    onClick={() => openGuidedFlow(selectedGarment.group, selectedGarment.name, 'stitch')}
                    className="btn btn-primary"
                  >
                    Get My {selectedGarment.name} Stitched
                  </button>
                  <Link
                    to={`/virtual-try-on?mode=camera&garment=${selectedGarment.tryOnId}`}
                    className="btn btn-secondary"
                  >
                    <CameraIcon size={15} />
                    <span>Try in 3D</span>
                  </Link>
                  <Link
                    to={`/item/${selectedGarment.slug}`}
                    className="btn btn-text"
                    style={{ fontSize: 13 }}
                  >
                    Full specs &rsaquo;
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
              <h3 style={{ fontSize: 19, fontWeight: 600 }}>Not sure how it&rsquo;ll fit? Try your photo or book a tailor.</h3>
              <p style={{ margin: '4px 0 0', color: '#4B566B', fontSize: 13.5, maxWidth: '60ch' }}>
                Upload any portrait selfie to test 16 bespoke silhouettes live, or schedule a home measurement appointment with a verified master tailor.
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, alignItems: 'flex-end' }}>
              <button
                type="button"
                onClick={() => openGuidedFlow('women', 'Blouse', 'visit')}
                className="btn btn-secondary"
              >
                Schedule Home Visit
              </button>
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
            <article style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', borderRadius: 10, border: '1px solid #DAE1E7', background: '#FFFFFF' }}>
              <div style={{ position: 'relative', aspectRatio: '16 / 9', background: '#F3F5F9', overflow: 'hidden' }}>
                <img
                  src="/images/hero-couple.jpg"
                  alt="Online 3D outfit fitting and bespoke tailoring"
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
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
              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, padding: 24 }}>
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
                  <button
                    type="button"
                    onClick={() => openGuidedFlow('women', 'Blouse', 'visit')}
                    className="btn btn-secondary"
                  >
                    Book a Master Tailor
                  </button>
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

      {/* GUIDED FULL WORKING BOOKING & HOME VISIT FLOW MODAL */}
      {flowOpen && (
        <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Book Custom Tailoring & Home Consultation">
          <div className="modal-card" style={{ maxWidth: 540, padding: 24 }}>
            <div className="flex-between" style={{ marginBottom: 16 }}>
              <div>
                <div className="eyebrow" style={{ marginBottom: 4 }}>Instant Bespoke Booking</div>
                <h3 style={{ fontSize: 20, fontWeight: 700, color: '#3A1E58' }}>
                  Configure &amp; Book Your Fit
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setFlowOpen(false)}
                aria-label="Close modal"
                style={{ width: 34, height: 34, borderRadius: '50%', background: '#F3F5F9', color: '#3A1E58', display: 'grid', placeItems: 'center' }}
              >
                <CloseIcon size={17} />
              </button>
            </div>

            {/* Category + Flow Mode Switch */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <button
                type="button"
                onClick={() => {
                  setFlowGroup('women');
                  setFlowGarmentName('Blouse');
                }}
                className={`btn btn-sm ${flowGroup === 'women' ? 'btn-primary' : 'btn-outline'}`}
              >
                Women&rsquo;s Tailoring
              </button>
              <button
                type="button"
                onClick={() => {
                  setFlowGroup('men');
                  setFlowGarmentName('Sherwani');
                }}
                className={`btn btn-sm ${flowGroup === 'men' ? 'btn-primary' : 'btn-outline'}`}
              >
                Men&rsquo;s Tailoring
              </button>
            </div>

            <div className="form-grid-2" style={{ marginBottom: 10 }}>
              <div className="field" style={{ marginBottom: 0 }}>
                <label>Select Garment</label>
                <select value={flowGarmentName} onChange={(e) => setFlowGarmentName(e.target.value)}>
                  {modalGarmentOptions.map((g) => (
                    <option key={g.name} value={g.name}>
                      {g.name} (From ₹{g.price})
                    </option>
                  ))}
                </select>
              </div>

              <div className="field" style={{ marginBottom: 0 }}>
                <label>Select Master Tailor</label>
                <select value={flowTailorId} onChange={(e) => setFlowTailorId(e.target.value)}>
                  {tailors.length > 0 ? (
                    tailors.map((t) => (
                      <option key={t._id} value={t._id}>
                        {t.user?.name} ({t.location?.city || 'Patna'} · {t.ratingAverage?.toFixed(1) || '4.8'}★)
                      </option>
                    ))
                  ) : (
                    <option value="">Verified City Master Tailor</option>
                  )}
                </select>
              </div>
            </div>

            {/* Flow Mode Selector */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 14, marginBottom: 16 }}>
              <button
                type="button"
                onClick={() => setFlowMode('stitch')}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  border: flowMode === 'stitch' ? '2px solid #5B2E8A' : '1px solid #DAE1E7',
                  background: flowMode === 'stitch' ? '#F3F5F9' : '#FFFFFF',
                  textAlign: 'left',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#3A1E58' }}>Place Stitching Order</div>
                <div style={{ fontSize: 11, color: '#4B566B' }}>Attach 3D look, measurements &amp; pay/checkout</div>
              </button>
              <button
                type="button"
                onClick={() => setFlowMode('visit')}
                style={{
                  padding: 10,
                  borderRadius: 8,
                  border: flowMode === 'visit' ? '2px solid #5B2E8A' : '1px solid #DAE1E7',
                  background: flowMode === 'visit' ? '#F3F5F9' : '#FFFFFF',
                  textAlign: 'left',
                }}
              >
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#3A1E58' }}>Home Measurement Visit</div>
                <div style={{ fontSize: 11, color: '#4B566B' }}>Tailor visits with swatches &amp; tape</div>
              </button>
            </div>

            {flowMode === 'stitch' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 10, background: '#F3F5F9' }}>
                  <img
                    src={chosenModalGarment.img}
                    alt={chosenModalGarment.name}
                    style={{ width: 54, height: 68, borderRadius: 8, objectFit: 'cover', objectPosition: 'top' }}
                  />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#141726' }}>{chosenModalGarment.name}</div>
                    <div className="num" style={{ fontSize: 13, fontWeight: 700, color: '#5B2E8A' }}>
                      From ₹{chosenModalGarment.price.toLocaleString('en-IN')} stitching
                    </div>
                    <div style={{ fontSize: 11.5, color: '#4B566B' }}>{chosenModalGarment.top}</div>
                  </div>
                </div>

                <Link
                  to={`/virtual-try-on?mode=camera&garment=${chosenModalGarment.tryOnId}`}
                  onClick={() => setFlowOpen(false)}
                  className="btn btn-secondary"
                  style={{ width: '100%' }}
                >
                  <CameraIcon size={16} />
                  <span>Preview {chosenModalGarment.name} on Your Photo First (3D)</span>
                </Link>

                <button
                  type="button"
                  onClick={handleProceedToOrderCheckout}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  Proceed to Measurements &amp; Order Checkout &rarr;
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirmHomeVisit}>
                <div className="form-grid-2">
                  <div className="field">
                    <label>Visit Date</label>
                    <input type="date" required value={visitDate} onChange={(e) => setVisitDate(e.target.value)} />
                  </div>
                  <div className="field">
                    <label>Time Slot</label>
                    <select value={visitSlot} onChange={(e) => setVisitSlot(e.target.value)}>
                      <option>10:00 AM - 12:00 PM</option>
                      <option>11:00 AM - 1:00 PM</option>
                      <option>3:00 PM - 5:00 PM</option>
                      <option>6:00 PM - 8:00 PM</option>
                    </select>
                  </div>
                </div>

                <div className="form-grid-2">
                  <div className="field">
                    <label>City</label>
                    <select value={visitCity} onChange={(e) => setVisitCity(e.target.value)}>
                      <option>Patna</option>
                      <option>Bhagalpur</option>
                      <option>Ranchi</option>
                      <option>Kolkata</option>
                      <option>New Delhi</option>
                    </select>
                  </div>
                  <div className="field">
                    <label>Phone Number</label>
                    <input type="tel" required value={visitPhone} onChange={(e) => setVisitPhone(e.target.value)} placeholder="9876543210" />
                  </div>
                </div>

                <div className="field">
                  <label>Full Home Address / Landmark</label>
                  <input
                    type="text"
                    required
                    value={visitStreet}
                    onChange={(e) => setVisitStreet(e.target.value)}
                    placeholder="House No, Road, Landmark..."
                  />
                </div>

                {visitStatusMsg && (
                  <div style={{ padding: 10, borderRadius: 8, background: 'rgba(203, 191, 129, 0.25)', color: '#3A1E58', fontSize: 12.5, fontWeight: 600, marginBottom: 12 }}>
                    {visitStatusMsg}
                  </div>
                )}

                <button type="submit" disabled={visitSubmitting} className="btn btn-primary btn-lg" style={{ width: '100%' }}>
                  {visitSubmitting
                    ? 'Scheduling Visit…'
                    : user
                    ? 'Confirm Doorstep Measurement Visit'
                    : 'Sign In to Confirm Visit'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}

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
