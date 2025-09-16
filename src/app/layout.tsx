export const metadata = {
  title: "Link Shortener",
  description: "Simple URL Shortener with Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-blue-600 p-4 text-white font-bold text-xl">
          Link Shortener
        </nav>
        <main className="max-w-2xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
