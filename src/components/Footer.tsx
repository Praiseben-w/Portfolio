export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-500 sm:flex-row">
        <p>© {year} Praise Ben-woko. All rights reserved.</p>
        <p>
          Built with <span className="text-slate-700">React</span> &{" "}
          <span className="text-slate-700">Tailwind CSS</span>
        </p>
      </div>
    </footer>
  );
}
