import ImgSearch from "./search";
import SkeletonLoader from "./skeletonLoader";
import { useQuery } from "@tanstack/react-query";
import fetchImages from "../api/imgfetch";
import { useEffect, useState, type ReactNode } from "react";
import { Heart, X } from "lucide-react";
import { createPortal } from 'react-dom';
import { useSearchParams } from "react-router-dom";
import { useAppPreferences } from "../context/useAppPreferences";

type UnsplashImage = {
  id: string;
  alt_description: string | null;
  likes: number;
  user: {
    name: string;
  };
  urls: {
    small: string;
  };
};

type UnsplashResponse = {
  results: UnsplashImage[];
};

function Modal({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: ReactNode }) {
  if (!isOpen) return null;
  return createPortal(
    <>
      <div className="fixed inset-0 bg-black/50" onClick={onClose} />
      <div className="fixed inset-0 flex items-center justify-center p-4">{children}</div>
    </>,
    document.body
  );
}

export default function Home() {
  const { settings, addHistoryEntry } = useAppPreferences();
  const [searchParams, setSearchParams] = useSearchParams();
  const activeSearch = searchParams.get("q")?.trim() || settings.defaultSearch;
  const [selectedImage, setSelectedImage] = useState<UnsplashImage | null>(null);

  const { data, isLoading, isError, error } = useQuery<UnsplashResponse, Error>({
    queryKey: ["images", activeSearch, settings.resultsPerPage],
    queryFn: () => fetchImages(activeSearch, settings.resultsPerPage),
    enabled: Boolean(activeSearch.trim()),
  });

  useEffect(() => {
    if (!data || isError) {
      return;
    }

    addHistoryEntry(activeSearch, data.results.length);
  }, [data, isError, activeSearch, addHistoryEntry]);

  const handleSearch = (nextSearch: string) => {
    setSearchParams({ q: nextSearch });
  };

  const handleImageClick = (image: UnsplashImage) => {
    if (!settings.openPreviewOnClick) {
      return;
    }

    setSelectedImage(image);
  };

  if (isLoading) return <SkeletonLoader />;
  if (isError) return <div className="h-full max-w-full flex items-center m-3"> <span className="py-2 border-2 border-red-600 rounded-2xl w-full text-center">Something went wrong: {error.message}</span></div>;

  const images = data?.results ?? [];

  return (
    <div className="app-page min-h-screen px-4 py-6 md:px-6">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6">
        <div className="rounded-3xl border border-(--app-border) bg-(--app-panel) p-5 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-blue-600">
            Discover images
          </p>
          <h1 className="mt-2 text-3xl font-bold">Search beautiful photos in seconds</h1>
          <p className="app-muted mt-3 max-w-2xl text-sm md:text-base">
            Browse curated Unsplash results, revisit saved queries, and adjust the
            experience from Settings whenever you want.
          </p>

          <ImgSearch
            key={activeSearch}
            initialValue={activeSearch}
            onSearch={handleSearch}
          />

          <div className="mt-3 flex flex-wrap items-center gap-3 text-sm">
            <span className="app-soft-pill rounded-full px-3 py-1 font-semibold">
              Showing {settings.resultsPerPage} images per search
            </span>
            {settings.openPreviewOnClick && (
              <span className="rounded-full border border-(--app-border) px-3 py-1">
                Click an image to open the preview
              </span>
            )}
          </div>
        </div>

        {images.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {images.map((image) => (
              <article
                key={image.id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-(--app-border) bg-(--app-panel-strong) shadow-md transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                <img
                  src={image.urls.small}
                  alt={image.alt_description ?? "Unsplash image"}
                  className={`h-64 w-full object-cover ${settings.openPreviewOnClick ? "cursor-zoom-in" : ""}`}
                  onClick={() => handleImageClick(image)}
                />

                <div className="flex flex-1 flex-col justify-between gap-4 p-4">
                  <p className="text-lg font-semibold">
                    {image.user.name}
                  </p>

                  <div className="app-muted flex items-center justify-between text-sm">
                    <span className="app-soft-pill rounded-full px-3 py-1 font-medium">
                      {activeSearch}
                    </span>
                    <span className="flex p-2 items-center gap-2 bg-blue-500/30 rounded-3xl"><Heart size={18} color="red" fill="red" /> {image.likes} likes</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-(--app-border) bg-(--app-panel) p-10 text-center shadow-sm">
            No images found for "{activeSearch}".
          </div>
        )}

        <Modal isOpen={Boolean(selectedImage)} onClose={() => setSelectedImage(null)}>
          <button className="absolute right-6 top-6 rounded-full bg-black/50 p-2 text-white" onClick={() => setSelectedImage(null)}>
            <X size={24} />
          </button>
          <img
            src={selectedImage?.urls.small}
            alt={selectedImage?.alt_description ?? "Unsplash image"}
            className="max-h-[90vh] w-full max-w-5xl rounded-2xl object-contain"
          />
        </Modal>
      </div>
    </div>
  );
}
