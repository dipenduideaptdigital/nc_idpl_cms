import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Save, Loader2 } from 'lucide-react';
import apiClient from '../../../api/client';
import ImageField from '../../../components/admin/ImageField';
import { usePermission } from '../../../hooks/usePermission';
import { DEFAULT_KNOWLEDGE_PAGE, KNOWLEDGE_PAGE_KEY, normalizeKnowledgePage } from '../../../config/knowledgePage';
import defaultHero from '../../../assets/nc_home/trunk.png';

export default function KnowledgeSettings() {
  const { hasPermission } = usePermission();
  const allowed = hasPermission('page.edit');
  const [data, setData] = useState(DEFAULT_KNOWLEDGE_PAGE);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [loadFailed, setLoadFailed] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [message, setMessage] = useState(null);

  useEffect(() => {
    if (!allowed) return;
    const controller = new AbortController();
    setLoading(true);
    setLoadFailed(false);
    setMessage(null);
    apiClient.get(`/cms/section/${KNOWLEDGE_PAGE_KEY}`, { signal: controller.signal })
      .then(res => {
        if (!controller.signal.aborted) setData(normalizeKnowledgePage(res.data?.data?.content));
      })
      .catch(error => {
        if (controller.signal.aborted) return;
        setLoadFailed(true);
        setMessage({ error: true, text: error.response?.data?.message || 'Could not load Knowledge settings. Please retry.' });
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [allowed, attempt]);

  const change = (key, value) => {
    setData(previous => ({ ...previous, [key]: value }));
    setMessage(null);
  };

  const save = async (event) => {
    event.preventDefault();
    if (!allowed || loading || saving || loadFailed) return;
    setSaving(true);
    setMessage(null);
    try {
      const response = await apiClient.put(`/cms/section/${KNOWLEDGE_PAGE_KEY}`, { content: data });
      setData(normalizeKnowledgePage(response.data?.data?.content));
      setMessage({ error: false, text: 'Knowledge page updated successfully.' });
    } catch (error) {
      setMessage({ error: true, text: error.response?.data?.message || 'Could not save Knowledge settings.' });
    } finally {
      setSaving(false);
    }
  };

  if (!allowed) return <p role="alert" className="p-6 text-zinc-500">You do not have permission to edit the Knowledge page.</p>;
  const disabled = loading || saving || loadFailed;
  const previewImage = data.backgroundImage === null
    ? new URL(defaultHero, window.location.origin).href : data.backgroundImage;

  return (
    <form onSubmit={save} className="space-y-6 pb-10 text-zinc-900 dark:text-zinc-100">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold">Knowledge</h1>
          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">Manage the heading and background image on the Knowledge page.</p>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/knowledge" target="_blank" rel="noopener noreferrer" className="rounded-xl border border-zinc-300 dark:border-zinc-700 px-4 py-2.5 text-sm">View page</Link>
          <button type="submit" disabled={disabled} className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? 'Saving...' : 'Save changes'}
          </button>
        </div>
      </header>
      {message && <p role={message.error ? 'alert' : 'status'} className={`rounded-xl p-4 text-sm ${message.error ? 'bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-400' : 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400'}`}>
        {message.text}
        {loadFailed && <button type="button" onClick={() => setAttempt(value => value + 1)} className="ml-3 underline">Retry</button>}
      </p>}
      {loading && <p role="status" className="text-sm text-zinc-500">Loading Knowledge settings...</p>}
      {!loading && !loadFailed && (
        <fieldset disabled={disabled} className="space-y-6 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 disabled:opacity-60">
          <div>
            <label htmlFor="knowledge-heading" className="mb-2 block text-sm font-semibold">Banner heading</label>
            <input id="knowledge-heading" type="text" maxLength={150} value={data.heading} onChange={event => change('heading', event.target.value)} aria-describedby="knowledge-heading-help" className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:border-zinc-700 dark:bg-zinc-950" />
            <p id="knowledge-heading-help" className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Leave empty to remove the text from the banner.</p>
          </div>
          <div className={saving ? 'pointer-events-none' : ''}>
            <h2 className="mb-2 text-sm font-semibold">Background image</h2>
            <ImageField value={previewImage} onChange={value => change('backgroundImage', value)} />
            <p className="mt-2 text-xs text-zinc-500 dark:text-zinc-400">Choose an image from the media library, or remove it for a plain background.</p>
            {previewImage && <button type="button" onClick={() => change('backgroundImage', '')} className="mt-3 text-sm text-red-600 dark:text-red-400 underline underline-offset-4">Remove background image</button>}
          </div>
        </fieldset>
      )}
    </form>
  );
}
