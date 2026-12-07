export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-teal-50 via-white to-amber-50 p-8 shadow-sm sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-700">Contact</h2>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Let&apos;s connect</p>
            <p className="mt-4 text-slate-600">Get in touch or find me on GitHub and LinkedIn.</p>
            <a href="mailto:praisben.w@gmail.com" className="mt-8 inline-flex items-center justify-center rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800">Email me</a>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm text-slate-600">
              <a href="mailto:praisben.w@gmail.com" className="transition hover:text-teal-800">praisben.w@gmail.com</a>
              <a href="https://github.com/Praiseben-w" target="_blank" rel="noreferrer" className="transition hover:text-teal-800">GitHub</a>
              <a href="https://www.linkedin.com/in/praise-ben-woko-8639b5151/" target="_blank" rel="noreferrer" className="transition hover:text-teal-800">LinkedIn</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
