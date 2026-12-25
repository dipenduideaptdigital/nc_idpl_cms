import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Save,
  Loader2,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  ShoppingBag,
  Plus,
  Trash2,
  ArrowLeft,
} from 'lucide-react';
import apiClient from '../../api/client';
import ImageField from '../../components/admin/ImageField';
import { usePermission } from '../../hooks/usePermission';
import {
  DEFAULT_SHOP_COMING_SOON,
  SHOP_COMING_SOON_KEY,
  normalizeShopComingSoon,
} from '../../config/shopComingSoon';
import defaultAquascape from '../../assets/shop/aquascape.png';

const inputClass =
  'w-full px-4 py-2.5 border border-zinc-200 dark:border-zinc-700 rounded-xl bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all text-sm';

const labelClass =
  'block text-sm font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5';

const Field = ({
  id,
  label,
  value,
  onChange,
  multiline = false,
  maxLength = 150,
  placeholder = '',
  helpText,
}) => (
  <div>
    <label htmlFor={id} className={labelClass}>
      {label}
    </label>
    {multiline ? (
      <textarea
        id={id}
        rows={3}
        className={`${inputClass} resize-y`}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        placeholder={placeholder}
      />
    ) : (
      <input
        id={id}
        type="text"
        className={inputClass}
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        placeholder={placeholder}
      />
    )}
    {helpText && (
      <p className="mt-1.5 text-xs text-zinc-500 dark:text-zinc-400">
        {helpText}
      </p>
    )}
  </div>
);

const SectionCard = ({ title, description, headerRight, children }) => (
  <section className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-6 shadow-sm space-y-4">
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-zinc-100 dark:border-zinc-800 pb-3">
      <div>
        <h2 className="font-bold text-lg text-zinc-900 dark:text-zinc-100">
          {title}
        </h2>
        {description && (
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            {description}
          </p>
        )}
      </div>
      {headerRight}
    </div>
    {children}
  </section>
);

