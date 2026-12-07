export default function About() {
  return (
    <section id="about" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-700">About</h2>
            <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">A bit about me</p>
            <div className="mt-6 space-y-4 leading-relaxed text-slate-600">
              <p>I&apos;m an AI Engineering trainee based in Port Harcourt, Rivers State, on the AI Engineering pathway at Talent Nation.</p>
              <p>I&apos;m building my skills by exploring how software and AI can be used to create useful applications. I enjoy learning through practical projects and steadily growing as a developer.</p>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">What I&apos;m learning</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {['AI engineering', 'Web application development', 'UI implementation', 'API design and integration'].map((item) => (
                <li key={item} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-teal-700" />{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
