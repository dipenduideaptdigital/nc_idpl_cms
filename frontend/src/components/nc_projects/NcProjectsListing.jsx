import { useEffect, useState } from 'react';
import { projectsApi } from '../../api/projects';
import { getProjectCategories, PROJECTS_LISTING_DEFAULTS } from '../../utils/projectsPage';
import NcProjectsSectionHeader from './NcProjectsSectionHeader';
import NcProjectsGrid from './NcProjectsGrid';

export default function NcProjectsListing({ data = PROJECTS_LISTING_DEFAULTS, preview = false }) {
  const [projects, setProjects] = useState([]);
  const [status, setStatus] = useState('loading');
  const [selectedCategory, setSelectedCategory] = useState(null);
  const settings = { ...PROJECTS_LISTING_DEFAULTS, ...data };
  const categories = getProjectCategories(settings.categories);
  const activeCategory = categories.includes(selectedCategory) ? selectedCategory : categories[0] || 'ALL';
  const visibleProjects = activeCategory === 'ALL'
    ? projects
    : projects.filter((project) => project.category?.trim().toUpperCase() === activeCategory);

  useEffect(() => {
    if (preview) return;
    let active = true;
    projectsApi.getAllPublicProjects()
      .then((items) => {
        if (!active) return;
        setProjects(items);
        setStatus('ready');
      })
      .catch(() => { if (active) setStatus('error'); });
    return () => { active = false; };
  }, [preview]);

  return (
    <>
      <NcProjectsSectionHeader
        title={settings.title}
        subHeadline={settings.subHeadline}
        description={settings.description}
        categories={categories}
        selectedCategory={activeCategory}
        onSelectCategory={setSelectedCategory}
      />
      {preview && <p className="pb-8 text-center text-zinc-600">Published projects will appear here.</p>}
      {!preview && status === 'loading' && <p role="status" className="pb-8 text-center text-zinc-600">Loading projects…</p>}
      {!preview && status === 'error' && <p role="status" className="pb-8 text-center text-zinc-600">Projects could not be loaded. Refresh the page to try again.</p>}
      {!preview && status === 'ready' && <NcProjectsGrid projects={visibleProjects} layout={settings.layout} />}
    </>
  );
}
