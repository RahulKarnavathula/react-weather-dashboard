import { useEffect, useState } from 'react';

interface GeoState {
  coords: { lat: number; lon: number } | null;
  error: string | null;
  loading: boolean;
}

export function useGeolocation(): GeoState {
  const [state, setState] = useState<GeoState>({ coords: null, error: null, loading: true });

  useEffect(() => {
    if (!navigator.geolocation) {
      setState({ coords: null, error: 'Geolocation not supported', loading: false });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => setState({ coords: { lat: pos.coords.latitude, lon: pos.coords.longitude }, error: null, loading: false }),
      (err) => setState({ coords: null, error: err.message, loading: false }),
      { timeout: 8000 }
    );
  }, []);

  return state;
}
