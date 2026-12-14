import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LocationContext = createContext(null);

// Curated highlighted towns & cities — Champaran / Bihar local hubs featured right up top
export const FEATURED_LOCAL_HUBS = [
  { city: 'Bettiah', area: 'Meena Bazar · West Champaran', state: 'Bihar', pincode: '845438', lat: 26.8027, lng: 84.515, featuredLocal: true },
  { city: 'Kumarbagh', area: 'Station Road · West Champaran', state: 'Bihar', pincode: '845450', lat: 26.826, lng: 84.5335, featuredLocal: true },
  { city: 'Chanpatiya', area: 'Main Bazar · West Champaran', state: 'Bihar', pincode: '845449', lat: 26.9425, lng: 84.5396, featuredLocal: true },
  { city: 'Narkatiaganj', area: 'Hardia Chowk · West Champaran', state: 'Bihar', pincode: '845455', lat: 27.0954, lng: 84.4671, featuredLocal: true },
  { city: 'Bagaha', area: 'Station Bazar · West Champaran', state: 'Bihar', pincode: '845101', lat: 27.0991, lng: 84.0884, featuredLocal: true },
  { city: 'Motihari', area: 'Chandmari · East Champaran', state: 'Bihar', pincode: '845401', lat: 26.647, lng: 84.9189, featuredLocal: true },
  { city: 'Muzaffarpur', area: 'Mithanpura · Bihar', state: 'Bihar', pincode: '842002', lat: 26.1209, lng: 85.3647, featuredLocal: true },
  { city: 'Patna', area: 'Boring Road', state: 'Bihar', pincode: '800001', lat: 25.6122, lng: 85.1185, featuredLocal: true },
  { city: 'Bhagalpur', area: 'Sujaganj', state: 'Bihar', pincode: '812001', lat: 25.2425, lng: 86.9842, featuredLocal: false },
  { city: 'Ranchi', area: 'Main Road', state: 'Jharkhand', pincode: '834001', lat: 23.3569, lng: 85.324, featuredLocal: false },
  { city: 'New Delhi', area: 'Connaught Place', state: 'Delhi', pincode: '110001', lat: 28.6315, lng: 77.2167, featuredLocal: false },
  { city: 'Mumbai', area: 'Bandra West', state: 'Maharashtra', pincode: '400050', lat: 19.0596, lng: 72.8295, featuredLocal: false },
  { city: 'Bengaluru', area: 'Indiranagar', state: 'Karnataka', pincode: '560038', lat: 12.9784, lng: 77.6408, featuredLocal: false },
];

export const PRESET_CITIES = FEATURED_LOCAL_HUBS;

const STORAGE_KEY = 'tc_user_geo_v2';

async function reverseGeocode(lat, lng) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(lat)}&lon=${encodeURIComponent(lng)}&zoom=14`,
      { signal: controller.signal, headers: { Accept: 'application/json' } }
    );
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    const addr = data?.address || {};
    const city =
      addr.city ||
      addr.town ||
      addr.state_district ||
      addr.county ||
      addr.village ||
      '';
    const area =
      addr.suburb ||
      addr.neighbourhood ||
      addr.residential ||
      addr.road ||
      city ||
      'Your Area';
    const state = addr.state || '';
    return { city: city || area, area, state };
  } catch {
    return null;
  }
}

export async function searchIndianLocations(queryText) {
  const q = String(queryText || '').trim();
  if (!q) return FEATURED_LOCAL_HUBS;

  const lower = q.toLowerCase();
  const localMatches = FEATURED_LOCAL_HUBS.filter(
    (p) =>
      p.city.toLowerCase().includes(lower) ||
      p.area.toLowerCase().includes(lower) ||
      p.state.toLowerCase().includes(lower) ||
      (p.pincode && p.pincode.includes(lower))
  );

  // Query live Nominatim for any Indian village, town, locality, or 6-digit PIN code
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3800);
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=in&addressdetails=1&limit=6&q=${encodeURIComponent(q)}`,
      { signal: controller.signal, headers: { Accept: 'application/json' } }
    );
    clearTimeout(timer);
    if (res.ok) {
      const items = await res.json();
      const remoteMatches = (items || []).map((item) => {
        const a = item.address || {};
        const town =
          a.village ||
          a.town ||
          a.city ||
          a.suburb ||
          a.county ||
          a.state_district ||
          item.name ||
          q;
        const areaName =
          a.suburb ||
          a.neighbourhood ||
          a.county ||
          a.state_district ||
          a.state ||
          'India';
        return {
          city: town,
          area: areaName !== town ? areaName : a.state || 'India',
          state: a.state || '',
          pincode: a.postcode || '',
          lat: parseFloat(item.lat),
          lng: parseFloat(item.lon),
          featuredLocal: false,
          fromRemote: true,
        };
      });

      const merged = [...localMatches];
      for (const r of remoteMatches) {
        if (!merged.some((m) => m.city.toLowerCase() === r.city.toLowerCase())) {
          merged.push(r);
        }
      }
      if (merged.length > 0) return merged;
    }
  } catch {
    // Graceful offline / rate-limit fallback
  }

  return localMatches;
}

