import { useState, useEffect, useRef } from 'react';
import { useLocationGeo, searchIndianLocations, FEATURED_LOCAL_HUBS } from '../context/LocationContext';
import { MapPinIcon, SearchIcon, CloseIcon } from './Icons';

export default function LocationPickerBar({ tailorsCount = 0, onLocationApplied, embedded = false }) {
  const {
    status: geoStatus,
    coords: geoCoords,
    city: geoCity,
    area: geoArea,
    requestLocation,
    selectPresetCity,
    setCustomTypedLocation,
  } = useLocationGeo();

  const [pickerOpen, setPickerOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [searching, setSearching] = useState(false);
  const inputRef = useRef(null);

  const locationDisplay =
    geoArea && geoCity && !geoCity.toLowerCase().includes(geoArea.toLowerCase())
      ? `${geoArea}, ${geoCity}`
      : geoCity || geoArea || 'Your Area';

  useEffect(() => {
    if (!pickerOpen) return undefined;
    setTimeout(() => inputRef.current?.focus(), 60);
    const trimmed = query.trim();
    if (!trimmed) {
      setSuggestions([]);
      setSearching(false);
      return undefined;
    }

    let cancelled = false;
    setSearching(true);
    const t = setTimeout(async () => {
      const res = await searchIndianLocations(trimmed);
      if (!cancelled) {
        setSuggestions(res || []);
        setSearching(false);
      }
    }, 300);

    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [pickerOpen, query]);

  const handleChoosePlace = (place) => {
    selectPresetCity(place);
    setPickerOpen(false);
    setQuery('');
    if (onLocationApplied) onLocationApplied(place);
  };

  const handleSubmitTyped = async (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    setSearching(true);
    const chosen = await setCustomTypedLocation(trimmed);
    setSearching(false);
    setPickerOpen(false);
    setQuery('');
    if (onLocationApplied && chosen) onLocationApplied(chosen);
  };

  const localHubs = FEATURED_LOCAL_HUBS.filter((p) => p.featuredLocal);
  const otherCities = FEATURED_LOCAL_HUBS.filter((p) => !p.featuredLocal);

  return (
    <div
      className={embedded ? '' : 'ct-loc-bar'}
      style={{
        position: 'relative',
        zIndex: 40,
        ...(embedded
          ? {
              background: '#FFFFFF',
              border: '1px solid #FECACA',
              borderRadius: 12,
              padding: '12px 16px',
              marginBottom: 14,
              boxShadow: '0 4px 14px -6px rgba(153, 27, 27, 0.12)',
            }
          : {}),
      }}
    >
      <div className={embedded ? 'ct-loc-inner' : 'container-page ct-loc-inner'}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
          <span
            style={{
              width: 30,
              height: 30,
              borderRadius: '50%',
              background: geoStatus === 'granted' ? '#DCFCE7' : '#FFFFFF',
              color: geoStatus === 'granted' ? '#166534' : '#DC2626',
              border: '1px solid #FECACA',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            <MapPinIcon size={15} />
          </span>

          <div style={{ fontSize: 13, color: '#141726', minWidth: 0 }}>
            {geoStatus === 'requesting' ? (
              <span>
                <strong>Detecting your GPS location...</strong>{' '}
                <span className="hide-mobile" style={{ color: '#4B566B' }}>
                  or pick/type towns like Bettiah, Kumarbagh, Chanpatiya.
                </span>
              </span>
            ) : geoStatus === 'granted' || geoStatus === 'manual' ? (
              <span>
                Showing tailors around <strong>{locationDisplay}</strong>
                {geoCoords && (
                  <span className="num" style={{ color: '#61636D', fontSize: 12, marginLeft: 8 }}>
                    ({tailorsCount} masters ready)
                  </span>
                )}
              </span>
            ) : (
              <span>
                <strong>Location off:</strong>{' '}
                <span style={{ color: '#4B566B' }}>Allow GPS or type any city, town or PIN (e.g. Bettiah, Kumarbagh).</span>
              </span>
            )}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', flexShrink: 0 }}>
          <button
            type="button"
            onClick={requestLocation}
            className="olx-chip"
            style={{
              background: geoStatus === 'granted' ? '#FFFFFF' : '#DC2626',
              color: geoStatus === 'granted' ? '#991B1B' : '#FFFFFF',
              borderColor: '#DC2626',
              padding: '5px 12px',
              fontSize: 12,
            }}
          >
            {geoStatus === 'granted' ? '↻ Refresh GPS' : 'Allow GPS'}
          </button>

          <button
            type="button"
            onClick={() => setPickerOpen((v) => !v)}
            className="olx-chip"
            style={{
              background: '#FFFFFF',
              color: '#991B1B',
              borderColor: '#FECACA',
              padding: '5px 12px',
              fontSize: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              maxWidth: 230,
            }}
          >
            <SearchIcon size={13} />
            <span style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {geoCity ? `${geoCity} ▾` : 'Type / Select Location ▾'}
            </span>
          </button>
        </div>
      </div>

      {/* Expandable Custom Location Search & Champaran / Local Hub Highlights Panel */}
      {pickerOpen && (
        <div className={embedded ? '' : 'container-page'} style={{ marginTop: 10 }}>
          <div
            className="card"
            style={{
              padding: 18,
              borderRadius: 12,
              border: '1.5px solid #FCA5A5',
              background: '#FFFFFF',
              boxShadow: '0 16px 36px -10px rgba(153, 27, 27, 0.18)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <strong style={{ fontSize: 14, color: '#991B1B' }}>
                Enter Any City, Town, Village or PIN Code in India
              </strong>
              <button
                type="button"
                onClick={() => setPickerOpen(false)}
                aria-label="Close location picker"
                style={{ color: '#4B566B', padding: 4, display: 'inline-flex' }}
              >
                <CloseIcon size={16} />
              </button>
            </div>

            <form onSubmit={handleSubmitTyped} style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type location: Bettiah, Kumarbagh, Chanpatiya, Motihari, 845438..."
                style={{
                  flex: 1,
                  minWidth: 220,
                  height: 40,
                  padding: '0 14px',
                  borderRadius: 9999,
                  border: '1px solid #E5E7EB',
                  fontSize: 13.5,
                  color: '#141726',
                }}
              />
              <button type="submit" disabled={searching || !query.trim()} className="btn btn-primary btn-sm" style={{ height: 40, paddingInline: 20 }}>
                {searching ? 'Searching...' : 'Apply Location'}
              </button>
            </form>

            {/* Live Search Results when user types */}
            {query.trim().length > 0 && (
              <div style={{ marginBottom: 14, paddingBottom: 12, borderBottom: '1px solid #F3F4F6' }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: '#4B566B', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>
                  {searching ? 'Finding matching locations across India...' : `Matching Places (${suggestions.length})`}
                </div>
                {suggestions.length === 0 && !searching ? (
                  <button
                    type="button"
                    onClick={handleSubmitTyped}
                    style={{
                      padding: '8px 14px',
                      borderRadius: 8,
                      border: '1px dashed #DC2626',
                      background: '#FEF2F2',
                      color: '#991B1B',
                      fontSize: 12.5,
                      fontWeight: 600,
                    }}
                  >
                    Use custom location &ldquo;{query.trim()}&rdquo; &rsaquo;
                  </button>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                    {suggestions.map((item, idx) => (
                      <button
                        key={`${item.city}-${idx}`}
                        type="button"
                        onClick={() => handleChoosePlace(item)}
                        style={{
                          padding: '7px 12px',
                          borderRadius: 8,
                          border: '1px solid #FECACA',
                          background: '#FEF2F2',
                          color: '#991B1B',
                          fontSize: 12.5,
                          fontWeight: 600,
                          textAlign: 'left',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                        }}
                      >
                        <MapPinIcon size={13} />
                        <span>
                          {item.city}
                          {item.area ? ` — ${item.area}` : ''}
                          {item.pincode ? ` (${item.pincode})` : ''}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Highlighted West Champaran & Bihar Local Hubs */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#991B1B', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 8 }}>
                Featured Local Towns &amp; Champaran Hubs
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {localHubs.map((hub) => {
                  const isActive = geoCity?.toLowerCase() === hub.city.toLowerCase();
                  return (
                    <button
                      key={hub.city}
                      type="button"
                      onClick={() => handleChoosePlace(hub)}
                      className="olx-chip"
                      style={{
                        background: isActive ? '#DC2626' : '#FEF2F2',
                        color: isActive ? '#FFFFFF' : '#991B1B',
                        borderColor: isActive ? '#DC2626' : '#FCA5A5',
                        fontWeight: 700,
                        padding: '6px 13px',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 5,
                      }}
                    >
                      <MapPinIcon size={12} />
                      <span>{hub.city}</span>
                      <span style={{ fontSize: 10.5, fontWeight: 500, opacity: 0.85 }}>
                        ({hub.pincode})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Other Major Indian Cities */}
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: '#61636D', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                Metro &amp; Regional Centers
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {otherCities.map((c) => {
                  const isActive = geoCity?.toLowerCase() === c.city.toLowerCase();
                  return (
                    <button
                      key={c.city}
                      type="button"
                      onClick={() => handleChoosePlace(c)}
                      className="olx-chip"
                      style={{
                        background: isActive ? '#991B1B' : '#FFFFFF',
                        color: isActive ? '#FFFFFF' : '#141726',
                        borderColor: isActive ? '#991B1B' : '#E5E7EB',
                      }}
                    >
                      {c.city}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