export default function ShopComingSoonCustomization() {
  const { hasPermission } = usePermission();
  const allowed = hasPermission('page.edit');

  const [data, setData] = useState(DEFAULT_SHOP_COMING_SOON);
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

    apiClient
      .get(`/cms/section/${SHOP_COMING_SOON_KEY}`, { signal: controller.signal })
      .then((res) => {
        if (!controller.signal.aborted) {
          setData(normalizeShopComingSoon(res.data?.data?.content));
        }
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        setLoadFailed(true);
        setMessage({
          error: true,
          text:
            error.response?.data?.message ||
            'Could not load Store Coming Soon settings. Please retry.',
        });
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [allowed, attempt]);

  const updateField = (key, value) => {
    setData((prev) => ({ ...prev, [key]: value }));
    setMessage(null);
  };

  const handleItemChange = (index, value) => {
    setData((prev) => {
      const nextItems = [...prev.footerItems];
      nextItems[index] = value;
      return { ...prev, footerItems: nextItems };
    });
    setMessage(null);
  };

  const handleAddItem = () => {
    if (data.footerItems.length >= 10) return;
    setData((prev) => ({
      ...prev,
      footerItems: [...prev.footerItems, ''],
    }));
    setMessage(null);
  };

  const handleRemoveItem = (index) => {
    setData((prev) => ({
      ...prev,
      footerItems: prev.footerItems.filter((_, i) => i !== index),
    }));
    setMessage(null);
  };

  const handleSave = async (event) => {
    event.preventDefault();
    if (!allowed || loading || saving || loadFailed) return;

    setSaving(true);
    setMessage(null);

    const payload = {
      ...data,
      footerItems: data.footerItems.map((item) => item.trim()).filter(Boolean),
    };

    try {
      const response = await apiClient.put(
        `/cms/section/${SHOP_COMING_SOON_KEY}`,
        { content: payload }
      );
      setData(normalizeShopComingSoon(response.data?.data?.content || payload));
      setMessage({
        error: false,
        text: 'Store Coming Soon page updated successfully!',
      });
    } catch (error) {
      setMessage({
        error: true,
        text:
          error.response?.data?.message ||
          'Could not save Store Coming Soon settings.',
      });
    } finally {
      setSaving(false);
    }
  };

  if (!allowed) {
    return (
      <p role="alert" className="p-6 text-sm text-zinc-500 dark:text-zinc-400">
        You do not have permission to edit the Store Coming Soon page.
      </p>
    );
  }

  const disabled = loading || saving || loadFailed;
  const previewImage =
    data.image === null
      ? new URL(defaultAquascape, window.location.origin).href
      : data.image;

  return (
    <form
      onSubmit={handleSave}
      className="space-y-6 pb-16 text-zinc-900 dark:text-zinc-100 transition-colors duration-300"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
        <div>
          <Link
            to="/admin/pages"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-500 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 mb-2 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Pages
          </Link>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight flex items-center gap-2.5">
            <ShoppingBag className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            Store Coming Soon
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            Control every section of the public store coming soon page (`/store`).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/store"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 px-4 py-2.5 text-sm font-medium hover:bg-zinc-50 dark:hover:bg-blue-500/20 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Page
          </Link>

          <button
            type="submit"
            disabled={disabled}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? 'Saving...' : 'Save'}
          </button>
        </div>
      </header>

      {message && (
        <div
          role={message.error ? 'alert' : 'status'}
          className={`flex items-center gap-3 rounded-xl border p-4 text-sm font-medium ${
            message.error
              ? 'border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-400'
              : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-400'
          }`}
        >
          {message.error ? (
            <AlertCircle className="w-5 h-5 shrink-0" />
          ) : (
            <CheckCircle className="w-5 h-5 shrink-0" />
          )}
          <span>{message.text}</span>
          {loadFailed && (
            <button
              type="button"
              onClick={() => setAttempt((prev) => prev + 1)}
              className="ml-auto underline font-semibold"
            >
              Retry
            </button>
          )}
        </div>
      )}

      {loading && (
        <div className="flex h-48 items-center justify-center rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900">
          <Loader2 className="w-8 h-8 animate-spin text-blue-600 dark:text-blue-400" />
        </div>
      )}

      {!loading && !loadFailed && (
        <fieldset disabled={disabled} className="space-y-6 disabled:opacity-60">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
            <div className="space-y-6">
              <SectionCard
                title="Hero Copy & Heading"
                description="Main headline and introductory copy shown on the left side."
              >
                <Field
                  id="shop-eyebrow"
                  label="Eyebrow Label"
                  value={data.eyebrow}
                  onChange={(value) => updateField('eyebrow', value)}
                  maxLength={100}
                  placeholder="Store / Coming soon"
                  helpText="Leave blank to hide the uppercase label displayed below the action buttons."
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    id="shop-heading-1"
                    label="Heading Line 1"
                    value={data.headingLine1}
                    onChange={(value) => updateField('headingLine1', value)}
                    maxLength={150}
                    placeholder="Good things"
                  />
                  <Field
                    id="shop-heading-accent"
                    label="Highlighted Line (Green)"
                    value={data.headingAccent}
                    onChange={(value) => updateField('headingAccent', value)}
                    maxLength={150}
                    placeholder="Grow Slowly."
                  />
                </div>

                <Field
                  id="shop-description"
                  label="Description"
                  multiline
                  value={data.description}
                  onChange={(value) => updateField('description', value)}
                  maxLength={500}
                  placeholder="Our online store is on its way. Bring a little more nature into your space, soon."
                />
              </SectionCard>

              <SectionCard
                title="Action Buttons"
                description="Primary CTA button and secondary link below the hero text."
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field
                    id="shop-primary-text"
                    label="Primary Button Text"
                    value={data.primaryButtonText}
                    onChange={(value) => updateField('primaryButtonText', value)}
                    maxLength={80}
                    placeholder="Explore NatureCube"
                    helpText="Leave blank to hide the primary button."
                  />
                  <Field
                    id="shop-primary-link"
                    label="Primary Button Link"
                    value={data.primaryButtonLink}
                    onChange={(value) => updateField('primaryButtonLink', value)}
                    maxLength={500}
                    placeholder="/ or https://..."
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                  <Field
                    id="shop-secondary-text"
                    label="Secondary Link Text"
                    value={data.secondaryButtonText}
                    onChange={(value) => updateField('secondaryButtonText', value)}
                    maxLength={80}
                    placeholder="Get in touch"
                    helpText="Leave blank to hide the secondary link."
                  />
                  <Field
                    id="shop-secondary-link"
                    label="Secondary Link URL"
                    value={data.secondaryButtonLink}
                    onChange={(value) => updateField('secondaryButtonLink', value)}
                    maxLength={500}
                    placeholder="/contact or https://..."
                  />
                </div>
              </SectionCard>
            </div>

            <div className="space-y-6">
              <SectionCard
                title="Showcase Artwork & Background"
                description="Featured product artwork and optional full-width section background image."
              >
                <div className={saving ? 'pointer-events-none' : ''}>
                  <span className={labelClass}>Featured Image</span>
                  <ImageField
                    value={previewImage}
                    onChange={(value) => updateField('image', value)}
                  />
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs">
                    {data.image !== '' && (
                      <button
                        type="button"
                        onClick={() => updateField('image', '')}
                        className="font-medium text-red-600 dark:text-red-400 underline underline-offset-4"
                      >
                        Remove image
                      </button>
                    )}
                    <span className="text-zinc-500 dark:text-zinc-400">
                      Transparent or clean white/light background works best.
                    </span>
                  </div>
                </div>

                <Field
                  id="shop-image-alt"
                  label="Image Alt Text"
                  value={data.imageAlt}
                  onChange={(value) => updateField('imageAlt', value)}
                  maxLength={300}
                  placeholder="Describe the artwork for accessibility"
                />

                <div className={`pt-4 border-t border-zinc-100 dark:border-zinc-800 ${saving ? 'pointer-events-none' : ''}`}>
                  <span className={labelClass}>Section Background Image</span>
                  <ImageField
                    value={data.backgroundImage || ''}
                    onChange={(value) => updateField('backgroundImage', value)}
                  />
                  <div className="mt-2 flex flex-wrap items-center gap-4 text-xs">
                    {data.backgroundImage && (
                      <button
                        type="button"
                        onClick={() => updateField('backgroundImage', '')}
                        className="font-medium text-red-600 dark:text-red-400 underline underline-offset-4"
                      >
                        Remove background image
                      </button>
                    )}
                    <span className="text-zinc-500 dark:text-zinc-400">
                      Optional subtle texture or full-bleed background behind the store section.
                    </span>
                  </div>
                </div>
              </SectionCard>

              <SectionCard
                title="Bottom Bar & Collections"
                description="Footer strip showing the tagline and upcoming store categories."
                headerRight={
                  <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-medium text-zinc-700 dark:text-zinc-300 select-none">
                    <input
                      type="checkbox"
                      checked={data.isFooterVisible}
                      onChange={(e) =>
                        updateField('isFooterVisible', e.target.checked)
                      }
                      className="h-4 w-4 rounded border-zinc-300 text-blue-600 focus:ring-blue-500"
                    />
                    Show bottom bar
                  </label>
                }
              >
                <Field
                  id="shop-footer-tagline"
                  label="Bottom Left Tagline"
                  value={data.footerTagline}
                  onChange={(value) => updateField('footerTagline', value)}
                  maxLength={150}
                  placeholder="Nature, closer than ever."
                />

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">
                      Collection Highlights ({data.footerItems.length}/10)
                    </span>
                    <button
                      type="button"
                      onClick={handleAddItem}
                      disabled={data.footerItems.length >= 10}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-zinc-50 dark:bg-zinc-800 px-3 py-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-blue-500/20 transition-colors disabled:opacity-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add Item
                    </button>
                  </div>

                  {data.footerItems.length === 0 ? (
                    <p className="rounded-xl border border-dashed border-zinc-200 dark:border-zinc-800 p-4 text-center text-xs text-zinc-500 dark:text-zinc-400">
                      No collection items added. Click &quot;Add Item&quot; to display store categories.
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {data.footerItems.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <input
                            type="text"
                            aria-label={`Collection item ${idx + 1}`}
                            value={item}
                            maxLength={80}
                            onChange={(e) => handleItemChange(idx, e.target.value)}
                            placeholder={`Category ${idx + 1}`}
                            className={inputClass}
                          />
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(idx)}
                            aria-label={`Remove collection item ${idx + 1}`}
                            className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-red-600 hover:border-red-200 dark:hover:border-red-900/50 transition-colors shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </SectionCard>
            </div>
          </div>

          <SectionCard
            title="SEO Settings"
            description="Browser tab title and meta description for the Store Coming Soon page."
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <Field
                id="shop-seo-title"
                label="SEO Page Title"
                value={data.seoTitle}
                onChange={(value) => updateField('seoTitle', value)}
                maxLength={150}
                placeholder="Store — Coming Soon"
              />
              <Field
                id="shop-seo-description"
                label="SEO Meta Description"
                multiline
                value={data.seoDescription}
                onChange={(value) => updateField('seoDescription', value)}
                maxLength={500}
                placeholder="Good things take root. The NatureCube online store is growing..."
              />
            </div>
          </SectionCard>
        </fieldset>
      )}
    </form>
  );
}
