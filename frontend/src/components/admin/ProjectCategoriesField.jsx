import { Plus, Trash2 } from 'lucide-react';
import { getProjectCategoryRows, PROJECTS_LISTING_DEFAULTS } from '../../utils/projectsPage';

export default function ProjectCategoriesField({ value = PROJECTS_LISTING_DEFAULTS.categories, onChange }) {
  const categories = getProjectCategoryRows(value);

  return (
    <div className="space-y-2 rounded-xl border border-zinc-200 bg-zinc-50 p-3">
      {categories.map((category, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="text"
            aria-label={`Category ${index + 1}`}
            placeholder="Category name"
            value={category}
            onChange={(event) => {
              const next = [...categories];
              next[index] = event.target.value;
              onChange(next);
            }}
            className="min-w-0 flex-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-emerald-700 focus:outline-none"
          />
          <button
            type="button"
            aria-label={category ? `Remove category ${category}` : `Remove category ${index + 1}`}
            onClick={() => onChange(categories.filter((_, rowIndex) => rowIndex !== index))}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-700 dark:hover:text-red-300 focus-visible:outline-2 focus-visible:outline-red-700"
          >
            <Trash2 size={16} aria-hidden="true" />
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...categories, ''])}
        className="inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm font-medium text-emerald-800 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-emerald-700"
      >
        <Plus size={16} aria-hidden="true" />
        Add category
      </button>
    </div>
  );
}
