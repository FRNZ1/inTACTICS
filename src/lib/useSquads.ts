import { useEffect, useState } from 'react';
import { ADMIN_EVENT } from './firebase';
import { onSquadsChange, squadCloudState } from './squadCloud';

/** Re-renders whenever squads, messages or plans change, here or on another device. The number goes up each time. */
export function useSquads() {
  const [version, setVersion] = useState(0);
  useEffect(() => {
    const refresh = () => setVersion(v => v + 1);
    const stop = onSquadsChange(refresh);
    // Changes made in another tab of this browser.
    window.addEventListener('storage', refresh);
    window.addEventListener(ADMIN_EVENT, refresh);
    return () => {
      stop();
      window.removeEventListener('storage', refresh);
      window.removeEventListener(ADMIN_EVENT, refresh);
    };
  }, []);
  return { version, cloudState: squadCloudState() };
}
