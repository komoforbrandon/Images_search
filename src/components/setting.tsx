import { Monitor, MoonStar, RotateCcw, Sun, Trash2 } from "lucide-react";
import {
  useAppPreferences,
  type ThemePreference,
} from "../context/useAppPreferences";

const themeOptions: Array<{
  value: ThemePreference;
  label: string;
  description: string;
  icon: typeof Sun;
}> = [
  {
    value: "system",
    label: "System",
    description: "Match your device preference automatically.",
    icon: Monitor,
  },
  {
    value: "light",
    label: "Light",
    description: "Keep the interface bright and clean.",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Reduce glare for low-light browsing.",
    icon: MoonStar,
  },
];

const resultOptions = [8, 12, 16, 20, 24];

export default function Setting() {
  const { settings, resolvedTheme, updateSettings, resetSettings, history, clearHistory } =
    useAppPreferences();

  return (
    <section className="app-page min-h-screen px-4 py-6 md:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <div className="rounded-3xl border border-[var(--app-border)] bg-[var(--app-panel)] p-6 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Settings
          </p>
          <h1 className="mt-2 text-3xl font-bold">Tune the app for your image workflow</h1>
          <p className="app-muted mt-3 max-w-3xl text-sm md:text-base">
            Pick a theme, control how searches behave, and manage the data this app keeps
            on your device.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="rounded-3xl border border-[var(--app-border)] bg-[var(--app-panel-strong)] p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Theme</h2>
              <p className="app-muted mt-2 text-sm">
                Current appearance: <span className="font-semibold capitalize">{resolvedTheme}</span>
              </p>
              <div className="mt-5 grid gap-3 md:grid-cols-3">
                {themeOptions.map(({ value, label, description, icon: Icon }) => {
                  const isActive = settings.theme === value;

                  return (
                    <button
                      key={value}
                      type="button"
                      onClick={() => updateSettings({ theme: value })}
                      className={`rounded-2xl border p-4 text-left transition ${
                        isActive
                          ? "border-blue-500 bg-blue-50 text-blue-900"
                          : "border-[var(--app-border)] hover:bg-[var(--app-soft)]"
                      }`}
                    >
                      <div className="flex items-center gap-2 text-base font-semibold">
                        <Icon size={18} />
                        {label}
                      </div>
                      <p className="mt-2 text-sm opacity-80">{description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--app-border)] bg-[var(--app-panel-strong)] p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Search behavior</h2>
              <div className="mt-5 grid gap-5">
                <label className="grid gap-2">
                  <span className="text-sm font-semibold">Default search term</span>
                  <input
                    type="text"
                    value={settings.defaultSearch}
                    onChange={(event) =>
                      updateSettings({ defaultSearch: event.target.value || "nature" })
                    }
                    className="rounded-2xl border border-[var(--app-border)] bg-transparent px-4 py-3 outline-none transition focus:border-blue-500"
                    placeholder="nature"
                  />
                  <span className="app-muted text-xs">
                    Used as the starting search when the app opens.
                  </span>
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-semibold">Results per search</span>
                  <select
                    value={settings.resultsPerPage}
                    onChange={(event) =>
                      updateSettings({ resultsPerPage: Number(event.target.value) })
                    }
                    className="rounded-2xl border border-[var(--app-border)] bg-transparent px-4 py-3 outline-none transition focus:border-blue-500"
                  >
                    {resultOptions.map((value) => (
                      <option key={value} value={value}>
                        {value} images
                      </option>
                    ))}
                  </select>
                </label>

                <label className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--app-border)] px-4 py-4">
                  <div>
                    <p className="font-semibold">Open image preview on click</p>
                    <p className="app-muted mt-1 text-sm">
                      Show a larger modal preview when you select an image card.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.openPreviewOnClick}
                    onChange={(event) =>
                      updateSettings({ openPreviewOnClick: event.target.checked })
                    }
                    className="mt-1 h-5 w-5 accent-blue-600"
                  />
                </label>

                <label className="flex items-start justify-between gap-4 rounded-2xl border border-[var(--app-border)] px-4 py-4">
                  <div>
                    <p className="font-semibold">Save search history</p>
                    <p className="app-muted mt-1 text-sm">
                      Keep recent search terms locally so they appear in the History page.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={settings.saveSearchHistory}
                    onChange={(event) =>
                      updateSettings({ saveSearchHistory: event.target.checked })
                    }
                    className="mt-1 h-5 w-5 accent-blue-600"
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-[var(--app-border)] bg-[var(--app-panel)] p-6 shadow-sm">
              <h2 className="text-xl font-semibold">Storage</h2>
              <p className="app-muted mt-2 text-sm">
                {history.length} search{history.length === 1 ? "" : "es"} currently stored on
                this browser.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={clearHistory}
                  disabled={history.length === 0}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Trash2 size={16} />
                  Clear search history
                </button>
                <button
                  type="button"
                  onClick={resetSettings}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--app-border)] px-4 py-3 text-sm font-semibold transition hover:bg-[var(--app-soft)]"
                >
                  <RotateCcw size={16} />
                  Reset settings
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-[var(--app-border)] bg-[var(--app-panel)] p-6 shadow-sm">
              <h2 className="text-xl font-semibold">What these settings change</h2>
              <ul className="app-muted mt-4 space-y-3 text-sm leading-6">
                <li>Theme updates the whole app and follows your system when set to System.</li>
                <li>Results per search changes how many Unsplash images load each time.</li>
                <li>Preview mode controls whether image cards open a larger lightbox.</li>
                <li>History is stored only in this browser and can be cleared anytime.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
