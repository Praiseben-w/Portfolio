export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 pt-20">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-10%] h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-teal-200/50 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-5%] h-[400px] w-[400px] rounded-full bg-amber-100/80 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-3xl text-center">
        <p className="mb-4 inline-flex items-center rounded-full border border-teal-700/15 bg-teal-700/5 px-4 py-1.5 text-sm text-teal-800">
          AI Engineering pathway · Talent Nation
        </p>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
          Hi, I&apos;m{" "}
          <span className="bg-gradient-to-r from-teal-700 to-emerald-500 bg-clip-text text-transparent">
            Praise Ben-woko
          </span>
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl">
          AI engineering trainee learning to build useful web apps.
        </p>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#projects"
            className="inline-flex w-full items-center justify-center rounded-lg bg-teal-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-800 sm:w-auto"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex w-full items-center justify-center rounded-lg border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100 sm:w-auto"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
