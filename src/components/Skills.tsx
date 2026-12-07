const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "Node.js", "Tailwind CSS", "HTML & CSS"],
  },
  {
    title: "Backend",
    skills: ["Node.js", "Python", "PostgreSQL", "REST APIs"],
  },
  {
    title: "Tools & Platforms",
    skills: ["Git & GitHub", "Vercel", "Figma"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-teal-700">
            Skills
          </h2>
          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Technologies I work with
          </p>
          <p className="mt-4 text-slate-600">
            A selection of languages, frameworks, and tools I use to bring ideas
            to life.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-200 bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-slate-900">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-full border border-slate-200 bg-slate-100/70 px-3 py-1.5 text-sm text-slate-600"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
