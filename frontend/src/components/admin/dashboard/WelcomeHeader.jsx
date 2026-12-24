import React, {
  useEffect,
  useRef,
  useState
} from 'react';

import {
  FileText,
  Loader2
} from 'lucide-react';

import { dashboardApi } from '../../../api/dashboard';

import {
  buildDashboardReportHtml
} from '../../../utils/dashboardReport';

const WelcomeHeader = ({ user, currentDate }) => {
  const [generating, setGenerating] = useState(false);
  const [reportError, setReportError] = useState('');

  const pending = useRef(null);

  useEffect(() => {
    return () => {
      if (pending.current) {
        pending.current.controller.abort();
        pending.current.popup.close();
        pending.current = null;
      }
    };
  }, []);

  const generateReport = async () => {
    if (pending.current) return;

    setReportError('');

    // Open the report tab before awaiting the API.
    const popup = window.open('', '_blank');

    if (!popup) {
      setReportError(
        'Please allow pop-ups and try again.'
      );

      return;
    }

    const controller = new AbortController();

    const job = {
      popup,
      controller
    };

    pending.current = job;

    setGenerating(true);

    try {
      popup.opener = null;

      popup.document.title = 'Generating report…';

      popup.document.body.textContent =
        'Generating dashboard report…';

      const response = await dashboardApi.getReport(
        controller.signal
      );

      if (
        pending.current !== job ||
        popup.closed
      ) {
        return;
      }

      if (!response?.success || !response?.data) {
        throw new Error('Invalid report response');
      }

      const html = buildDashboardReportHtml(
        response.data
      );

      popup.document.open();
      popup.document.write(html);
      popup.document.close();

      popup.document
        .getElementById('print-report')
        .addEventListener(
          'click',
          () => popup.print()
        );

      popup.focus();

    } catch (error) {
      if (
        pending.current === job &&
        !popup.closed
      ) {
        popup.close();
      }

      if (
        pending.current === job &&
        !controller.signal.aborted
      ) {
        setReportError(
          error.response?.status === 403
            ? 'You do not have permission to generate reports.'
            : 'Could not generate report. Please try again.'
        );
      }

    } finally {
      if (pending.current === job) {
        pending.current = null;
        setGenerating(false);
      }
    }
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 transition-colors duration-300">

      {/* Existing Welcome Text */}
      <div>
        <h1 className="text-3xl font-bold text-zinc-900 dark:text-white tracking-tight transition-colors duration-300">
          Welcome back, {user?.name?.split(' ')[0] || 'Admin'}!
        </h1>

        <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 font-medium tracking-wide transition-colors duration-300">
          {currentDate}
        </p>
      </div>

      {/* Report Generation */}
      <div className="flex flex-col items-start sm:items-end gap-2">

        <button
          type="button"
          onClick={generateReport}
          disabled={generating}
          aria-busy={generating}
          className="
            inline-flex items-center justify-center gap-2
            px-4 py-2.5 rounded-lg
            text-sm font-semibold
            bg-zinc-900 text-white
            dark:bg-zinc-100 dark:text-zinc-900
            hover:bg-zinc-700 dark:hover:bg-white
            disabled:opacity-50
            disabled:cursor-not-allowed
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-blue-500
            focus-visible:ring-offset-2
            transition-colors
          "
        >
          {generating ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <FileText className="w-4 h-4" />
          )}

          {generating
            ? 'Generating report…'
            : 'Generate Report'}
        </button>

        {reportError && (
          <p
            role="alert"
            className="max-w-xs text-xs text-red-600 dark:text-red-400 sm:text-right"
          >
            {reportError}
          </p>
        )}

      </div>

    </div>
  );
};

export default WelcomeHeader;