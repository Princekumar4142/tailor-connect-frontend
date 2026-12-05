import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getTailors } from '../api/endpoints';

export default function SmartSuggestions() {
  const [tailors, setTailors] = useState([]);
  const [occasion, setOccasion] = useState('Wedding / Reception');
  const [fit, setFit] = useState('Athletic / Tapered Fit');
  const [season, setSeason] = useState('All-Season Breathable');
  const [category, setCategory] = useState('Men\'s Tailoring');

  const [hasResult, setHasResult] = useState(false);
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    getTailors().then((res) => setTailors(res.data.tailors || []));
  }, []);

  const handleGenerate = (e) => {
    e.preventDefault();

    let rec = {};
    if (category === 'Men\'s Tailoring') {
      if (occasion.includes('Wedding')) {
        rec = {
          title: 'Royal Bandhgala Suit with Antique Brass Buttons',
          silhouette: 'Structured Jodhpuri / Bandhgala Jacket with Tapered Trousers',
          recommendedFabric: 'Bhagalpuri Pure Tussar Silk or Velvet Brocade (220 GSM)',
          colorPalette: ['Midnight Navy (#1B2A4A)', 'Deep Plum (#2A1B55)', 'Forest Jade (#1A4A38)'],
          cutAdvice: 'Chest canvas interlining with 0.75-inch padded shoulder construction to accentuate broad frame.',
          matchingSpecialty: 'Suits & Blazers',
          itemSlug: 'jodhpuri-bandhgala-suit',
          tryOnId: 'bandhgala',
        };
      } else {
        rec = {
          title: 'Italian Merino Wool Two-Piece Executive Suit',
          silhouette: 'Single-breasted 2-button jacket with notch lapel and flat-front trousers',
          recommendedFabric: '120s Superfine Italian Merino Wool Blend (240 GSM)',
          colorPalette: ['Charcoal Slate (#374151)', 'Deep Indigo (#1E3A8A)'],
          cutAdvice: 'Pick-stitched lapels with functional surgeon cuffs and high armhole for ease of laptop work.',
          matchingSpecialty: 'Suits & Blazers',
          itemSlug: 'two-three-piece-bespoke-suit',
          tryOnId: 'suit',
        };
      }
    } else {
      if (occasion.includes('Wedding')) {
        rec = {
          title: 'Princess-Cut Bridal Velvet Blouse & Kalidar Lehenga',
          silhouette: 'Padded sweetheart neckline with deep back dori ties and 24-kali flared flair',
          recommendedFabric: 'Banarasi Heritage Zari Brocade & Tussar Silk (190 GSM)',
          colorPalette: ['Deep Crimson Wine (#8B1E2B)', 'Emerald Gold (#134E4A)'],
          cutAdvice: 'Reinforced boning along side seams for immaculate posture and zero cup gaping.',
          matchingSpecialty: 'Women Clothing',
          itemSlug: 'bridal-zardozi-saree-blouse',
          tryOnId: 'blouse',
        };
      } else {
        rec = {
          title: 'Handloom Linen Kurta & Cigarette Pants Set',
          silhouette: 'A-line knee length kurta with mandarin collar and side slits',
          recommendedFabric: 'Pure Irish Pre-Washed Flax Linen (185 GSM)',
          colorPalette: ['Oatmeal Natural (#D9CBBA)', 'Terracotta Rust (#BA533C)'],
          cutAdvice: 'Relaxed waist ease with French seams for effortless breathable day-long elegance.',
          matchingSpecialty: 'Women Clothing',
          itemSlug: 'handloom-silk-kurta-pajama',
          tryOnId: 'kurta',
        };
      }
    }

    setRecommendation(rec);
    setHasResult(true);
  };

  const matchedTailor = tailors.find((t) =>
    t.servicesOffered?.some((s) => s.toLowerCase().includes(recommendation?.matchingSpecialty?.toLowerCase()))
  ) || tailors[0];

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: 940 }}>
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div className="eyebrow" style={{ justifyContent: 'center' }}>Style Advisor</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 42px)', marginTop: 8, marginBottom: 12 }}>
            Smart Sartorial Style Advisor
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 16, maxWidth: 620, margin: '0 auto' }}>
            Answer 4 quick preferences to receive bespoke garment, fabric weight, and silhouette recommendations calculated for your event and body type.
          </p>
        </div>

        {/* Advisor Questionnaire Card */}
        <div className="card" style={{ padding: 32, marginBottom: 36, border: '1.5px solid var(--border)' }}>
          <form onSubmit={handleGenerate}>
            <div className="grid-2" style={{ gap: 24 }}>
              <div className="field">
                <label>1. Occasion / Setting</label>
                <select value={occasion} onChange={(e) => setOccasion(e.target.value)}>
                  <option value="Wedding / Reception">Wedding / Grand Reception</option>
                  <option value="Corporate / Boardroom">Corporate / Executive Boardroom</option>
                  <option value="Festive / Diwali / Pooja">Festive / Diwali / Family Puja</option>
                  <option value="Casual Evening / Dinner">Casual Evening / Weekend Gathering</option>
                </select>
              </div>

              <div className="field">
                <label>2. Body Frame &amp; Fit Preference</label>
                <select value={fit} onChange={(e) => setFit(e.target.value)}>
                  <option value="Athletic / Tapered Fit">Athletic (Broad shoulders, tapered waist)</option>
                  <option value="Slim Modern Fit">Slim Fit (Close to body, clean lines)</option>
                  <option value="Classic Comfort Relaxed">Classic Comfort (Relaxed ease, breathable)</option>
                  <option value="Plus Size / Roomy Ease">Plus Size (Generous ease, vertical drape)</option>
                </select>
              </div>

              <div className="field">
                <label>3. Weather &amp; Climate</label>
                <select value={season} onChange={(e) => setSeason(e.target.value)}>
                  <option value="All-Season Breathable">All-Season Breathable (Versatile)</option>
                  <option value="Summer Light &amp; Cool">Summer Hot &amp; Humid (Need max airflow)</option>
                  <option value="Winter Warmth &amp; Structure">Winter / Air Conditioned (Heavier wool/velvet)</option>
                </select>
              </div>

              <div className="field">
                <label>4. Garment Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="Men's Tailoring">Men's Tailoring (Suits, Sherwanis, Shirts)</option>
                  <option value="Women's Ethnic &amp; Couture">Women's Couture (Blouses, Lehengas, Suits)</option>
                </select>
              </div>
            </div>

            <div style={{ marginTop: 24, textAlign: 'center' }}>
              <button type="submit" className="btn btn-primary btn-lg" style={{ padding: '13px 32px' }}>
                Generate Outfit Recommendation
              </button>
            </div>
          </form>
        </div>

        {/* RESULTS SECTION */}
        {hasResult && recommendation && (
          <div className="card" style={{ padding: 32, border: '2px solid #3A77FF', background: '#FFFFFF' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
              <span className="badge badge--status-Accepted">Recommended Match</span>
              <span style={{ fontSize: 13, color: '#5C7A7D' }}>Tailored for {fit} &bull; {occasion}</span>
            </div>

            <h2 style={{ fontSize: 26, color: 'var(--ink)', marginBottom: 8 }}>
              {recommendation.title}
            </h2>
            <p style={{ color: 'var(--thread)', fontSize: 15, fontWeight: 600, marginBottom: 20 }}>
              {recommendation.silhouette}
            </p>

            <div className="grid-2" style={{ gap: 20, marginBottom: 24 }}>
              <div style={{ background: 'var(--bg)', padding: 18, borderRadius: 8, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                  Recommended Pure Fabric
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--ink)', marginTop: 4 }}>
                  {recommendation.recommendedFabric}
                </div>
              </div>

              <div style={{ background: 'var(--bg)', padding: 18, borderRadius: 8, border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--ink-muted)', textTransform: 'uppercase' }}>
                  Sartorial Cut Advice
                </div>
                <div style={{ fontSize: 14, color: 'var(--ink-secondary)', marginTop: 4, lineHeight: 1.5 }}>
                  {recommendation.cutAdvice}
                </div>
              </div>
            </div>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--ink-muted)', marginBottom: 8, textTransform: 'uppercase' }}>
                Curated Color Palettes for this Event:
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {recommendation.colorPalette.map((cp) => (
                  <span key={cp} className="badge" style={{ padding: '6px 12px', fontSize: 12.5, background: '#EDF3FF', color: '#002F34' }}>
                    {cp}
                  </span>
                ))}
              </div>
            </div>

            {/* Matched Tailor & Direct Try-On Actions */}
            {matchedTailor && (
              <div
                style={{
                  background: '#F7F9FA',
                  padding: 20,
                  borderRadius: 10,
                  border: '1px solid #D8DFE6',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 16,
                }}
              >
                <div>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#3A77FF' }}>RECOMMENDED MASTER TAILOR</div>
                  <div style={{ fontSize: 17.5, fontWeight: 700, color: '#002F34' }}>{matchedTailor.user?.name}</div>
                  <div className="num" style={{ fontSize: 13, color: '#5C7A7D' }}>
                    {matchedTailor.location?.city} &bull; ★ {matchedTailor.ratingAverage || 4.8} &bull; Turnaround {matchedTailor.turnaroundDays} Days
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to={`/item/${recommendation.itemSlug}`} className="btn btn-outline btn-sm">
                    View Garment &amp; Specs
                  </Link>
                  <Link to={`/virtual-try-on?mode=camera&garment=${recommendation.tryOnId}`} className="btn btn-primary btn-sm">
                    Try This in 3D on Photo
                  </Link>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
