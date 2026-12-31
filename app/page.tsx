
import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Understand your starting point",
    description:
      "Identify the knowledge and transferable skills you already have through your education and experience.",
  },
  {
    number: "02",
    title: "Identify your skill gaps",
    description:
      "Compare your current capabilities with the skills expected for your target career.",
  },
  {
    number: "03",
    title: "Build job-ready skills",
    description:
      "Follow a structured learning pathway with relevant resources, practice and projects.",
  },
];

const skills = [
  "Excel",
  "SQL",
  "Data Analysis",
  "Business Knowledge",
  "Data Visualisation",
];

export default function HomePage() {
  return (
    <div className="overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section className="relative bg-slate-50">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 lg:px-8 lg:py-28">

          <div>
            <div className="mb-6 inline-flex items-center rounded-full border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-800">
              Education meets employment
            </div>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
              Your education has value.
              <span className="text-blue-700">
                {" "}Make it work for your career.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
              Translate what you have learned into the skills
              employers need. Discover your skill gaps and
              follow a structured pathway towards your
              target career.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="/courses"
                className="rounded-lg bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-800"
              >
                Explore Career Pathways
              </Link>

              <Link
                href="#how-it-works"
                className="rounded-lg border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-500 hover:text-blue-700"
              >
                Discover How It Works
              </Link>
            </div>

            <p className="mt-6 text-sm text-slate-500">
              Start with your existing knowledge. Build from there.
            </p>
          </div>

          {/* VISUAL SKILL-TO-JOB REPRESENTATION */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 h-40 w-40 rounded-full bg-blue-100 blur-3xl" />
            <div className="absolute -bottom-8 -right-8 h-40 w-40 rounded-full bg-indigo-100 blur-3xl" />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-xl sm:p-8">

              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-900">
                    Your career pathway
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    An illustrative learning journey
                  </p>
                </div>

                <div className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700">
                  Career map
                </div>
              </div>

              <div className="mt-8 rounded-xl bg-slate-50 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Your starting point
                </p>

                <h3 className="mt-2 text-xl font-bold text-slate-900">
                  B.Com Graduate
                </h3>

                <p className="mt-2 text-sm text-slate-600">
                  Business fundamentals, accounting and commerce knowledge.
                </p>
              </div>

              <div className="flex justify-center py-3">
                <div className="h-8 w-px bg-blue-300" />
              </div>

              <div className="rounded-xl border border-blue-200 bg-blue-50/70 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
                  Skills to develop
                </p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-blue-100 bg-white px-3 py-2 text-xs font-medium text-blue-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex justify-center py-3">
                <div className="h-8 w-px bg-blue-300" />
              </div>

              <div className="rounded-xl bg-slate-900 p-5 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
                  Target career
                </p>

                <h3 className="mt-2 text-xl font-bold">
                  Data Analyst
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                  Apply business understanding and analytical skills
                  to solve real-world problems.
                </p>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
              The challenge
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Having a degree and having job-ready skills
              are not always the same thing.
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-600">
              Graduates often struggle to understand how their
              academic knowledge connects to actual job
              requirements. The result is uncertainty about
              what to learn, where to start and how to demonstrate
              their capabilities.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="text-3xl font-bold text-blue-700">01</div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Unclear career direction
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Not knowing which roles align with existing
                education and knowledge.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="text-3xl font-bold text-blue-700">02</div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Unidentified skill gaps
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Difficulty understanding the difference between
                current abilities and job expectations.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 p-7">
              <div className="text-3xl font-bold text-blue-700">03</div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Fragmented learning
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                Learning from disconnected resources without
                a clear connection to career outcomes.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
              Our approach
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              A clearer path from education to employment.
            </h2>

            <p className="mt-5 leading-7 text-slate-600">
              Move from understanding your existing knowledge
              to developing the capabilities required for your
              chosen career.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {steps.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-slate-200 bg-white p-8"
              >
                <p className="text-3xl font-bold text-blue-700">
                  {step.number}
                </p>

                <h3 className="mt-6 text-xl font-bold text-slate-900">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* CAREER PATHWAY PREVIEW */}
      <section id="pathways" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:px-8">

          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-blue-700">
              Career pathways
            </p>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Start with what you know. Move towards what you want.
            </h2>

            <p className="mt-6 leading-8 text-slate-600">
              Your educational background can be the starting
              point for a new career direction. We connect
              existing knowledge with the skills, resources
              and practical learning needed for your target role.
            </p>

            <Link
              href="/courses"
              className="mt-8 inline-flex rounded-lg bg-blue-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Explore Learning Pathways
            </Link>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-8">
            <div className="flex items-center justify-between">
              <p className="text-sm font-semibold text-slate-900">
                Featured pathway
              </p>

              <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
                Pilot pathway
              </span>
            </div>

            <h3 className="mt-7 text-2xl font-bold text-slate-950">
              B.Com to Data Analyst
            </h3>

            <p className="mt-3 text-sm leading-7 text-slate-600">
              Connect your commerce and business knowledge
              with data analysis, reporting and visualisation.
            </p>

            <div className="mt-7 space-y-4">
              {[
                "Business and commerce fundamentals",
                "Spreadsheet and data handling",
                "SQL and database fundamentals",
                "Data visualisation and reporting",
                "Practical analytical projects",
              ].map((item, index) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-800">
                    {index + 1}
                  </span>

                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="bg-slate-950 py-20">
        <div className="mx-auto max-w-4xl px-6 text-center">

          <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
            Your next step starts here
          </p>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Your degree is a starting point.
            Your skills shape what comes next.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-300">
            Discover how your existing knowledge can connect
            to a career pathway and the skills required to
            move forward.
          </p>

          <Link
            href="/courses"
            className="mt-9 inline-flex rounded-lg bg-blue-600 px-7 py-4 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            Explore Career Pathways
          </Link>

        </div>
      </section>

    </div>
  );
}
