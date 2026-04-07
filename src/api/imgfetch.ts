export default async function fetchImages(search: string, perPage = 12) {
  const query = new URLSearchParams({
    query: search,
    page: "1",
    per_page: String(perPage),
    client_id: import.meta.env.VITE_UNSPLASH_ACCESS_KEY,
  });

  const response = await fetch(`https://api.unsplash.com/search/photos?${query.toString()}`);
  const data = await response.json();
  return data
}       
