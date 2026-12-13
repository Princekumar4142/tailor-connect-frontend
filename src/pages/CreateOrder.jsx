import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  getTailorById,
  createOrder,
  getMeasurementProfiles,
  getFabrics,
  uploadImageApi,
  createRazorpayOrderApi,
  verifyRazorpayPaymentApi,
  getPublicConfig,
} from '../api/endpoints';
import { TAILOR_ITEMS, getTailorItemBySlug } from '../data/tailorItems';
import { useAuth } from '../context/AuthContext';
import { UploadIcon, CloseIcon, CheckIcon, ScissorsIcon } from '../components/Icons';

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

  // Virtual Try-on & Cloudinary reference uploads
  const [attachedConfig, setAttachedConfig] = useState(null);
  const [selectedGarmentSpec, setSelectedGarmentSpec] = useState(null);
  const [referenceImages, setReferenceImages] = useState([]);
  const [uploadingRef, setUploadingRef] = useState(false);

  // Payment method ('razorpay' | 'cod')
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [rzpKeyId, setRzpKeyId] = useState(import.meta.env.VITE_RAZORPAY_KEY_ID || '');
  const [checkoutStatus, setCheckoutStatus] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!rzpKeyId) {
      getPublicConfig()
        .then((res) => {
          if (res.data?.razorpayKeyId) setRzpKeyId(res.data.razorpayKeyId);
        })
        .catch(() => {});
    }
  }, [rzpKeyId]);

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

  const handleReferencePhotoUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingRef(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('image', file);
      formData.append('folder', 'tailor-connect/orders');
      const { data } = await uploadImageApi(formData);
      if (data?.url) {
        setReferenceImages((prev) => [...prev, data.url]);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Could not upload reference image');
    } finally {
      setUploadingRef(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    setCheckoutStatus('Saving commission details...');

    try {
      // Upload attached 3D Try-On dataURL to Cloudinary CDN so tailor gets a permanent crisp link
      let configToSave = attachedConfig ? { ...attachedConfig } : null;
      const finalRefImages = [...referenceImages];
      if (configToSave?.snapshot && String(configToSave.snapshot).startsWith('data:image')) {
        try {
          setCheckoutStatus('Uploading 3D fitting preview to cloud...');
          const upRes = await uploadImageApi({
            imageData: configToSave.snapshot,
            folder: 'tailor-connect/tryon',
          });
          if (upRes.data?.url) {
            configToSave.snapshotUrl = upRes.data.url;
            delete configToSave.snapshot;
            if (!finalRefImages.includes(upRes.data.url)) {
              finalRefImages.unshift(upRes.data.url);
            }
          }
        } catch {
          // Non-fatal: still create order even if snapshot upload fails
          delete configToSave.snapshot;
        }
      }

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
        customizerConfig: configToSave,
        referenceImages: finalRefImages,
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
        payment: { method: paymentMethod },
      };

      const { data: orderData } = await createOrder(orderPayload);
      const createdOrder = orderData.order;

      const clearDrafts = () => {
        sessionStorage.removeItem('tc_customizer_config');
        sessionStorage.removeItem('tc_selected_fabric');
        sessionStorage.removeItem('tc_selected_garment_item');
      };

      // Online Checkout via Razorpay
      if (paymentMethod === 'razorpay') {
        setCheckoutStatus('Opening secure Razorpay checkout...');
        const { data: rzpInit } = await createRazorpayOrderApi({ orderId: createdOrder._id });

        if (!window.Razorpay) {
          clearDrafts();
          navigate('/dashboard');
          return;
        }

        const rzp = new window.Razorpay({
          key: rzpInit.keyId || rzpKeyId,
          amount: rzpInit.amount,
          currency: rzpInit.currency || 'INR',
          name: 'TailorConnect',
          description: `${garmentType} • ${tailor?.user?.name || 'Master Tailor'}`,
          order_id: rzpInit.razorpayOrderId,
          prefill: {
            name: user?.name || '',
            email: user?.email || '',
            contact: user?.phone || '',
          },
          theme: { color: '#5B2E8A' },
          handler: async (response) => {
            try {
              setCheckoutStatus('Verifying Razorpay payment...');
              await verifyRazorpayPaymentApi({
                ...response,
                orderId: createdOrder._id,
              });
              clearDrafts();
              navigate('/dashboard');
            } catch (verErr) {
              setError(verErr.response?.data?.message || 'Payment verification failed');
              setSubmitting(false);
            }
          },
          modal: {
            ondismiss: () => {
              clearDrafts();
              setSubmitting(false);
              setCheckoutStatus('');
              navigate('/dashboard');
            },
          },
        });
        rzp.on('payment.failed', (resp) => {
          setError(resp.error?.description || 'Payment failed in Razorpay modal. Order saved as pending in dashboard.');
          setSubmitting(false);
        });
        rzp.open();
        return;
      }

      // Cash / Pay after fitting confirmation
      clearDrafts();
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Error placing order');
      setCheckoutStatus('');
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
              background: '#F5F2FB',
              border: '1.5px solid #DFD9EA',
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
                  style={{ width: 54, height: 54, borderRadius: 8, objectFit: 'cover', border: '1px solid #CBBF81' }}
                />
              ) : (
                <span style={{ display: 'inline-flex', color: '#5B2E8A' }}><ScissorsIcon size={22} /></span>
              )}
              <div>
                <strong style={{ color: '#3A1E58' }}>3D Try-On Configuration Attached</strong>
                <div style={{ fontSize: 12.5, color: 'var(--ink-secondary)' }}>
                  {attachedConfig.garmentSilhouette} &bull; {attachedConfig.fabricName} ({attachedConfig.fabricHexName}) &bull; Style: {attachedConfig.lapelStyle}
                </div>
              </div>
            </div>
            <button
              type="button"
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

                <div className="field" style={{ marginBottom: 16 }}>
                  <label>Fit Notes &amp; Custom Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="Specify preferences: e.g. double vents, notch lapel, satin lining, pick stitching, extra 0.5 inch room around chest."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                  />
                </div>

                {/* Cloudinary Reference Photo Uploader */}
                <div style={{ background: '#FAF8F4', padding: 14, borderRadius: 10, border: '1px dashed #CBBF81' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <div>
                      <strong style={{ fontSize: 13, color: '#3A1E58', display: 'block' }}>
                        Upload Reference Style or Cloth Photo
                      </strong>
                      <span style={{ fontSize: 11.5, color: '#61636D' }}>
                        Optional inspiration photo saved securely via Cloudinary CDN
                      </span>
                    </div>
                    <label className="btn btn-outline btn-sm btn-pill" style={{ cursor: 'pointer', margin: 0 }}>
                      <UploadIcon size={14} />
                      <span>{uploadingRef ? 'Uploading...' : 'Add Photo'}</span>
                      <input type="file" accept="image/*" onChange={handleReferencePhotoUpload} disabled={uploadingRef} style={{ display: 'none' }} />
                    </label>
                  </div>

                  {referenceImages.length > 0 && (
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 12 }}>
                      {referenceImages.map((imgUrl, idx) => (
                        <div key={imgUrl} style={{ position: 'relative', width: 68, height: 68 }}>
                          <img
                            src={imgUrl}
                            alt={`Reference ${idx + 1}`}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 8, border: '1px solid #DFD9EA' }}
                          />
                          <button
                            type="button"
                            onClick={() => setReferenceImages((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label="Remove uploaded image"
                            style={{
                              position: 'absolute',
                              top: -6,
                              right: -6,
                              width: 20,
                              height: 20,
                              borderRadius: '50%',
                              background: '#3A1E58',
                              color: '#FFFFFF',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <CloseIcon size={11} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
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

                <div className="num" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '16px 0', fontSize: 20, fontWeight: 700 }}>
                  <span>Total Payable:</span>
                  <span style={{ color: '#3A1E58' }}>₹{totalAmount.toLocaleString('en-IN')}</span>
                </div>

                {/* Payment Method Selection */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: paymentMethod === 'razorpay' ? '1.5px solid #5B2E8A' : '1px solid var(--border)',
                      background: paymentMethod === 'razorpay' ? '#F5F2FB' : '#FFFFFF',
                      cursor: 'pointer',
                      fontSize: 13,
                    }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'razorpay'}
                      onChange={() => setPaymentMethod('razorpay')}
                      style={{ accentColor: '#5B2E8A' }}
                    />
                    <div style={{ flex: 1 }}>
                      <strong style={{ color: '#3A1E58', display: 'block' }}>Pay Online via Razorpay</strong>
                      <span style={{ fontSize: 11, color: '#61636D' }}>UPI, Cards, Netbanking &middot; Instant Confirmation Email</span>
                    </div>
                    <span style={{ color: '#166534', display: 'inline-flex' }}><CheckIcon size={14} /></span>
                  </label>

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: 10,
                      border: paymentMethod === 'cod' ? '1.5px solid #5B2E8A' : '1px solid var(--border)',
                      background: paymentMethod === 'cod' ? '#F5F2FB' : '#FFFFFF',
                      cursor: 'pointer',
                      fontSize: 13,
                    }}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      style={{ accentColor: '#5B2E8A' }}
                    />
                    <div style={{ flex: 1 }}>
                      <strong style={{ color: '#141726', display: 'block' }}>Pay After Fitting / Cash on Delivery</strong>
                      <span style={{ fontSize: 11, color: '#61636D' }}>Settle after measurement or trial completion</span>
                    </div>
                  </label>
                </div>

                {error && (
                  <div style={{ background: 'var(--danger-bg)', color: 'var(--danger)', padding: 10, borderRadius: 8, fontSize: 13, marginBottom: 12 }}>
                    {error}
                  </div>
                )}

                {checkoutStatus && (
                  <div style={{ color: '#5B2E8A', fontSize: 12.5, fontWeight: 600, marginBottom: 10, textAlign: 'center' }}>
                    {checkoutStatus}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting || uploadingRef}
                  className="btn btn-primary btn-lg"
                  style={{ width: '100%' }}
                >
                  {submitting
                    ? checkoutStatus || 'Processing...'
                    : paymentMethod === 'razorpay'
                    ? `Pay ₹${totalAmount.toLocaleString('en-IN')} with Razorpay`
                    : 'Confirm & Place Custom Order'}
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
