"use client";

interface UrlCardProps {
  original: string;
  short: string;
}

export default function UrlCard({ original, short }: UrlCardProps) {
  const copyToClipboard = () => {
    navigator.clipboard.writeText(short);
    alert("Short link copied!");
  };

  return (
    <div className="bg-white p-4 shadow rounded mb-3">
      <p className="text-sm text-gray-500 truncate">Original: {original}</p>
      <div className="flex items-center justify-between mt-2">
        <a
          href={short}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 underline"
        >
          {short}
        </a>
        <button
          onClick={copyToClipboard}
          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
        >
          Copy
        </button>
      </div>
    </div>
  );
}
