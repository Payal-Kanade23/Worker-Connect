import React, { useMemo, useState, useEffect } from "react";
import type { LucideIcon } from "lucide-react";
import { get_one_worker } from "../api/dashboard.api";
import { Link } from "react-router-dom";
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  ShieldQuestion,
  Clock,
  MapPin,
  Star,
  Briefcase,
  Wallet,
  CalendarDays,
  Navigation,
  CircleDot,
  Wrench,
  Zap,
  Droplet,
  Hammer,
  PaintBucket,
  Fan,
  Construction,
} from "lucide-react";
import { LocationMap } from "../../../ui/LocationMap";
import { useParams } from "react-router-dom";
import type { Worker } from "../api/dashboard.api";
import { useNavigate } from "react-router-dom";



 


/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */
const initials = (name = ""): string =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

const AVATAR_HUES = ["#0F5B54", "#8A4B12", "#3D4F7D", "#7A2E3B", "#4B5A1F"];
const hueFor = (id = ""): string => {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h + id.charCodeAt(i)) % AVATAR_HUES.length;
  return AVATAR_HUES[h];
};

const formatTime = (t?: string | null): string => {
  if (!t) return "—";
  const [h, m] = t.split(":");
  const hour = parseInt(h, 10);
  const suffix = hour >= 12 ? "PM" : "AM";
  const hour12 = ((hour + 11) % 12) + 1;
  return `${hour12}:${m} ${suffix}`;
};

const formatDate = (iso:string): string =>
  new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });

const formatRate = (rate: string | number): string =>
  `₹${Number(rate).toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

const EMPLOYMENT_LABEL: Record<string, string> = {
  full_time: "Full-time",
  part_time: "Part-time",
  contract: "Contract",
};




/* Best-effort icon for a service name */
const SERVICE_ICON_RULES: Array<[RegExp, LucideIcon]> = [
  [/electric/i, Zap],
  [/plumb/i, Droplet],
  [/carpent|wood/i, Hammer],
  [/paint/i, PaintBucket],
  [/mason|brick|construct/i, Construction],
  [/appliance|hvac|ac\b|fan/i, Fan],
];
const iconForService = (name = ""): LucideIcon => {
  const match = SERVICE_ICON_RULES.find(([re]) => re.test(name));
  return match ? match[1] : Wrench;
};


/* ------------------------------------------------------------------ */
/* Small building blocks                                               */
/* ------------------------------------------------------------------ */
const Avatar = ({ worker, size = 72 }: { worker: Worker; size?: number }) => {
  const dim = { width: size, height: size };
  if (worker?.profile_image) {
    return (
      <img
        src={worker?.profile_image}
        alt={worker?.name}
        style={dim}
        className="rounded-xl object-cover ring-1 ring-black/10"
      />
    );
  }
  return (
    <div
      style={{ ...dim, backgroundColor: hueFor(worker?.user_id) }}
      className="rounded-xl flex items-center justify-center text-white font-semibold ring-1 ring-black/10"
    >
      <span style={{ fontSize: size * 0.34 }}>{initials(worker?.name) || <User size={size * 0.4} />}</span>
    </div>
  );
};

const StatusPill = ({ active }: { active: boolean }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
      active ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200" : "bg-slate-100 text-slate-500 ring-1 ring-slate-200"
    }`}
  >
    <CircleDot size={12} className={active ? "text-emerald-500" : "text-slate-400"} />
    {active ? "Active" : "Inactive"}
  </span>
);

