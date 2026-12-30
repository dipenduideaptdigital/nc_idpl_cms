import React, { createContext, useContext, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Snowflake } from 'lucide-react';
import Snowfall from 'react-snowfall';
import { useSelector } from 'react-redux';
import apiClient from '../../api/client';

const ENDPOINT = '/cms/section/snowfall_settings';
const SnowfallContext = createContext(null);

export default function SnowfallProvider({ children }) {
  const isDarkMode = useSelector(
    (state) => state.theme.isDarkMode
  );
  const [enabled, setEnabled] = useState(null);
  const [loadError, setLoadError] = useState(false);
  const [saving, setSaving] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const controller = new AbortController();

    apiClient.get(ENDPOINT, {
      signal: controller.signal,
      timeout: 10000
    })
      .then(({ data }) => {
        if (!controller.signal.aborted) {
          setEnabled(data?.data?.content?.enabled === true);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReduceMotion(media.matches);

    handleChange();
    media.addEventListener('change', handleChange);
    return () => media.removeEventListener('change', handleChange);
  }, []);

  const toggleSnowfall = async () => {
    if (enabled === null || saving) return;

    const nextEnabled = !enabled;
    setSaving(true);

    try {
      await apiClient.put(ENDPOINT, {
        content: { enabled: nextEnabled }
      }, { timeout: 15000 });

      setEnabled(nextEnabled);
    } catch (error) {
      window.alert(
        error.response?.data?.message ||
        'Could not confirm the snowfall update. Refresh and try again.'
      );
      setEnabled(null);
      setLoadError(true);
    } finally {
      setSaving(false);
    }
  };

  return (
    <SnowfallContext.Provider value={{
      enabled, loadError, saving, toggleSnowfall
    }}>
      {children}

      {enabled === true && !reduceMotion && createPortal(
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            inset: 0,
            overflow: 'hidden',
            pointerEvents: 'none',
            zIndex: 120
          }}
        >
          <Snowfall
            color={isDarkMode ? '#bed5e3' : '#74A8D7'}
            snowflakeCount={48}
            radius={isDarkMode ? [0.7, 2] : [1.2, 2.8]}
            speed={[0.4, 1.1]}
            wind={[-0.3, 0.4]}
            style={{
              width: '100%',
              height: '100%',
              pointerEvents: 'none'
            }}
          />
        </div>,
        document.body
      )}
    </SnowfallContext.Provider>
  );
}

export function SnowfallToggle() {
  const snowfall = useContext(SnowfallContext);
  if (!snowfall) return null;

  const { enabled, loadError, saving, toggleSnowfall } = snowfall;
  const isOn = enabled === true;

  return (
    <button
      type="button"
      onClick={toggleSnowfall}
      disabled={enabled === null || saving}
      aria-pressed={isOn}
      aria-busy={saving}
      aria-label="Toggle site-wide snowfall"
      title={loadError
        ? 'Snowfall status unavailable. Refresh to retry.'
        : `Turn site-wide snowfall ${isOn ? 'off' : 'on'}`}
      className={`inline-flex shrink-0 items-center gap-1.5
        px-2.5 py-2 text-xs font-medium rounded-lg border
        transition-colors disabled:opacity-50 disabled:cursor-not-allowed
        ${isOn
          ? 'bg-blue-50 border-blue-200 text-blue-700 hover:bg-blue-100 dark:bg-blue-500/10 dark:border-blue-500/20 dark:text-blue-400'
          : 'bg-zinc-50 border-zinc-200 text-zinc-600 hover:bg-zinc-100 dark:bg-zinc-800 dark:border-zinc-700 dark:text-zinc-400'}`}
    >
      <Snowflake className={`w-4 h-4 ${saving ? 'animate-pulse' : ''}`} />
      <span className="hidden sm:inline">
        {saving ? 'Saving...' : loadError ? 'Unavailable' : enabled === null ? '...' : isOn ? 'On' : 'Off'}
      </span>
    </button>
  );
}