import { Search, Send } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/work-connect-icon-line-illustration-vector.jpg"
const productLinks = [
  { label: "Find Workers", to: "/workers" },
  { label: "Post a Job", to: "/jobs/create" },
  { label: "Booking Requests", to: "/book/request" },
  { label: "My Bookings", to: "/booked-services" },
];

const companyLinks = [
  { label: "About Us", to: "/about" },
  { label: "Careers", to: "/careers" },
  { label: "Contact", to: "/contact" },
  { label: "Help Centre", to: "/help" },
];

export default function Footer() {
  return (
    <footer className="bg-[#12302f] text-teal-50">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-2.5">
 <img className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#00b386] to-[#0f766e] text-sm font-bold text-white shadow-sm"
          src={logo}
          />              <span className="text-lg font-bold tracking-tight">Worker<span className="text-teal-300">Connect</span></span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-teal-100/70">Connecting people with dependable local professionals for work that matters.</p>
            <div className="mt-6 flex gap-2">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="rounded-lg bg-white/10 p-2.5 transition hover:bg-[#14b8a6]">Instagram </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-lg bg-white/10 p-2.5 transition hover:bg-[#14b8a6]">Linkedin </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook" className="rounded-lg bg-white/10 p-2.5 transition hover:bg-[#14b8a6]">Facebook</a>
              <a href="https://google.com" target="_blank" rel="noreferrer" aria-label="Search Worker Connect" className="rounded-lg bg-white/10 p-2.5 transition hover:bg-[#14b8a6]"><Search size={18} /></a>
            </div>
          </div>

          <FooterLinks title="Services" links={productLinks} />
          <FooterLinks title="Company" links={companyLinks} />

          <div>
            <h2 className="text-sm font-semibold text-white">Stay connected</h2>
            <p className="mt-4 text-sm leading-6 text-teal-100/70">Get platform updates, new services, and useful work tips.</p>
            <form className="mt-5 flex rounded-lg bg-white p-1" onSubmit={(event) => event.preventDefault()}>
              <input type="email" aria-label="Email address" placeholder="Your email" className="min-w-0 flex-1 bg-transparent px-3 text-sm text-[#1f2933] outline-none placeholder:text-slate-400" />
              <button type="submit" aria-label="Subscribe" className="grid h-9 w-9 place-items-center rounded-md bg-[#0f766e] text-white transition hover:bg-[#115e59]"><Send size={16} /></button>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-teal-100/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Worker Connect. All rights reserved.</p>
          <div className="flex gap-5"><Link to="/privacy" className="hover:text-teal-200">Privacy Policy</Link><Link to="/terms" className="hover:text-teal-200">Terms of Service</Link></div>
        </div>
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }: { title: string; links: { label: string; to: string }[] }) {
  return (
    <div>
      <h2 className="text-sm font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm text-teal-100/70">
        {links.map((link) => <li key={link.to}><Link className="transition hover:text-teal-200" to={link.to}>{link.label}</Link></li>)}
      </ul>
    </div>
  );
}
