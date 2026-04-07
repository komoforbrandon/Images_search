import { Clock3, Search, Trash2, XCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { useAppPreferences } from "../context/useAppPreferences";

function formatSearchTime(searchedAt: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(searchedAt));
}

export default function History() {
  const { history, clearHistory, removeHistoryEntry, settings } = useAppPreferences();

  return (
    <section className="app-page min-h-screen px-4 py-6 md:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="flex flex-col gap-4 rounded-3xl border border-(--app-border) bg-(--app-panel) p-6 shadow-sm md:flex-row md:items-center md:justify-between">
          <div className="space-y-2">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
              Search History
            </p>
            <h1 className="text-3xl font-bold">Revisit your recent image searches</h1>
            <p className="app-muted max-w-2xl text-sm md:text-base">
              Stored searches let you jump back into past image lookups without typing
              them again.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="app-soft-pill rounded-full px-4 py-2 text-sm font-semibold">
              {history.length} saved search{history.length === 1 ? "" : "es"}
            </span>
            <button
              type="button"
              onClick={clearHistory}
              disabled={history.length === 0}
              className="inline-flex items-center gap-2 rounded-full border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Trash2 size={16} />
              Clear all
            </button>
          </div>
        </div>

        {!settings.saveSearchHistory && (
          <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
            Search history is currently paused in Settings. Existing saved searches stay
            here until you remove them.
          </div>
        )}

        {history.length === 0 ? (
          <div className="flex min-h-80 flex-col items-center justify-center rounded-3xl border border-dashed border-(--app-border) bg-(--app-panel) px-6 text-center shadow-sm">
            <div className="mb-4 rounded-full bg-blue-100 p-4 text-blue-700">
              <Clock3 size={28} />
            </div>
            <h2 className="text-2xl font-semibold">No searches saved yet</h2>
            <p className="app-muted mt-3 max-w-md text-sm md:text-base">
              Start searching from Home and your recent terms will appear here for quick
              access.
            </p>
            <Link
              to="/"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Search size={16} />
              Browse images
            </Link>
          </div>
        ) : (
          <div className="grid gap-4">
            {history.map((entry) => (
              <article
                key={entry.id}
                className="flex flex-col gap-4 rounded-3xl border border- (--app-border)] bg-(--app-panel-strong) p-5 shadow-sm md:flex-row md:items-center md:justify-between"
              >
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-xl font-semibold">{entry.term}</h2>
                    <span className="app-soft-pill rounded-full px-3 py-1 text-xs font-semibold">
                      {entry.resultCount} result{entry.resultCount === 1 ? "" : "s"}
                    </span>
                  </div>
                  <p className="app-muted text-sm">
                    Searched on {formatSearchTime(entry.searchedAt)}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <Link
                    to={`/?q=${encodeURIComponent(entry.term)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    <Search size={16} />
                    Search again
                  </Link>
                  <button
                    type="button"
                    onClick={() => removeHistoryEntry(entry.id)}
                    className="inline-flex items-center gap-2 rounded-full border border-(--app-border) px-4 py-2 text-sm font-semibold transition hover:bg-(--app-soft)"
                  >
                    <XCircle size={16} />
                    Remove
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
