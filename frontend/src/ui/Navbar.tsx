import { useState } from "react";
import {
  Bell,
  ChevronDown,
  Menu,
  Search,
  LogIn,
  LogOut,
  Send,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Link, NavLink } from "react-router-dom";
import { useAuth, type CurrentUser } from "../context/authContext";
import logo from "../assets/work-connect-icon-line-illustration-vector.jpg"



type HorizontalNavbarProps = {
  user?: CurrentUser | null ;
  notificationCount?: number;
};

const userNavItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Find Workers", to: "/workers" },
 
];
const workerItems =[
 { label: "Dashboard", to: "/dashboard" },
  { label: "My Bookings", to: "/booked/request" },

]
const LoginUserItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Find Workers", to: "/workers" },
  { label: "My Bookings", to: "/booked/request" },
 
];
const AdminNavItems = [
  { label: "Dashboard", to: "/dashboard" },
  { label: "Audit Logs", to: "/audit" },
];

export default function Navbar({
  user,
  notificationCount = 0,
}: HorizontalNavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const {logout} = useAuth();
  const isRegularUser = user?.role === "customer" || user?.role === "worker";

const handleLogout = () =>{
  try{
   
    logout();

  }catch(error){
  console.log(error)
  }
 

}

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-50 bg-white shadow-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Logo */}
        <Link to="/dashboard" className="flex shrink-0 items-center gap-2.5">
          <img className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-[#00b386] to-[#0f766e] text-sm font-bold text-white shadow-sm"
          src={logo}
          />

          <div>
            <p className="text-base font-bold tracking-tight text-[#172b2a]">
              Worker<span className="text-[#00a884]">Connect</span>
            </p>
            <p className="text-[9px] font-medium uppercase tracking-[0.16em] text-slate-400">
              Find skilled workers
            </p>
          </div>
        </Link>

        {/* Desktop menu */}


        <nav className="hidden items-center gap-7 lg:flex">
          {!user ? userNavItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          )):
          (isRegularUser && user.role == "customer") ? 
             LoginUserItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          )):
          (isRegularUser && user.role == "worker") ?
          workerItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))
          
          :
          AdminNavItems.map((item)=>(
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))
          
        }
        </nav>



        {/* Right area */}
        <div className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            aria-label="Search"
            className="hidden rounded-full p-1.5 text-slate-500  transition hover:bg-teal-50 hover:text-[#007f67] sm:block"
          >
            {user ? 
            <button
  type="button"
  onClick={handleLogout}
  className="rounded-lg p-2 text-slate-500 transition hover:bg-red-50 hover:text-red-600"
  aria-label="Log out"
>
  <LogOut size={20} />
</button>
            :<p><Link to="/login">Login/Sign Up</Link></p> }
            
          </button>

{
  isRegularUser && 
  <NavLink
  to="/book/request"
  className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0f766e]"
>
  <Send size={18} strokeWidth={1.8} />

</NavLink>

}

{(isRegularUser && user.role == "worker") &&
<>

 <Link
            to="/payment/notification"
            aria-label="Notifications"
            className="relative rounded-full p-2.5 text-slate-500 transition hover:bg-teal-50 hover:text-[#007f67]"
          >
            <Bell size={20} />

            {notificationCount > 0 && (
              <span className="absolute right-1 top-1 grid min-w-4 place-items-center rounded-full bg-[#00a884] px-1 text-[9px] font-bold text-white ring-2 ring-white">
                {notificationCount > 9 ? "9+" : notificationCount}
              </span>
            )}
          </Link>
</>
 
}
          

         

          <Link
            to="/profile"
            className="ml-1 flex items-center gap-2 rounded-full border border-slate-200 py-1 pl-1 pr-2 transition hover:border-teal-300 hover:bg-teal-50"
          >
            {user?.profile_image ? (
              <img
                src={`http://localhost:5000${user.profile_image}`}
                alt={user.name ?? "User"}
                className="h-8 w-8 rounded-full object-cover"
              />
            ) : (
              <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#00b386] to-[#0f766e] text-xs font-semibold text-white">
                {user?.name?.[0]?.toUpperCase() ?? "U"}
              </div>

            )}

            <ChevronDown
              size={15}
              className="hidden text-slate-500 sm:block"
            />
          </Link>

          
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <nav className="hidden items-center gap-7 lg:flex">
          {!user ? userNavItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          )):
          (user?.role == "customer" || "worker" ) ? 
             LoginUserItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          )):
          AdminNavItems.map((item)=>(
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) =>
                `border-b-2 py-[25px] text-sm font-medium transition ${
                  isActive
                    ? "border-[#00a884] text-[#007f67]"
                    : "border-transparent text-slate-600 hover:text-[#007f67]"
                }`
              }
            >
              {item.label}
            </NavLink>
          ))
          
        }
        </nav>

      )}
    </header>
  );
}