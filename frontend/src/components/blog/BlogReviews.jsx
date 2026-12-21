import React, { useCallback, useEffect, useId, useRef, useState } from 'react';
import { ArrowDown, ChevronDown, Loader2, MessageCircle, Send, Star } from 'lucide-react';
import { blogsApi } from '../../api/blogs';

const PAGE_SIZE = 6;
const MAX_COMMENT_LENGTH = 2000;
const EMPTY_SUMMARY = { totalComments: 0, ratingCount: 0, averageRating: null };

const fieldClass = 'w-full rounded-sm border border-zinc-200 bg-white px-3 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 outline-none transition-colors focus:border-[#6CA844] focus:ring-2 focus:ring-[#6CA844]/15 disabled:opacity-60';

const formatDate = (value) => new Intl.DateTimeFormat('en-IN', {
  day: 'numeric', month: 'short', year: 'numeric',
}).format(new Date(value));

const getRequestMessage = (error, fallback) => {
  if (error.response?.status === 429) {
    return 'Too many comments submitted. Please try again in a few minutes.';
  }
  if (error.response?.status === 400) {
    return 'Please check your details and try again.';
  }
  return fallback;
};

const RatingStars = ({ value }) => (
  <span role="img" className="inline-flex items-center gap-0.5" aria-label={value + ' out of 5 stars'}>
    {[1, 2, 3, 4, 5].map((star) => (
      <Star
        key={star}
        size={14}
        aria-hidden="true"
        className={star <= Math.round(value)
          ? 'fill-[#6CA844] text-[#6CA844]'
          : 'text-zinc-300'}
      />
    ))}
  </span>
);

