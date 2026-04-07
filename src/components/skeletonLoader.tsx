const skeletonCards = Array.from({ length: 8 })

export default function SkeletonLoader() {
  return (
    <section
      aria-label="Loading image results"
      className="app-page min-h-screen w-full px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 animate-pulse space-y-3 mx-auto max-w-2xl">
          <div className="app-skeleton-block mx-auto h-4 w-28 rounded-full" />
          <div className="app-skeleton-block mx-auto h-10 w-64 rounded-full" />
          <div className="app-skeleton-block mx-auto h-4 w-80 max-w-full rounded-full" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {skeletonCards.map((_, index) => (
            <article
              key={index}
              className="overflow-hidden rounded-2xl border border-[var(--app-border)] bg-[var(--app-panel-strong)] shadow-md"
            >
              <div className="app-skeleton-block h-64 w-full animate-pulse" />

              <div className="space-y-4 p-4">
                <div className="app-skeleton-block h-6 w-32 animate-pulse rounded-full" />

                <div className="flex items-center justify-between gap-3">
                  <div className="app-skeleton-block h-8 w-20 animate-pulse rounded-full" />
                  <div className="app-skeleton-block h-4 w-16 animate-pulse rounded-full" />
                </div>
              </div>
            </article>
          ))}
        </div>

        <span className="sr-only">Loading image gallery...</span>
      </div>
    </section>
  )
}