const VerifiedPill = ({ verified }: { verified: boolean }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
      verified ? "bg-amber-50 text-amber-700 ring-1 ring-amber-200" : "bg-slate-100 text-slate-400 ring-1 ring-slate-200"
    }`}
  >
    {verified ? <ShieldCheck size={12} /> : <ShieldQuestion size={12} />}
    {verified ? "Verified" : "Unverified"}
  </span>
);

interface FieldProps {
  icon: LucideIcon;
  label: string;
  value: React.ReactNode;
}

const Field = ({ icon: Icon, label, value }:FieldProps) => (
  <div className="flex items-start gap-2.5">
    <div className="mt-0.5 shrink-0 rounded-md bg-slate-100 p-1.5 text-slate-500">
      <Icon size={14} />
    </div>
    <div className="min-w-0">
      <p className="text-[11px] uppercase tracking-wide text-slate-400">{label}</p>
      <p className="truncate text-sm font-medium text-slate-800">{value}</p>
    </div>
  </div>
);


/* ------------------------------------------------------------------ */
/* Detail panel                                                        */
/* ------------------------------------------------------------------ */

const WorkerDetail = ({ worker }: { worker: Worker }) => {
  const navigate = useNavigate();

  return (
    <div
      key={worker?.user_id}
      className="min-h-screen space-y-6  p-4 text-[#263638] sm:p-6 animate-[fadeIn_.25s_ease-out]"
    >
      {/* Back button */}
     

      {/* Profile Header */}
      <div className="overflow-hidden rounded-2xl border border-[#D7E2E1] bg-white shadow-sm">
        <div className="h-2 bg-[#0D9488]" />

        <div className="p-5 sm:p-7">
          <div className="flex flex-col gap-6 sm:flex-row">
            <div className="flex shrink-0 flex-col items-center gap-3 sm:items-start">
              <div className="rounded-2xl border-4 border-[#D8F0EC] bg-[#E6F4F2] p-1">
                <Avatar worker={worker} size={100} />
              </div>

              <div className="flex flex-wrap justify-center gap-2">
                <StatusPill active={worker?.is_active} />
                <VerifiedPill verified={worker?.is_verified} />
              </div>
            </div>

            <div className="min-w-0 flex-1">
              <div className="mb-5 flex flex-wrap items-center gap-3">
                <h2 className="text-2xl font-bold tracking-tight text-[#263638]">
                  {worker?.name}
                </h2>
                <span className="rounded-full bg-[#263638] px-3 py-1 text-xs font-semibold capitalize text-white">
                  {worker?.role}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field icon={Mail} label="Email" value={worker?.email} />
                <Field icon={Phone} label="Phone" value={worker?.phone} />
                <Field
                  icon={CalendarDays}
                  label="Joined"
                  value={formatDate(worker?.created_at)}
                />
                 <Link
                  to={`/book/worker/${worker.worker_id}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] hover:shadow-md"
                >
                  Book a Service →
                </Link>
              </div>

              
               
              
            </div>
          </div>
        </div>
      </div>

      {/* Worker Details */}
      <div className="rounded-2xl border border-[#D7E2E1] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-[#DDF3EF] p-2 text-[#0D9488]">
            <Briefcase size={18} />
          </div>
          <div>
            <h3 className="font-bold text-[#263638]">Worker Details</h3>
            <p className="text-xs text-[#829294]">
              Employment and professional information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
          <Field
            icon={Briefcase}
            label="Employment"
            value={
              EMPLOYMENT_LABEL[worker?.employment_type] ??
              worker?.employment_type
            }
          />
          <Field
            icon={Wallet}
            label="Hourly Rate"
            value={formatRate(worker?.hourly_rate)}
          />
          <Field
            icon={Clock}
            label="Hours / Day"
            value={`${worker?.hour_per_day} hrs`}
          />
          <Field
            icon={Clock}
            label="Availability"
            value={`${formatTime(worker?.available_from)} – ${formatTime(worker?.available_to)}`}
          />
          <Field
            icon={Star}
            label="Rating"
            value={`${worker?.rating_avg} / 5`}
          />
        </div>
      </div>

      {/* Services */}
      {worker?.services?.length > 0 && (
        <div className="rounded-2xl border border-[#D7E2E1] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-lg bg-[#DDF3EF] p-2 text-[#0D9488]">
              <Wrench size={18} />
            </div>
            <div>
              <h3 className="font-bold text-[#263638]">Services Offered</h3>
              <p className="text-xs text-[#829294]">
                Services this worker provides
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {worker.services.map((s, i) => {
              const Icon = iconForService(s.name);

              return (
                <div
                  key={i}
                  className="group flex items-center gap-3 rounded-xl border border-[#DCE7E5] bg-[#F7FAFA] px-4 py-3 transition hover:border-[#0D9488] hover:bg-[#EAF6F4]"
                >
                  <div className="rounded-lg bg-[#DDF3EF] p-2 text-[#0D9488] transition group-hover:bg-[#0D9488] group-hover:text-white">
                    <Icon size={18} />
                  </div>
                  <span className="text-sm font-semibold text-[#344548]">
                    {s.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Location */}
      <div className="overflow-hidden rounded-2xl border border-[#D7E2E1] bg-white p-5 shadow-sm sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="rounded-lg bg-[#DDF3EF] p-2 text-[#0D9488]">
            <MapPin size={18} />
          </div>
          <div>
            <h3 className="font-bold text-[#263638]">Worker Location</h3>
            <p className="text-xs text-[#829294]">
              Location and service coverage
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-xl border border-[#D7E2E1]">
          <LocationMap
            latitude={worker.latitude}
            longitude={worker.longitude}
          />
        </div>
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Root — this page is landed on directly (e.g. from a "View profile"  */
/* action elsewhere), so it renders one worker's full profile.         */
/* Pass the worker record in as a prop from your router/data fetch;    */
/* the sample record is only a fallback for preview purposes.          */
/* ------------------------------------------------------------------ */
export default function WorkerProfile() {

  const {userId} = useParams()
  const [worker ,setWorker ] = useState<Worker>();
  const [loading , setLoading]= useState(false)

   useEffect(() => {
      fetchWorker();
    }, [userId]);
  
    const fetchWorker = async () => {
      try {
        setLoading(true);
        const res = await get_one_worker(userId!);
        console.log(res.data)
        setWorker(res.data);
        
      } catch (error) {
        console.log('error:', error);
      } finally {
        setLoading(false);
      }
    };

      const navigate = useNavigate();
  return (
  
  <div className="min-h-screen mx-50  p-4 sm:p-8 bg-[#F0FAF9]">


  <div className="mx-auto flex max-w-6xl items-start gap-5">

    <button
      onClick={() => navigate(-1)}
      className="mt-1 inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#CBD5D5] bg-white px-4 py-2 text-sm font-medium text-[#344548] transition hover:border-[#0D9488] hover:bg-[#E6F4F2]"
    >
      ← Back
    </button>

    <div className="min-w-0 flex-1">
      {loading ? (
        <div>Loading...</div>
      ) : worker ? (
        <WorkerDetail worker={worker} />
      ) : (
        <div>Worker not found</div>
      )}
    </div>

  </div>
</div>
)
}