import { BriefcaseBusiness, HeartHandshake, ShieldCheck, UsersRound } from "lucide-react";
import { Link } from "react-router-dom";

const values = [
  { icon: UsersRound, title: "People first", text: "We make it easier for customers to discover capable local professionals." },
  { icon: ShieldCheck, title: "Built on trust", text: "Clear profiles and service information help every booking start with confidence." },
  { icon: HeartHandshake, title: "Better connections", text: "We help workers showcase their skills and create lasting customer relationships." },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#f4f8f7] px-4 py-12 text-[#1f2933] sm:px-6 lg:px-8">
      <section className="mx-auto max-w-6xl">
        <div className="overflow-hidden rounded-3xl bg-[#12302f] px-6 py-14 text-white sm:px-12 lg:px-16">
          <p className="text-xs font-semibold uppercase tracking-[.22em] text-teal-200">About Worker Connect</p>
          <div className="mt-6 max-w-3xl">
            <h1 className="text-balance text-4xl font-semibold tracking-tight sm:text-5xl">Good work starts with the right connection.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-teal-50/80">Worker Connect brings skilled local professionals and customers together in one simple, trustworthy place.</p>
          </div>
        </div>

        <section className="grid gap-6 py-12 lg:grid-cols-[1.1fr_.9fr]">
          <div className="rounded-2xl border border-teal-950/10 bg-white p-7 shadow-sm sm:p-9">
            <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-teal-100 text-[#0f766e]"><BriefcaseBusiness size={22} /></div>
            <h2 className="text-2xl font-semibold">What we do</h2>
            <p className="mt-4 leading-7 text-slate-600">From home repairs and electrical work to teaching, care, and creative services, Worker Connect helps people find the right professional for the job. Workers can build a profile, list their services, and receive booking requests in one place.</p>
            <Link to="/workers" className="mt-7 inline-flex rounded-lg bg-[#0f766e] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#115e59]">Explore workers <span className="ml-2">→</span></Link>
          </div>

          <div className="rounded-2xl border border-teal-950/10 bg-[#e6f4f2] p-7 sm:p-9">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#0f766e]">Our mission</p>
            <p className="mt-5 text-2xl font-medium leading-9 tracking-tight text-[#12302f]">Make reliable local services easier to find, understand, and book.</p>
            <div className="mt-8 border-t border-teal-950/10 pt-5 text-sm leading-6 text-slate-600">One platform for clear worker profiles, available services, and straightforward requests.</div>
          </div>
        </section>

        <section className="pb-12">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0f766e]">Our values</p>
          <div className="mt-5 grid gap-5 md:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <article key={title} className="rounded-2xl border border-teal-950/10 bg-white p-6 shadow-sm">
                <Icon className="text-[#0f766e]" size={24} />
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
              </article>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
