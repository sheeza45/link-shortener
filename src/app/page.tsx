"use client";

import { useState } from "react";
import UrlForm from "../components/UrlForm";
import UrlCard from "../components/UrlCard";
import { shortenUrl } from "../lib/api";

export default function HomePage() {
  const [links, setLinks] = useState<{ original: string; short: string }[]>([]);

  const handleShorten = async (url: string) => {
    try {
      const data = await shortenUrl(url);
      const shortLink = data.result.full_short_link;
      setLinks([{ original: url, short: shortLink }, ...links]);
    } catch (error) {
      alert("Invalid URL or API error.");
    }
  };

  return (
    <div>
      <UrlForm onShorten={handleShorten} />
      <div>
        {links.length === 0 ? (
          <p className="text-gray-500">No links yet. Try shortening one!</p>
        ) : (
          links.map((link, idx) => (
            <UrlCard key={idx} original={link.original} short={link.short} />
          ))
        )}
      </div>
    </div>
  );
}