export function LocationProvider({ children }) {
  const [status, setStatus] = useState('requesting'); // 'requesting' | 'granted' | 'denied' | 'manual' | 'unsupported'
  const [coords, setCoords] = useState(null);
  const [city, setCity] = useState('');
  const [area, setArea] = useState('');
  const [stateLabel, setStateLabel] = useState('');
  const [error, setError] = useState('');

  const persistLocation = useCallback((payload) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ ...payload, savedAt: Date.now() }));
    } catch {}
  }, []);

  const requestLocation = useCallback(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setStatus('unsupported');
      setError('Geolocation unavailable. Search or select your local town below.');
      return;
    }

    setStatus('requesting');
    setError('');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const nextCoords = {
          lat: Math.round(pos.coords.latitude * 100000) / 100000,
          lng: Math.round(pos.coords.longitude * 100000) / 100000,
        };
        setCoords(nextCoords);
        setStatus('granted');
        setError('');

        const place = await reverseGeocode(nextCoords.lat, nextCoords.lng);
        const resolvedCity = place?.city || 'Your Current Area';
        const resolvedArea = place?.area || 'Current Location';
        const resolvedState = place?.state || '';
        setCity(resolvedCity);
        setArea(resolvedArea);
        setStateLabel(resolvedState);
        persistLocation({
          status: 'granted',
          coords: nextCoords,
          city: resolvedCity,
          area: resolvedArea,
          stateLabel: resolvedState,
        });
      },
      (err) => {
        setStatus('denied');
        if (err?.code === 1) {
          setError('Location blocked — click Allow GPS or type any town (e.g. Bettiah, Kumarbagh, Chanpatiya).');
        } else {
          setError('GPS unavailable — type your town, area, or PIN code below.');
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 180000 }
    );
  }, [persistLocation]);

  const selectPresetCity = useCallback(
    (preset) => {
      if (!preset) return;
      const nextCoords =
        typeof preset.lat === 'number' && typeof preset.lng === 'number'
          ? { lat: preset.lat, lng: preset.lng }
          : { lat: 26.8027, lng: 84.515 }; // clean fallback if typed custom name without geocode result
      setCoords(nextCoords);
      setCity(preset.city);
      setArea(preset.area || preset.city);
      setStateLabel(preset.state || '');
      setStatus('manual');
      setError('');
      persistLocation({
        status: 'manual',
        coords: nextCoords,
        city: preset.city,
        area: preset.area || preset.city,
        stateLabel: preset.state || '',
      });
    },
    [persistLocation]
  );

  // Set ANY typed custom location name / pincode directly via Nominatim + fallback
  const setCustomTypedLocation = useCallback(
    async (rawInput) => {
      const clean = String(rawInput || '').trim();
      if (!clean) return null;
      const matches = await searchIndianLocations(clean);
      if (matches.length > 0 && Number.isFinite(matches[0].lat) && Number.isFinite(matches[0].lng)) {
        selectPresetCity(matches[0]);
        return matches[0];
      }
      const fallbackPlace = {
        city: clean,
        area: 'Custom Location',
        state: 'India',
        lat: 26.8027,
        lng: 84.515,
      };
      selectPresetCity(fallbackPlace);
      return fallbackPlace;
    },
    [selectPresetCity]
  );

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.coords?.lat && Date.now() - (parsed.savedAt || 0) < 30 * 60 * 1000) {
          setCoords(parsed.coords);
          setCity(parsed.city || '');
          setArea(parsed.area || '');
          setStateLabel(parsed.stateLabel || '');
          setStatus(parsed.status || 'granted');
          return;
        }
      }
    } catch {}

    requestLocation();
  }, [requestLocation]);

  return (
    <LocationContext.Provider
      value={{
        status,
        coords,
        city,
        area,
        stateLabel,
        error,
        requestLocation,
        selectPresetCity,
        setCustomTypedLocation,
        citiesList: FEATURED_LOCAL_HUBS,
      }}
    >
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationGeo() {
  const ctx = useContext(LocationContext);
  if (!ctx) {
    return {
      status: 'idle',
      coords: null,
      city: '',
      area: '',
      stateLabel: '',
      error: '',
      requestLocation: () => {},
      selectPresetCity: () => {},
      setCustomTypedLocation: async () => null,
      citiesList: FEATURED_LOCAL_HUBS,
    };
  }
  return ctx;
}
