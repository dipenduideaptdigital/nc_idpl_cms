import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { blogsApi } from '../../../api/blogs';
import Can from '../../../components/shared/Can';
import { 
  FileText, Plus, Edit3, Trash2, Search, 
  ExternalLink, AlertCircle, Clock, Eye,
  CheckCircle, FileEdit, Archive, RotateCcw
} from 'lucide-react';

const TABS = [
  { id: 'ALL', label: 'All Posts' },
  { id: 'PUBLISHED', label: 'Published', icon: CheckCircle },
  { id: 'DRAFT', label: 'Drafts', icon: FileEdit },
  { id: 'SCHEDULED', label: 'Scheduled', icon: Clock },
  { id: 'ARCHIVED', label: 'Archived', icon: Archive },
  { id: 'TRASHED', label: 'Trashed', icon: Trash2 }
];

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!targetDate) return;
    
    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = new Date(targetDate).getTime() - now;

      if (distance < 0) {
        setTimeLeft('Publishing soon...');
        return;
      }

      const d = Math.floor(distance / (1000 * 60 * 60 * 24));
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((distance % (1000 * 60)) / 1000);

      let timeString = '';
      if (d > 0) timeString += `${d}d `;
      if (h > 0 || d > 0) timeString += `${h}h `;
      timeString += `${m}m ${s}s`;

      setTimeLeft(timeString);
    };

    updateTimer(); 
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  if (!timeLeft) return null;

  return (
    <div className="flex items-center gap-1.5 mt-1.5 text-[10px] font-mono font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 rounded-md border border-blue-200 dark:border-blue-500/20 w-fit transition-colors">
      <Clock className="w-3 h-3 animate-pulse" />
      <span>Live in: {timeLeft}</span>
    </div>
  );
};

