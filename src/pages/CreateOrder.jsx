import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getTailorById, createOrder, getMeasurementProfiles, getFabrics } from '../api/endpoints';
import { TAILOR_ITEMS, getTailorItemBySlug } from '../data/tailorItems';
import { useAuth } from '../context/AuthContext';

export default function CreateOrder() {
  const { tailorId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [tailor, setTailor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState([]);
  const [fabricsList, setFabricsList] = useState([]);

  // Form State
  const [orderType, setOrderType] = useState('Custom Order');
  const [garmentType, setGarmentType] = useState('Two-Piece Formal Suit');
  const [description, setDescription] = useState('');

  // Measurement Mode: 'saved' | 'manual' | 'home-visit'
  const [measurementMode, setMeasurementMode] = useState('manual');
  const [unit, setUnit] = useState('inches');
  const [chest, setChest] = useState('');
  const [waist, setWaist] = useState('');
  const [hip, setHip] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [sleeveLength, setSleeveLength] = useState('');
  const [inseam, setInseam] = useState('');
  const [neck, setNeck] = useState('');
  const [height, setHeight] = useState('');
  const [measurementNotes, setMeasurementNotes] = useState('');

  // At-Home Visit (Slide 12)
  const [requestHomeMeasurement, setRequestHomeMeasurement] = useState(false);
  const [homeVisitDate, setHomeVisitDate] = useState('');
  const [homeVisitSlot, setHomeVisitSlot] = useState('10:00 AM - 12:00 PM');

  // Fabric Sourcing (Slide 12)
  const [fabricProvidedByCustomer, setFabricProvidedByCustomer] = useState(true);
  const [fabricSourcingRequested, setFabricSourcingRequested] = useState(false);
  const [chosenFabricId, setChosenFabricId] = useState('');
  const [fabricDetails, setFabricDetails] = useState('');

  // Virtual Try-on attachment
  const [attachedConfig, setAttachedConfig] = useState(null);
  const [selectedGarmentSpec, setSelectedGarmentSpec] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if coming from Garment Detail (/item/:slug)
    const storedGarmentItem = sessionStorage.getItem('tc_selected_garment_item');
    if (storedGarmentItem) {
      try {
        const parsed = JSON.parse(storedGarmentItem);
        const itemObj = getTailorItemBySlug(parsed.slug);
        setSelectedGarmentSpec(itemObj || parsed);
        if (parsed.title) setGarmentType(parsed.title);
        if (parsed.selectedOption) {
          setDescription((prev) => prev || `Requested style: ${parsed.selectedOption}`);
        }
        if (parsed.includeFabric) {
          setFabricSourcingRequested(true);
          setFabricProvidedByCustomer(false);
          setFabricDetails(
            `${parsed.recommendedFabric || 'Partner Mill Fabric'} — ${parsed.fabricMetersRequired || '2.0'}m`
          );
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Check if coming from Virtual Try-On
    const storedConfig = sessionStorage.getItem('tc_customizer_config');
    if (storedConfig) {
      try {
        const parsed = JSON.parse(storedConfig);
        setAttachedConfig(parsed);
        if (parsed.garmentSilhouette) setGarmentType(parsed.garmentSilhouette);
        if (parsed.fabricName) {
          setFabricSourcingRequested(true);
          setFabricProvidedByCustomer(false);
          setFabricDetails(`${parsed.fabricName} (${parsed.fabricHexName}) — ${parsed.estimatedFabricMeters}m`);
        }
      } catch (e) {
        console.error(e);
      }
    }

    // Check if coming from Fabric Store
    const storedFabric = sessionStorage.getItem('tc_selected_fabric');
    if (storedFabric) {
      try {
        const parsed = JSON.parse(storedFabric);
        setFabricSourcingRequested(true);
        setFabricProvidedByCustomer(false);
        setChosenFabricId(parsed.id);
        setFabricDetails(`${parsed.name} — ${parsed.meters} meters`);
        if (parsed.garment) setGarmentType(parsed.garment);
      } catch (e) {
        console.error(e);
      }
    }

    // Load tailor details
    getTailorById(tailorId)
      .then((res) => {
        setTailor(res.data.tailor);
        setLoading(false);
      })
      .catch((err) => {
        setError('Tailor not found');
        setLoading(false);
      });

    // Load saved measurement profiles
    getMeasurementProfiles()
      .then((res) => {
        setProfiles(res.data.profiles || []);
        if (res.data.profiles?.length > 0) {
          applyProfile(res.data.profiles[0]);
        }
      })
      .catch((err) => console.error(err));

    // Load fabrics catalog
    getFabrics()
      .then((res) => setFabricsList(res.data.fabrics || []))
      .catch((err) => console.error(err));
  }, [tailorId]);

  const applyProfile = (p) => {
    setChest(p.chest || '');
    setWaist(p.waist || '');
    setHip(p.hip || '');
    setShoulder(p.shoulder || '');
    setSleeveLength(p.sleeveLength || '');
    setInseam(p.inseam || '');
    setNeck(p.neck || '');
    setHeight(p.height || '');
    setUnit(p.unit || 'inches');
    setMeasurementNotes(p.notes || '');
  };

  // Pricing calculations
  const baseStitchingRate =
    selectedGarmentSpec?.startingPrice ||
    selectedGarmentSpec?.startingStitchingPrice ||
    tailor?.pricing?.customStitchingStartsAt ||
    750;
  const fabricCharge = fabricSourcingRequested
    ? (selectedGarmentSpec?.withFabricPrice || selectedGarmentSpec?.startingWithFabricPrice) &&
      (selectedGarmentSpec?.startingPrice || selectedGarmentSpec?.startingStitchingPrice)
      ? Math.max(
          400,
          (selectedGarmentSpec.withFabricPrice || selectedGarmentSpec.startingWithFabricPrice) -
            (selectedGarmentSpec.startingPrice || selectedGarmentSpec.startingStitchingPrice)
        )
      : 1200
    : 0;
  const homeVisitFee = requestHomeMeasurement ? 199 : 0;
  const subtotal = baseStitchingRate + fabricCharge + homeVisitFee;
  const platformFee15 = Math.round(subtotal * 0.15);
  const tax5 = Math.round(subtotal * 0.05);
  const totalAmount = subtotal + tax5;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      const orderPayload = {
        tailor: tailorId,
        orderType,
        garmentType,
        description,
        measurements: {
          chest: Number(chest) || 0,
          waist: Number(waist) || 0,
          hip: Number(hip) || 0,
          shoulder: Number(shoulder) || 0,
          sleeveLength: Number(sleeveLength) || 0,
          inseam: Number(inseam) || 0,
          neck: Number(neck) || 0,
          height: Number(height) || 0,
          notes: measurementNotes,
        },
        requestHomeMeasurement,
        fabricProvidedByCustomer,
        fabricSourcingRequested,
        fabricDetails,
        customizerConfig: attachedConfig,
        price: totalAmount,
        pricingBreakdown: {
          stitching: baseStitchingRate,
          fabric: fabricCharge,
          alteration: 0,
          homeVisit: homeVisitFee,
          platformCommission15Pct: platformFee15,
          tax: tax5,
          total: totalAmount,
        },
      };

      await createOrder(orderPayload);

      // Clean up session storage
      sessionStorage.removeItem('tc_customizer_config');
      sessionStorage.removeItem('tc_selected_fabric');
      sessionStorage.removeItem('tc_selected_garment_item');

      alert('Order placed successfully! Tailor has been notified and will review your specifications.');
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error placing order');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="container section" style={{ textAlign: 'center', padding: '80px 0' }}>
        <p style={{ color: 'var(--ink-muted)' }}>Preparing custom order docket...</p>
      </div>
    );
  }

  return (
    <div style={{ background: 'var(--bg)', minHeight: '100vh', padding: '40px 0 80px' }}>
      <div className="container" style={{ maxWidth: 1040 }}>
        {/* Header */}
        <div style={{ marginBottom: 32 }}>
          <div className="eyebrow">Bespoke Fitting Commission</div>
          <h1 style={{ fontSize: 'clamp(28px, 3.6vw, 40px)', marginTop: 6, marginBottom: 8 }}>
            Place Custom Tailoring Order
          </h1>
          <p style={{ color: 'var(--ink-secondary)', fontSize: 15.5 }}>
            Booking with <strong>{tailor?.user?.name}</strong> &bull; {tailor?.location?.city} ({tailor?.turnaroundDays} Days Turnaround)
          </p>
        </div>

        {/* Attached Virtual Try-On Banner if applicable */}
        {attachedConfig && (
          <div
            className="card"
            style={{
              padding: '16px 20px',
              background: 'var(--brass-light)',
              border: '1.5px solid var(--brass-border)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 24,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              {attachedConfig.snapshot ? (
                <img
                  src={attachedConfig.snapshot}
                  alt="Virtual Try-On Look"
                  style={{ width: 54, height: 54, borderRadius: 8, objectFit: 'cover', border: '1px solid var(--brass)' }}
                />
              ) : (
                <span style={{ fontSize: 24 }}>✨</span>
              )}
              <div>
                <strong style={{ color: 'var(--ink)' }}>3D Camera Try-On Look Attached 📸</strong>
                <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {attachedConfig.garmentSilhouette} &bull; {attachedConfig.fabricName} ({attachedConfig.fabricHexName}) &bull; Lapel: {attachedConfig.lapelStyle}
                </div>
              </div>
            </div>
            <button
              onClick={() => setAttachedConfig(null)}
              className="btn btn-ghost btn-sm"
              style={{ fontSize: 12 }}
            >
              Remove
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="studio-grid">
            {/* LEFT COLUMN: Garment, Measurements, Fabric */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              {/* Step 1: Garment Selection */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Step 1 &bull; Garment Specifications</div>
                <h3 style={{ fontSize: 18, marginBottom: 14 }}>Select Garment Category</h3>

                <div className="field">
                  <label>Garment Type</label>
                  <select
                    value={garmentType}
                    onChange={(e) => setGarmentType(e.target.value)}
                  >
                    {TAILOR_ITEMS.map((ti) => (
                      <option key={ti.slug} value={ti.title}>{ti.title}</option>
                    ))}
                    <option value="Two-Piece Formal Suit">Two-Piece Formal Suit</option>
                    <option value="Bespoke Blazer / Sports Jacket">Bespoke Blazer / Sports Jacket</option>
                    <option value="Royal Bandhgala / Jodhpuri Suit">Royal Bandhgala / Jodhpuri Suit</option>
                    <option value="Wedding Sherwani">Wedding Sherwani</option>
                    <option value="Formal Cotton Shirt">Formal Cotton Shirt</option>
                    <option value="Tailored Trousers">Tailored Trousers</option>
                    <option value="Designer Saree Blouse">Designer Saree Blouse (Princess Cut)</option>
                    <option value="Bridal Lehenga Choli">Bridal Lehenga Choli</option>
                    <option value="Artisanal Silk Kurta Pajama">Artisanal Silk Kurta Pajama</option>
                  </select>
                </div>

                <div className="field" style={{ marginBottom: 0 }}>
                  <label>Fit Notes &amp; Custom Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="Specify preferences: e.g. double vents, notch lapel, satin lining, pick stitching, extra 0.5 inch room around chest."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>
              </div>

              {/* Step 2: Measurements */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Step 2 &bull; Digital Measurements</div>
                <div className="flex-between" style={{ marginBottom: 14 }}>
                  <h3 style={{ fontSize: 18 }}>Body Measurements</h3>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => setUnit('inches')}
                      className={`btn btn-sm btn-pill ${unit === 'inches' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Inches
                    </button>
                    <button
                      type="button"
                      onClick={() => setUnit('cm')}
                      className={`btn btn-sm btn-pill ${unit === 'cm' ? 'btn-primary' : 'btn-outline'}`}
                    >
                      Centimeters
                    </button>
                  </div>
                </div>

                {/* Saved Profiles Quick Selector */}
                {profiles.length > 0 && (
                  <div style={{ background: 'var(--bg-subtle)', padding: 12, borderRadius: 8, marginBottom: 16, border: '1px solid var(--border)' }}>
                    <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--ink)', textTransform: 'uppercase', display: 'block', marginBottom: 6 }}>
                      Quick Fill from Saved Profiles:
                    </span>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {profiles.map((p) => (
                        <button
                          key={p._id}
                          type="button"
                          onClick={() => applyProfile(p)}
                          className="btn btn-sm btn-outline btn-pill"
                          style={{ fontSize: 12 }}
                        >
                          {p.label} ({p.recipientName})
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* 8-Point Measurement Grid */}
                <div className="form-grid-2">
                  <div className="field">
                    <label>Chest ({unit})</label>
                    <input type="number" step="0.1" value={chest} onChange={(e) => setChest(e.target.value)} placeholder="38" />
                  </div>
                  <div className="field">
                    <label>Waist ({unit})</label>
                    <input type="number" step="0.1" value={waist} onChange={(e) => setWaist(e.target.value)} placeholder="32" />
                  </div>
                  <div className="field">
                    <label>Hip ({unit})</label>
                    <input type="number" step="0.1" value={hip} onChange={(e) => setHip(e.target.value)} placeholder="40" />
                  </div>
                  <div className="field">
                    <label>Shoulder ({unit})</label>
                    <input type="number" step="0.1" value={shoulder} onChange={(e) => setShoulder(e.target.value)} placeholder="17.5" />
                  </div>
                  <div className="field">
                    <label>Sleeve ({unit})</label>
                    <input type="number" step="0.1" value={sleeveLength} onChange={(e) => setSleeveLength(e.target.value)} placeholder="24" />
                  </div>
                  <div className="field">
                    <label>Inseam ({unit})</label>
                    <input type="number" step="0.1" value={inseam} onChange={(e) => setInseam(e.target.value)} placeholder="31" />
                  </div>
                  <div className="field">
                    <label>Neck ({unit})</label>
                    <input type="number" step="0.1" value={neck} onChange={(e) => setNeck(e.target.value)} placeholder="15.5" />
                  </div>
                  <div className="field">
                    <label>Height ({unit})</label>
                    <input type="number" step="0.1" value={height} onChange={(e) => setHeight(e.target.value)} placeholder="68" />
                  </div>
                </div>

                {/* At-Home Measurement Visit Toggle (Slide 12) */}
                <div
                  style={{
                    marginTop: 14,
                    padding: 14,
                    background: requestHomeMeasurement ? 'var(--brass-light)' : 'var(--bg)',
                    borderRadius: 8,
                    border: '1px solid var(--border)',
                  }}
                >
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', fontWeight: 600, fontSize: 14 }}>
                    <input
                      type="checkbox"
                      checked={requestHomeMeasurement}
                      onChange={(e) => setRequestHomeMeasurement(e.target.checked)}
                      style={{ width: 18, height: 18, accentColor: 'var(--thread)' }}
                    />
                    <span>Request Master Tailor Doorstep Measurement Visit (+₹199)</span>
                  </label>
                  {requestHomeMeasurement && (
                    <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                      Tailor will visit your home with measuring tape &amp; fabric swatches to guarantee 100% precision.
                    </div>
                  )}
                </div>
              </div>

              {/* Step 3: Fabric Sourcing (Slide 12) */}
              <div className="card" style={{ padding: 24 }}>
                <div className="eyebrow">Step 3 &bull; Fabric Procurement</div>
                <h3 style={{ fontSize: 18, marginBottom: 14 }}>Fabric Selection</h3>

                <div style={{ display: 'flex', gap: 14, marginBottom: 16 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                    <input
                      type="radio"
                      name="fabricOption"
                      checked={fabricProvidedByCustomer}
                      onChange={() => {
                        setFabricProvidedByCustomer(true);
                        setFabricSourcingRequested(false);
                      }}
                    />
                    <span>I have my own unstitched fabric</span>
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', fontSize: 14 }}>
                    <input
                      type="radio"
                      name="fabricOption"
                      checked={fabricSourcingRequested}
                      onChange={() => {
                        setFabricProvidedByCustomer(false);
                        setFabricSourcingRequested(true);
                      }}
                    />
                    <span>Source fabric via TailorConnect Mill Network</span>
                  </label>
                </div>

                {fabricSourcingRequested && (
                  <div className="field">
                    <label>Fabric Specification</label>
                    <input
                      type="text"
                      value={fabricDetails}
                      onChange={(e) => setFabricDetails(e.target.value)}
                      placeholder="e.g. 3.5m Italian Merino Wool Navy or Bhagalpuri Silk"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* RIGHT COLUMN: Order Summary & Placement */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div className="card" style={{ padding: 26, position: 'sticky', top: 96 }}>
                <div className="eyebrow">Pricing Breakdown</div>
                <h3 style={{ fontSize: 19, marginBottom: 16 }}>Docket Summary</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14, borderBottom: '1px solid var(--border)', paddingBottom: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: 'var(--ink-secondary)' }}>Master Stitching:</span>
                    <strong>₹{baseStitchingRate}</strong>
                  </div>

                  {fabricSourcingRequested && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--ink-secondary)' }}>Fabric Sourcing:</span>
                      <strong>₹{fabricCharge}</strong>
                    </div>
                  )}

                  {requestHomeMeasurement && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: 'var(--ink-secondary)' }}>Doorstep Fitting Visit:</span>
                      <strong>₹{homeVisitFee}</strong>
                    </div>
                  )}

                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--success)' }}>
                    <span>Platform Dispute Guarantee:</span>
                    <span>Included</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--ink-muted)' }}>
                    <span>GST (5%):</span>
                    <span>₹{tax5}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0', fontSize: 20, fontWeight: 700 }}>
                  <span>Total Payable:</span>
                  <span style={{ color: 'var(--thread)' }}>₹{totalAmount}</span>
                </div>

                {error && (
                  <div style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 14 }}>
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  {submitting ? 'Placing Order...' : 'Confirm & Place Custom Order'}
                </button>

                <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: 'var(--ink-muted)', lineHeight: 1.5 }}>
                  TailorConnect Fit Guarantee: 100% mediation with free alteration or refund if not satisfied.
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
