import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { get_worker, type Worker } from "../api/dashboard.api";

const cardThemes = [
  "bg-[radial-gradient(ellipse_at_82%_42%,#1ba69c_0%,#075e59_48%,#12302f_100%)]",
  "bg-[linear-gradient(135deg,#14b8a6_0%,#0f766e_55%,#173b3a_100%)]",
  "bg-[radial-gradient(ellipse_at_80%_40%,#2a8f89_0%,#155e59_48%,#1f2933_100%)]",
];

export default function Workers() {
  const [workers, setWorkers] = useState<Worker[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWorkers = async () => {
      try {
        const response = await get_worker();
        setWorkers(response.data);
      } catch (err) {
        console.error("Unable to load workers:", err);
        setError("We could not load the worker directory. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchWorkers();
  }, []);

  return (
<section className="min-h-screen overflow-x-hidden bg-[#f9fbfb] px-4 py-12 pb-20">
          <div className="pointer-events-none absolute left-1/2 top-[20%] -z-10 h-[65%] w-[85%] -translate-x-1/2 bg-[#99d9d3] opacity-35 blur-[110px]" />

      <div className="mx-auto max-w-7xl">
        <header className="mx-auto max-w-4xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0f766e]">
            Workforce directory
          </p>
          <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            Find the right person for your next project
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-balance text-sm leading-6 text-[#52616b] sm:text-base">
            Browse all available workers, their services, and hourly rates.
          </p>
        </header>

        {loading && (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="aspect-[0.88] min-h-[390px] animate-pulse rounded-2xl bg-slate-200" />
            ))}
          </div>
        )}

        {!loading && error && (
          <div className="mx-auto mt-10 max-w-xl rounded-xl border border-red-200 bg-red-50 px-6 py-5 text-center text-sm text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && workers.length === 0 && (
          <div className="mx-auto mt-10 max-w-xl rounded-xl border border-slate-200 bg-white px-10 py-16 text-center shadow-sm">
            <p className="text-xl font-semibold">No workers listed yet</p>
            <p className="mt-2 text-sm text-[#52616b]">Check back once profiles are added.</p>
          </div>
        )}

        {!loading && !error && workers.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {workers.map((worker, index) => (
              <article
                key={worker.user_id}
                className={`group relative aspect-[0.88] min-h-[390px] overflow-hidden rounded-2xl p-6 text-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${cardThemes[index % cardThemes.length]}`}
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-white/70">Available worker</p>
                    <h2 className="mt-2 truncate text-2xl font-semibold tracking-tight">{worker.name}</h2>
                    <p className="mt-1 truncate text-sm text-white/75">{worker.email}</p>
                  </div>
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/30 bg-white/10 text-lg font-semibold">
                    {worker.name?.charAt(0)?.toUpperCase() || "W"}
                  </div>
                </div>

                <div className="relative z-10 mt-8 flex items-center">
                  <div className="pr-6">
                    <p className="text-3xl font-semibold tracking-tight">₹{worker.hourly_rate}</p>
                    <p className="mt-1 text-xs text-white/70">hourly rate</p>
                  </div>
                  <div className="h-12 w-px bg-white/35" />
                  <div className="pl-6">
                    <p className="text-lg font-medium capitalize">{worker.employment_type}</p>
                    <p className="mt-1 text-xs text-white/70">employment type</p>
                  </div>
                </div>

                <div className="absolute inset-x-10 bottom-0 top-[52%] rounded-t-3xl bg-white/15" />
                <div className="absolute inset-x-5 bottom-0 top-[56%] rounded-t-3xl bg-white/25" />
                <div className="absolute inset-x-3 bottom-0 top-[60%] rounded-t-3xl bg-white/35" />

                <div className="absolute inset-x-0 bottom-0 top-[64%] rounded-t-2xl bg-white/95 p-5 text-[#1f2933]">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#0f766e]">Services</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {worker.services?.slice(0, 4).map((service) => (
                      <span key={service.id} className="rounded-full bg-[#ccfbf1] px-2.5 py-1 text-xs font-medium text-[#115e59]">
                        {service.name}
                      </span>
                    ))}
                    {!worker.services?.length && <span className="text-sm text-[#52616b]">Services not added yet</span>}
                  </div>
                  <Link
                    to={`/view/user/${worker.user_id}`}
                    className="absolute inset-x-5 bottom-5 flex items-center justify-between border-t border-slate-200 pt-4 text-sm font-semibold transition hover:text-[#0f766e]"
                  >
                    View profile <span className="text-lg transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
