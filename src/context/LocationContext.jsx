import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const LocationContext = createContext(null);

export const PRESET_CITIES = [
  { city: 'Patna', state: 'Bihar', area: 'Boring Road', lat: 25.6122, lng: 85.1185 },
  { city: 'New Delhi', state: 'Delhi', area: 'Connaught Place', lat: 28.6315, lng: 77.2167 },
  { city: 'Mumbai', state: 'Maharashtra', area: 'Bandra West', lat: 19.0596, lng: 72.8295 },
  { city: 'Bengaluru', state: 'Karnataka', area: 'Indiranagar', lat: 12.9784, lng: 77.6408 },
  { city: 'Bhagalpur', state: 'Bihar', area: 'Sujaganj', lat: 25.2425, lng: 86.9842 },
  { city: 'Ranchi', state: 'Jharkhand', area: 'Main Road', lat: 23.3569, lng: 85.324 },
];

const STORAGE_KEY = 'tc_user_geo_v1';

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

export function LocationProvider({ children }) {
  const [status, setStatus] = useState('requesting'); // 'requesting' | 'granted' | 'denied' | 'manual' | 'unsupported'
  const [coords, setCoords] = useState(null); // { lat, lng }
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
      setError('Geolocation is not supported on this browser. Choose your city below.');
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

        // Reverse geocode area/city asynchronously without blocking tailor fetch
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
          setError('Location permission blocked. Click "Allow Location" or choose your city to find tailors nearby.');
        } else {
          setError('Unable to detect GPS coordinates right now. Pick your city or retry.');
        }
      },
      { enableHighAccuracy: true, timeout: 8000, maximumAge: 180000 }
    );
  }, [persistLocation]);

  const selectPresetCity = useCallback(
    (preset) => {
      if (!preset) return;
      const nextCoords = { lat: preset.lat, lng: preset.lng };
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

  // Immediately prompt user for location access on initial site open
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
        citiesList: PRESET_CITIES,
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
      citiesList: PRESET_CITIES,
    };
  }
  return ctx;
}

