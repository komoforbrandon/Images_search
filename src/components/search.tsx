import { Search } from "lucide-react";
import { useState } from "react";

type SearchProps = {
  initialValue: string;
  onSearch: (value: string) => void;
}

export default function ImgSearch({ initialValue, onSearch }: SearchProps) {
  const [search, setSearch] = useState(initialValue);
  const [focused, setFocused] = useState(false);

  const submitSearch = () => {
    const trimmedSearch = search.trim();
    if (!trimmedSearch) {
      return;
    }

    setSearch(trimmedSearch);
    onSearch(trimmedSearch);
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submitSearch();
      }}
      className={`mx-auto my-3 flex w-full max-w-3xl items-center rounded-3xl border pl-3 py-1 pr-1 shadow-sm transition ${
        focused
          ? "border-blue-500 bg-(--app-panel-strong)"
          : "border-(--app-border) bg-(--app-panel)"
      }`}
    >
      <input
        type="search"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder="Search for an image..."
        className="w-full border-none bg-transparent p-1 text-lg outline-none placeholder:text-slate-400"
      />
      <button
        type="submit"
        className="cursor-pointer rounded-full bg-blue-600 p-3 text-white transition hover:bg-blue-800"
        aria-label="Search for images"
      >
        <Search size={20} />
      </button>
    </form>
  );
}