const BlogList = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('ALL');
  const [isDeleting, setIsDeleting] = useState(null);
  const [restoringId, setRestoringId] = useState(null);
  const [restoreVersion, setRestoreVersion] = useState(0);

  const isActionBusy = isDeleting !== null || restoringId !== null;

  const isTrashTab = activeTab === 'TRASHED';
  const listRequestId = useRef(0);

  useEffect(() => {
    fetchBlogs();

    return () => {
      listRequestId.current += 1;
    };
  }, [isTrashTab, restoreVersion]);

  const fetchBlogs = async () => {
    const requestId = ++listRequestId.current;

    try {
      setLoading(true);
      setError(null);

      let currentPage = 1;
      let totalPages = 1;
      const records = [];

      do {
        const response = await blogsApi.getAdminBlogs({
          page: currentPage,
          limit: 100,
          sortBy: 'createdAt',
          sortOrder: 'desc',
          ...(isTrashTab ? { status: 'TRASHED' } : {})
        });

        if (requestId !== listRequestId.current) return;

        records.push(...(response.data || []));
        totalPages = response.meta?.totalPages || 1;
        currentPage++;

      } while (currentPage <= totalPages);

      setBlogs(records);

    } catch (err) {
      if (requestId !== listRequestId.current) return;

      console.error('Failed to fetch blogs:', err);
      setBlogs([]);
      setError('Failed to load blogs. Please try again.');

    } finally {
      if (requestId === listRequestId.current) {
        setLoading(false);
      }
    }
  };

  const handleRestore = async (id) => {
  if (!isTrashTab || isActionBusy) return;
  if (!window.confirm('Restore this blog as a draft?')) return;

  try {
    setRestoringId(id);
    await blogsApi.restoreBlogPost(id);
    setRestoreVersion(prev => prev + 1);
    window.alert('Blog restored successfully. You can find it in Drafts.');
  } catch (err) {
    window.alert(err.response?.data?.message || 'Failed to restore blog. Please try again.');
  } finally {
    setRestoringId(null);
  }
};

  const handleDelete = async (id) => {
  if (isActionBusy) return;
    if (!window.confirm('Move this blog post to Trash?')) return;
    try {
      setIsDeleting(id);
      await blogsApi.deleteBlogPost(id);
      setBlogs(prev => prev.filter(blog => blog.id !== id));
    } catch (err) {
      alert('Failed to delete blog.');
    } finally {
      setIsDeleting(null);
    }
  };

  const handlePermanentDelete = async (blog) => {
    if (!isTrashTab || isActionBusy) return;

    const isDeleteAll = blog === null;

    if (isDeleteAll && !blogs.some(item => item.deletedAt)) return;
    if (!isDeleteAll && !blog?.deletedAt) return;

    const confirmed = window.confirm(
      isDeleteAll
        ? 'Permanently delete all trashed blogs you have access to, including those hidden by search? This action cannot be undone.'
        : `Permanently delete "${blog.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setIsDeleting(isDeleteAll ? 'ALL_TRASH' : blog.id);

      if (isDeleteAll) {
        await blogsApi.emptyBlogTrash();
      } else {
        await blogsApi.permanentlyDeleteBlog(blog.id);
      }

      await fetchBlogs();

    } catch (err) {
      console.error('Permanent blog deletion failed:', err);

      alert(
        err.response?.data?.message ||
        'Failed to permanently delete blog content.'
      );
    } finally {
      setIsDeleting(null);
    }
  };
  // Filter
  const filteredBlogs = blogs.filter(blog => {
    const isTrashed = Boolean(blog.deletedAt);

    if (isTrashed !== isTrashTab) return false;

    const matchesTab =
      isTrashTab ||
      activeTab === 'ALL' ||
      blog.status === activeTab;
    const matchesSearch = blog.title?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const getStatusBadge = (blog) => {
    if (blog.deletedAt) {
      return (
        <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 dark:bg-red-500/10 text-red-700 dark:text-red-400">
          Trashed
        </span>
      );
    }

    let badge = null;
    switch (blog.status) {
      case 'PUBLISHED': 
        badge = <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 uppercase tracking-wider">Published</span>;
        break;
      case 'DRAFT': 
        badge = <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400 uppercase tracking-wider">Draft</span>;
        break;
      case 'SCHEDULED': 
        badge = <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-400 flex items-center gap-1 uppercase tracking-wider">Scheduled</span>;
        break;
      case 'ARCHIVED': 
        badge = <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">Archived</span>;
        break;
      default: 
        badge = <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 uppercase tracking-wider">{blog.status}</span>;
    }

    return (
      <div className="flex flex-col items-start gap-1">
        {badge}
        {blog.status === 'SCHEDULED' && blog.publishedAt && (
          <CountdownTimer targetDate={blog.publishedAt} />
        )}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-zinc-900 dark:border-emerald-400"></div>
        <p className="mt-4 text-zinc-500 dark:text-zinc-400 font-medium">Loading blogs...</p>
      </div>
    );
  }

  return (
    <div className="min-w-0 space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
            <FileText className="w-6 h-6 text-zinc-900 dark:text-emerald-400" /> Blog Posts
          </h1>
          <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">Manage articles, news, and publications.</p>
        </div>
        <Link to="/admin/blogs/create" className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> Create New Post
        </Link>
      </div>

      {error && (
        <div className="bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 px-4 py-3 rounded-xl flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 dark:text-red-400" /> <p>{error}</p>
        </div>
      )}

      <div className="bg-white dark:bg-zinc-900 rounded-2xl shadow-sm border border-zinc-100 dark:border-zinc-800 overflow-hidden">
        
        {/* TABS NAVIGATION */}
        <div className="flex flex-wrap gap-x-5 border-b border-zinc-100 bg-zinc-50/50 px-4 transition-colors duration-300 dark:border-zinc-800 dark:bg-zinc-900/50 sm:px-6">
          {TABS.map(tab => (
            <button 
              key={tab.id}
              type="button"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
              disabled={isActionBusy}
              className={`py-3.5 text-xs font-semibold uppercase tracking-wider border-b-2 transition-all whitespace-nowrap flex items-center gap-2 cursor-pointer ${
                activeTab === tab.id 
                  ? 'border-zinc-950 dark:border-white text-zinc-950 dark:text-white font-bold' 
                  : 'border-transparent text-zinc-400 dark:text-zinc-500 hover:text-zinc-600 dark:hover:text-zinc-300'
              }`}
            >
              {tab.icon && <tab.icon className="w-3.5 h-3.5" />}
              {tab.label}
            </button>
          ))}
        </div>

        <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-4 bg-zinc-50/50 dark:bg-zinc-800/50">
          <div className="relative min-w-0 flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-zinc-400 dark:text-zinc-500" />
            </div>
            <input
              type="text"
              placeholder="Search articles by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-zinc-200 dark:border-zinc-700 rounded-xl leading-5 bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#3B82F6] transition-colors sm:text-sm"
            />
          </div>
          <div className="flex flex-wrap items-center justify-end gap-3 shrink-0">
            {isTrashTab && (
              <Can permission="blog.delete">
                <button
                  type="button"
                  onClick={() => handlePermanentDelete(null)}
                  disabled={
                    isActionBusy ||
                    !blogs.some(blog => blog.deletedAt)
                  }
                  className="inline-flex items-center justify-center gap-2
                            px-3 py-2 text-sm font-medium rounded-lg
                            border border-red-200 dark:border-red-500/20
                            bg-red-50 dark:bg-red-500/10
                            text-red-600 dark:text-red-400
                            hover:bg-red-100 dark:hover:bg-red-500/20
                            transition-colors disabled:opacity-50
                            disabled:cursor-not-allowed"
                >
                  {isDeleting === 'ALL_TRASH' ? (
                    <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <Trash2 className="w-4 h-4" />
                  )}

                  {isDeleting === 'ALL_TRASH' ? 'Deleting...' : 'Delete All'}
                </button>
              </Can>
            )}

            <div className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">
              {filteredBlogs.length} Articles
            </div>
          </div>
        </div>

          <table role="table" aria-label="Blog posts" className="block w-full table-fixed divide-y divide-zinc-200 dark:divide-zinc-800 lg:table">
            <thead role="rowgroup" className="hidden bg-zinc-50 dark:bg-zinc-800/50 lg:table-header-group">
              <tr role="row">
                <th role="columnheader" scope="col" className="px-4 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Article</th>
                <th role="columnheader" scope="col" className="w-1/5 px-4 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Status</th>
                <th role="columnheader" scope="col" className="w-1/4 px-4 py-4 text-left text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Author & Stats</th>
                <th role="columnheader" scope="col" className={`${isTrashTab ? 'w-52' : 'w-36'} px-4 py-4 text-right text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-wider`}>{isTrashTab ? 'Deleted At' : 'Actions'}</th>
              </tr>
            </thead>
            <tbody role="rowgroup" className="block bg-white dark:bg-zinc-900 divide-y divide-zinc-100 dark:divide-zinc-800 lg:table-row-group">
              {filteredBlogs.length > 0 ? filteredBlogs.map((blog) => (
                <tr key={blog.id} role="row" className="group grid grid-cols-2 gap-3 px-4 py-4 transition-colors hover:bg-zinc-50/50 dark:hover:bg-blue-500/10 lg:table-row lg:p-0">
                  <td role="cell" className="col-span-2 min-w-0 lg:px-4 lg:py-4">
                    <div>
                      <span className="line-clamp-2 break-words text-sm font-bold text-zinc-900 dark:text-zinc-100 lg:line-clamp-1">{blog.title}</span>
                      <div className="mt-1 flex flex-wrap gap-2">
                        {blog.categories?.slice(0,2).map(c => (
                          <span key={c.id} className="max-w-full break-words text-[10px] bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 px-2 py-0.5 rounded font-semibold">{c.name}</span>
                        ))}
                      </div>
                    </div>
                  </td>
                  <td role="cell" className="min-w-0 lg:px-4 lg:py-4">
                    {getStatusBadge(blog)}
                  </td>
                  <td role="cell" className="min-w-0 lg:px-4 lg:py-4">
                    <div className="break-words text-sm text-zinc-900 dark:text-zinc-100 font-medium">{blog.author?.name}</div>
                    <div className="text-xs text-zinc-500 dark:text-zinc-400 flex items-center gap-2 mt-1">
                      <Eye className="w-3 h-3 shrink-0"/> <span>{blog.viewCount} views • {blog.readingTime} min</span>
                    </div>
                  </td>
                  <td role="cell" className="col-span-2 text-sm font-medium lg:px-4 lg:py-4 lg:text-right">
                    {blog.deletedAt ? (
                    <div className="flex flex-wrap items-center justify-between gap-2 lg:justify-end">

                      <Can permission="blog.edit">
                        <button
                          type="button"
                          onClick={() => handleRestore(blog.id)}
                          disabled={isActionBusy}
                          title="Restore as Draft"
                          aria-label={`Restore ${blog.title}`}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5
                                    text-xs font-medium text-emerald-600
                                    dark:text-emerald-400 hover:bg-emerald-50
                                    dark:hover:bg-emerald-500/10 rounded-md
                                    transition-colors disabled:opacity-50
                                    disabled:cursor-not-allowed"
                        >
                          <RotateCcw
                            className={`w-4 h-4 ${
                              restoringId === blog.id ? 'animate-spin' : ''
                            }`}
                          />

                          {restoringId === blog.id ? 'Restoring...' : 'Restore'}
                        </button>
                      </Can>

                      <Can permission="blog.delete">
                        <button
                          type="button"
                          onClick={() => handlePermanentDelete(blog)}
                          disabled={isActionBusy}
                          title="Permanently Delete"
                          aria-label={`Permanently delete ${blog.title}`}
                          className="shrink-0 p-2 text-red-600 dark:text-red-400
                                    hover:bg-red-50 dark:hover:bg-red-950/40
                                    rounded-lg transition-colors
                                    disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          {isDeleting === blog.id ? (
                            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                          ) : (
                            <Trash2 className="w-4 h-4" />
                          )}
                        </button>
                      </Can>

                      <span className="text-xs text-zinc-500 dark:text-zinc-400">
                        {new Date(blog.deletedAt).toLocaleString()}
                      </span>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center gap-2 group-hover:opacity-100 transition-opacity lg:justify-end">
                      
                      <Can permission="blog.preview">
                        <a href={`/knowledge/${blog.slug}`} target="_blank" rel="noopener noreferrer" aria-label={`View ${blog.title}`} className="p-2 text-[#3B82F6] dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/40 rounded-lg transition-colors">
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </Can>

                      <Can permission="blog.edit">
                        <Link to={`/admin/blogs/edit/${blog.id}`} aria-label={`Edit ${blog.title}`} className="p-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-500/10 rounded-lg transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </Link>
                      </Can>

                      <Can permission="blog.delete">
                        <button type="button" aria-label={`Delete ${blog.title}`} onClick={() => handleDelete(blog.id)} disabled={isActionBusy} className="p-2 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 rounded-lg transition-colors">
                          {isDeleting === blog.id ? <div className="w-4 h-4 border-2 border-red-600 dark:border-red-400 border-t-transparent rounded-full animate-spin"></div> : <Trash2 className="w-4 h-4" />}
                        </button>
                      </Can>
                    </div>
                    )}
                  </td>
                </tr>
              )) : (
                <tr role="row" className="block lg:table-row"><td role="cell" colSpan="4" className="block text-center py-12 text-zinc-500 dark:text-zinc-400 lg:table-cell">{isTrashTab ? 'No trashed blogs found.' : 'No blogs found.'}</td></tr>
              )}
            </tbody>
          </table>
      </div>
    </div>
  );
};

export default BlogList;
