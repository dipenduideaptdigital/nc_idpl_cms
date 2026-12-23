import { useState } from 'react';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import MediaPickerModal from '../MediaPickerModal';
import ImageField from '../ImageField';

const PAGE_SIZE = 3;
const MAX_IMAGES = 30;
const controlClass = 'rounded-none border border-zinc-200 dark:border-zinc-700 p-2 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-blue-500/20 disabled:opacity-30 disabled:cursor-not-allowed transition-colors';

export default function ShowcaseGalleryEditor({ value, onChange }) {
  const images = Array.isArray(value) ? value.filter(url => typeof url === 'string' && url.trim()) : [];
  const [page, setPage] = useState(0);
  const [picker, setPicker] = useState(null);
  const cards = [...images.map((url, index) => ({ url, index })), { add: true }];
  const pageCount = Math.ceil(cards.length / PAGE_SIZE);
  const currentPage = Math.min(page, pageCount - 1);
  const start = currentPage * PAGE_SIZE;

  const selectImage = (url) => {
    if (!url || !picker || images.length >= MAX_IMAGES) return;
    onChange([...images, url]);
    setPage(Math.floor(images.length / PAGE_SIZE));
    setPicker(null);
  };

  const remove = (index) => {
    const next = images.filter((_, position) => position !== index);
    onChange(next);
    setPage(Math.min(currentPage, Math.ceil((next.length + 1) / PAGE_SIZE) - 1));
  };

  return (
    <div className="border-t border-zinc-200 dark:border-zinc-800 pt-6">
      <h4 className="font-semibold text-sm text-zinc-700 dark:text-zinc-300">Gallery images</h4>
      <p className="mt-1 mb-4 text-xs text-zinc-500 dark:text-zinc-400">Add up to {MAX_IMAGES} images. Browse three cards per page, with the Add image card at the end.</p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {cards.slice(start, start + PAGE_SIZE).map(({ url, index, add }) => add ? (
          <button key="add" type="button" disabled={images.length >= MAX_IMAGES} onClick={() => setPicker({ mode: 'add' })} className="flex aspect-square w-full flex-col items-center justify-center gap-3 rounded-none border border-zinc-200 dark:border-zinc-700 bg-transparent p-6 text-zinc-600 dark:text-zinc-300 hover:border-blue-500 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 hover:text-blue-600 transition-colors disabled:opacity-40 disabled:cursor-not-allowed">
            <Plus size={36} strokeWidth={1.5} />
            <span className="font-semibold">Add image</span>
            <span className="text-xs">{images.length >= MAX_IMAGES ? 'Gallery limit reached' : 'Choose or upload an image'}</span>
          </button>
        ) : (
            <div key={index} className="min-w-0">
              <ImageField value={url} variant="gallery" onChange={nextUrl => {
                if (!nextUrl) remove(index);
                else onChange(images.map((image, position) => position === index ? nextUrl : image));
              }} />
            </div>
          ))}
      </div>
      <nav aria-label="Gallery image pages" className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p aria-live="polite" className="text-xs text-zinc-500 dark:text-zinc-400">{images.length} images</p>
        <div className="flex items-center gap-2">
          <button type="button" aria-label="Previous gallery page" className={controlClass} disabled={currentPage === 0} onClick={() => setPage(currentPage - 1)}><ChevronLeft size={18} /></button>
          <label className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">Page
            <select aria-label="Gallery page" value={currentPage} onChange={event => setPage(Number(event.target.value))} className="rounded-none border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 p-2">
              {Array.from({ length: pageCount }, (_, index) => <option key={index} value={index}>{index + 1}</option>)}
            </select>
            of {pageCount}
          </label>
          <button type="button" aria-label="Next gallery page" className={controlClass} disabled={currentPage === pageCount - 1} onClick={() => setPage(currentPage + 1)}><ChevronRight size={18} /></button>
        </div>
      </nav>
      <MediaPickerModal isOpen={picker !== null} onClose={() => setPicker(null)} onSelect={selectImage} />
    </div>
  );
}
