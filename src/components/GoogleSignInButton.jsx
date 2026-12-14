import { useEffect, useRef, useState } from 'react';
import { getPublicConfig } from '../api/endpoints';
import { useAuth } from '../context/AuthContext';

export default function GoogleSignInButton({ role = 'customer', onSuccess, onError }) {
  const { loginWithGoogle } = useAuth();
  const btnContainerRef = useRef(null);
  const [clientId, setClientId] = useState(import.meta.env.VITE_GOOGLE_CLIENT_ID || '');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (clientId) return;
    getPublicConfig()
      .then((res) => {
        if (res.data?.googleClientId) setClientId(res.data.googleClientId);
      })
      .catch(() => {});
  }, [clientId]);

  useEffect(() => {
    if (!clientId || !btnContainerRef.current) return undefined;

    let timer = null;
    const renderGoogleBtn = () => {
      const gsi = window.google?.accounts?.id;
      if (!gsi || !btnContainerRef.current) return false;

      btnContainerRef.current.innerHTML = '';
      gsi.initialize({
        client_id: clientId,
        callback: async (response) => {
          if (!response?.credential) return;
          setBusy(true);
          try {
            const user = await loginWithGoogle({ credential: response.credential, role });
            if (onSuccess) onSuccess(user);
          } catch (err) {
            if (onError) {
              onError(err.response?.data?.message || 'Google sign-in failed. Please try email login.');
            }
          } finally {
            setBusy(false);
          }
        },
      });

      gsi.renderButton(btnContainerRef.current, {
        theme: 'outline',
        size: 'large',
        shape: 'pill',
        text: 'continue_with',
        width: btnContainerRef.current.offsetWidth || 360,
      });
      return true;
    };

    if (!renderGoogleBtn()) {
      let attempts = 0;
      timer = setInterval(() => {
        attempts += 1;
        if (renderGoogleBtn() || attempts > 30) {
          clearInterval(timer);
        }
      }, 250);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [clientId, role, loginWithGoogle, onSuccess, onError]);

  if (!clientId) return null;

  return (
    <div style={{ width: '100%' }}>
      <div
        ref={btnContainerRef}
        style={{
          minHeight: 42,
          display: 'flex',
          justifyContent: 'center',
          opacity: busy ? 0.65 : 1,
          pointerEvents: busy ? 'none' : 'auto',
        }}
      />
      {busy && (
        <div style={{ textAlign: 'center', fontSize: 12, color: '#DC2626', marginTop: 6, fontWeight: 600 }}>
          Signing in with Google…
        </div>
      )}
    </div>
  );
}
