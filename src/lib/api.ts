export async function shortenUrl(longUrl: string) {
  const res = await fetch(`https://api.shrtco.de/v2/shorten?url=${longUrl}`);
  if (!res.ok) throw new Error("Failed to shorten URL");
  return res.json();
}
