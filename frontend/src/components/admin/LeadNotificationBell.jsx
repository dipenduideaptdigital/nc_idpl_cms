import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Bell, Inbox, Loader2 } from 'lucide-react';
import { adminDynamicFormsApi } from '../../api/adminDynamicForms';

const POLL_INTERVAL = 30_000;

const LeadNotificationBell = () => {
  const location = useLocation();
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const [isOpen, setIsOpen] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!isOpen) return;

    const onPointerDown = (event) => {
      if (!containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    let active = true;
    let running = false;
    let controller;

    const refresh = async () => {
      if (!active || running || (!isOpen && document.hidden)) return;

      running = true;
      controller = new AbortController();

      if (isOpen) {
        setLoading(true);
        setError(false);
      }

      try {
        const response = isOpen
          ? await adminDynamicFormsApi.openLeadNotifications(controller.signal)
          : await adminDynamicFormsApi.getLeadNotificationCount(controller.signal);

        if (!active) return;

        setUnreadCount(response.data.unreadCount);
        if (isOpen) {
          setItems(response.data.items);
        }
        setError(false);
      } catch (err) {
        if (!active || controller.signal.aborted) return;

        if ([401, 403].includes(err.response?.status)) {
          setItems([]);
          setUnreadCount(0);
        }

        setError(true);
      } finally {
        running = false;
        if (active && isOpen) setLoading(false);
      }
    };

    void refresh();

    const intervalId = isOpen ? null : window.setInterval(refresh, POLL_INTERVAL);

    const onVisible = () => {
      if (!isOpen && !document.hidden) void refresh();
    };

    document.addEventListener('visibilitychange', onVisible);

    return () => {
      active = false;
      if (intervalId !== null) window.clearInterval(intervalId);
      document.removeEventListener('visibilitychange', onVisible);
      controller?.abort();
    };
  }, [isOpen, retryKey]);

  const toggleNotifications = () => {
    if (!isOpen) {
      setLoading(true);
      setError(false);
    }
    setIsOpen((open) => !open);
  };

  return (
    <div className="sm:relative" ref={containerRef}>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleNotifications}
        aria-label={`Notifications, ${unreadCount} unread`}
        aria-expanded={isOpen}
        aria-controls={isOpen ? 'lead-notification-panel' : undefined}
        title="Notifications"
        className="relative p-2 rounded-xl text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-blue-500/20 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
      >
        <Bell className="w-5 h-5" />

        {unreadCount > 0 && (
          <span
            aria-hidden="true"
            className="absolute -top-0.5 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white dark:ring-zinc-950"
          >
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <section
          id="lead-notification-panel"
          aria-label="Lead notifications"
          className="absolute top-full right-3 sm:right-0 mt-2 w-[calc(100vw-24px)] max-w-[350px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 overflow-hidden"
        >
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800">
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              Notifications
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
              Recent form submissions
            </p>
          </div>

          <div className="max-h-[min(360px,50dvh)] overflow-y-auto" aria-busy={loading}>
            {loading ? (
              <div className="flex items-center justify-center gap-2 p-6 text-xs text-zinc-500 dark:text-zinc-400" role="status">
                <Loader2 className="w-4 h-4 animate-spin" />
                Loading...
              </div>
            ) : error ? (
              <div className="p-5 text-center text-xs text-zinc-500 dark:text-zinc-400" role="alert">
                Unable to load notifications.
                <button
                  type="button"
                  onClick={() => setRetryKey((key) => key + 1)}
                  className="block mx-auto mt-2 font-semibold text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Retry
                </button>
              </div>
            ) : items.length === 0 ? (
              <div className="p-7 flex flex-col items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
                <Inbox className="w-6 h-6" />
                No notifications yet.
              </div>
            ) : (
              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800">
                {items.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={`/admin/forms/${item.formId}/submissions`}
                      onClick={() => setIsOpen(false)}
                      className="flex gap-3 px-4 py-3 hover:bg-zinc-50 dark:hover:bg-blue-500/10 transition-colors"
                    >
                      <div className="w-9 h-9 rounded-lg bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                        <Inbox className="w-4 h-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-100">
                          Lead received
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400 truncate">
                          {item.form?.title || 'Form submission'}
                        </p>
                        <p className="mt-1 text-[11px] text-zinc-400 dark:text-zinc-500">
                          {new Date(item.createdAt).toLocaleString('en-IN', {
                            timeZone: 'Asia/Kolkata',
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                            hour: 'numeric',
                            minute: '2-digit'
                          })}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <Link
            to="/admin/forms/entries"
            onClick={() => setIsOpen(false)}
            className="block px-4 py-3 border-t border-zinc-200 dark:border-zinc-800 text-center text-xs font-semibold text-blue-600 dark:text-blue-400 hover:bg-zinc-50 dark:hover:bg-blue-500/10 transition-colors"
          >
            View all form entries
          </Link>
        </section>
      )}
    </div>
  );
};

export default LeadNotificationBell;