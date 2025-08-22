export function Footer() {
  return (
    <footer className="mt-16 border-t">
      <div className="container py-8 text-sm text-gray-600 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} Southeast RE News</p>
        <p>Headlines belong to their respective publishers. We only link and excerpt.</p>
      </div>
    </footer>
  );
}