const BlogReviews = ({ slug }) => {
  const nameId = useId();
  const commentId = useId();
  const headingId = useId();
  const controllerRef = useRef(null);
  const composerRef = useRef(null);
  const postingRef = useRef(false);
  const pagingRef = useRef(false);

  const [items, setItems] = useState([]);
  const [summary, setSummary] = useState(EMPTY_SUMMARY);
  const [nextCursor, setNextCursor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [loadError, setLoadError] = useState('');

  const [guestName, setGuestName] = useState('');
  const [comment, setComment] = useState('');
  const [rating, setRating] = useState(0);
  const [posting, setPosting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState('');

  const loadPage = useCallback(async (cursor, signal) => {
    if (!signal || signal.aborted || pagingRef.current) return;

    pagingRef.current = true;
    const append = Boolean(cursor);
    setLoadError('');

    if (append) setLoadingMore(true);
    else setLoading(true);

    try {
      const response = await blogsApi.getBlogFeedback(
        slug,
        { limit: PAGE_SIZE, ...(cursor ? { cursor } : {}) },
        { signal }
      );

      if (signal.aborted) return;
      if (!response.success || !Array.isArray(response.data?.items) || !response.data?.summary) {
        throw new Error('Invalid feedback response.');
      }

      const incoming = response.data.items;

      setItems((previous) => {
        if (!append) return incoming;
        const seen = new Set(previous.map((item) => item.id));
        return [...previous, ...incoming.filter((item) => !seen.has(item.id))];
      });
      setSummary(response.data.summary);
      setNextCursor(response.meta?.nextCursor ?? null);
      setLoaded(true);
    } catch (error) {
      if (signal.aborted) return;
      if (error.response?.status === 403) {
        setUnavailable(true);
      } else {
        setLoadError(getRequestMessage(error, 'Could not load comments. Please try again.'));
      }
    } finally {
      // An aborted request must not unlock a newer request after remount.
      if (!signal.aborted) {
        pagingRef.current = false;
        setLoading(false);
        setLoadingMore(false);
      }
    }
  }, [slug]);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;
    pagingRef.current = false;
    postingRef.current = false;
    setItems([]);
    setSummary(EMPTY_SUMMARY);
    setNextCursor(null);
    setLoaded(false);
    setUnavailable(false);
    setPosting(false);
    setLoadingMore(false);
    setGuestName('');
    setComment('');
    setRating(0);
    setSubmitError('');
    setSuccess('');

    if (composerRef.current) {
      composerRef.current.open = false;
    }

    loadPage(null, controller.signal);

    return () => controller.abort();
  }, [loadPage]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    const signal = controllerRef.current?.signal;

    if (!signal || signal.aborted || postingRef.current || pagingRef.current || !loaded) return;

    const trimmedName = guestName.trim();
    const trimmedComment = comment.trim();
    setSuccess('');
    setSubmitError('');

    if (!trimmedName || !trimmedComment) {
      setSubmitError('Please enter your name and a comment.');
      return;
    }

    postingRef.current = true;
    setPosting(true);

    try {
      const response = await blogsApi.submitBlogFeedback(slug, {
        guestName: trimmedName,
        comment: trimmedComment,
        rating: rating || null,
      }, { signal });

      if (signal.aborted) return;
      if (!response.success || !response.data?.item || !response.data?.summary) {
        throw new Error('Invalid feedback response.');
      }

      const { item, summary: updatedSummary } = response.data;
      setItems((previous) => [item, ...previous.filter((entry) => entry.id !== item.id)]);
      setSummary(updatedSummary);
      setComment('');
      setRating(0);
      setSuccess('Thank you. Your comment has been published.');

      const composer = composerRef.current;

      if (composer?.open) {
        if (composer.contains(document.activeElement)) {
          composer
            .querySelector('summary')
            ?.focus({ preventScroll: true });
        }

        composer.open = false;
      }
    } catch (error) {
      if (signal.aborted) return;
      if (error.response?.status === 403) {
        setUnavailable(true);
      } else {
        setSubmitError(getRequestMessage(error, 'Could not post your comment. Please try again.'));
      }
    } finally {
      if (!signal.aborted) {
        postingRef.current = false;
        setPosting(false);
      }
    }
  };

  if (unavailable) return null;

  return (
    <section aria-labelledby={headingId} className="mt-12 mb-8 font-kanit text-zinc-900">
      <header className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 id={headingId} className="text-2xl font-medium tracking-tight sm:text-3xl">
            Comments &amp; Reviews
          </h2>
          {loaded && (
            <p className="mt-2 text-sm text-zinc-500">
              {summary.totalComments} {summary.totalComments === 1 ? 'comment' : 'comments'}
            </p>
          )}
        </div>
        {loaded && summary.ratingCount > 0 && summary.averageRating !== null && (
          <div className="flex items-center gap-3 self-start sm:self-end">
            <span className="text-3xl leading-none font-medium tracking-tight tabular-nums">
              {Number(summary.averageRating).toFixed(1)}
            </span>
            <div className="flex flex-col gap-1">
              <span className="inline-flex items-center gap-1 text-xs text-zinc-500">
                <Star size={14} aria-hidden="true" className="fill-[#6CA844] text-[#6CA844]" />
                out of 5
              </span>
              <span className="text-xs text-zinc-500">
                {summary.ratingCount} {summary.ratingCount === 1 ? 'rating' : 'ratings'}
              </span>
            </div>
          </div>
        )}
      </header>

      {loading ? (
        <div className="space-y-4 py-8 animate-pulse" role="status" aria-label="Loading comments">
          {[1, 2].map((item) => (
            <div key={item} className="flex gap-4 border-b border-zinc-100 pb-6">
              <div className="size-10 rounded-full bg-zinc-100" />
              <div className="flex-1 space-y-3 py-1">
                <div className="h-3 w-28 rounded bg-zinc-100" />
                <div className="h-3 w-full rounded bg-zinc-100" />
                <div className="h-3 w-2/3 rounded bg-zinc-100" />
              </div>
            </div>
          ))}
        </div>
      ) : !loaded ? (
        <div className="py-8 text-center" role="alert">
          <p className="text-sm text-zinc-600">{loadError}</p>
          <button
            type="button"
            onClick={() => loadPage(null, controllerRef.current?.signal)}
            className="mt-4 rounded-md border border-zinc-200 px-4 py-2 text-sm font-medium hover:border-[#6CA844] hover:text-[#517A31] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA844]"
          >
            Try again
          </button>
        </div>
      ) : (
        <>
          <details
            ref={composerRef}
            className="group border-b border-zinc-200"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 transition-colors hover:text-[#517A31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6CA844] [&::-webkit-details-marker]:hidden">
              <span className="min-w-0">
                <span className="block text-base font-medium tracking-tight">
                  Write a comment
                </span>

                <span className="mt-1 block text-sm font-normal text-zinc-500">
                  Share your thoughts or leave a rating.
                </span>
              </span>

              <ChevronDown
                size={20}
                aria-hidden="true"
                className="shrink-0 text-[#517A31] transition-transform duration-200 group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>

            <form
              onSubmit={handleSubmit}
              className="border-t border-zinc-100 pt-4 pb-6"
            >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
              <div className="min-w-0">
                <label htmlFor={nameId} className="mb-2 block text-sm font-medium">Your name</label>
                <input
                  id={nameId}
                  name="guestName"
                  value={guestName}
                  onChange={(event) => setGuestName(event.target.value)}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  maxLength={80}
                  disabled={posting}
                  className={fieldClass}
                />
              </div>

              <fieldset disabled={posting}>
                <legend className="mb-2 text-sm font-medium">
                  Rating <span className="font-normal text-zinc-500">(optional)</span>
                </legend>
                <div className="flex h-10 items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={star + (star === 1 ? ' star' : ' stars')}
                      aria-pressed={rating === star}
                      onClick={() => setRating(rating === star ? 0 : star)}
                      className="rounded p-1.5 transition-colors hover:bg-[#6CA844]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA844] active:scale-95 disabled:opacity-60"
                    >
                      <Star
                        size={21}
                        aria-hidden="true"
                        className={star <= rating
                          ? 'fill-[#6CA844] text-[#6CA844]'
                          : 'text-zinc-400 hover:text-[#6CA844]'}
                      />
                    </button>
                  ))}
                  {rating > 0 && (
                    <button type="button" onClick={() => setRating(0)} className="ml-1 text-xs text-zinc-500 underline underline-offset-2 hover:text-zinc-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA844]">
                      Clear
                    </button>
                  )}
                </div>
              </fieldset>
            </div>

            <div className="mt-4">
              <label htmlFor={commentId} className="mb-2 block text-sm font-medium">Your comment</label>
              <textarea
                id={commentId}
                name="comment"
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Share your thoughts on this article..."
                rows={3}
                required
                maxLength={MAX_COMMENT_LENGTH}
                disabled={posting}
                className={fieldClass + ' resize-y min-h-[96px]'}
              />
            </div>

            <div className="mt-2 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-zinc-500 tabular-nums">
                {comment.length}/{MAX_COMMENT_LENGTH}
              </span>
              <button
                type="submit"
                disabled={posting || loadingMore || !guestName.trim() || !comment.trim()}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-sm bg-[#517A31] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#426529] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA844] focus-visible:ring-offset-2 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
              >
                {posting ? <Loader2 size={16} className="animate-spin" /> : <Send size={15} />}
                {posting ? 'Posting...' : 'Post comment'}
              </button>
            </div>

            </form>
          </details>

          {submitError && (
            <p role="alert" className="mt-3 text-sm text-red-700">
              {submitError}
            </p>
          )}

          {success && (
            <p role="status" className="mt-3 text-sm text-[#517A31]">
              {success}
            </p>
          )}

          <div className="mt-4">
            {items.length === 0 ? (
              <div className="flex flex-col items-center gap-2 border-y border-zinc-100 px-4 py-10 text-center">
                <MessageCircle size={24} strokeWidth={1.5} className="text-zinc-400" />
                <p className="font-medium">No comments yet</p>
                <p className="text-sm text-zinc-500">Be the first to share your thoughts.</p>
              </div>
            ) : (
              <div className="divide-y divide-zinc-200">
                {items.map((item) => (
                  <article key={item.id} className="flex gap-4 py-6">
                    <span aria-hidden="true" className="flex size-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-zinc-50 text-sm font-medium text-zinc-600">
                      {Array.from(item.guestName.trim())[0]?.toUpperCase() || '?'}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        <h4 className="break-words font-medium">{item.guestName}</h4>
                        <time dateTime={item.createdAt} className="text-xs text-zinc-500 tabular-nums">
                          {formatDate(item.createdAt)}
                        </time>
                      </div>
                      {item.rating !== null && (
                        <div className="mt-2"><RatingStars value={item.rating} /></div>
                      )}
                      <p className="mt-2 whitespace-pre-wrap break-words text-[15px] leading-relaxed text-zinc-700">
                        {item.comment}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {loadError && <p role="alert" className="mt-4 text-sm text-red-700">{loadError}</p>}

            {nextCursor && (
              <div className="mt-4 flex justify-center border-t border-zinc-200 pt-6">
                <button
                  type="button"
                  disabled={loadingMore || posting}
                  onClick={() => {
                    if (!postingRef.current) loadPage(nextCursor, controllerRef.current?.signal);
                  }}
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-medium transition-colors hover:border-[#6CA844] hover:text-[#517A31] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6CA844] active:scale-[0.98] disabled:opacity-50"
                >
                  {loadingMore ? <Loader2 size={15} className="animate-spin" /> : <ArrowDown size={15} />}
                  {loadingMore ? 'Loading...' : loadError ? 'Retry' : 'Load more comments'}
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </section>
  );
};

export default BlogReviews;