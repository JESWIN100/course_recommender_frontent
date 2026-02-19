import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/store";
import AIAssistant from "../../components/AIAssistant";

const links = [
  { to:"/student",                           label:"Dashboard",       icon:"⬡", end:true },
  { to:"/student/courses",                   label:"Browse Courses",  icon:"📚" },
  { to:"/student/questionnaire-instructions",label:"Assessment",      icon:"📋" },
  { to:"/student/result",                    label:"My Results",      icon:"🎯" },
  { to:"/student/complier",                    label:"Compiler",      icon:"👨‍💻" },
];

export default function StudentLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector(s => s.auth);

  return (
    <div className="flex min-h-screen" style={{ background:"#0a0f1e" }}>
      {/* Sidebar */}
      <aside className="w-56 flex flex-col shrink-0 border-r border-white/5" style={{ background:"#0d1525" }}>
        <div className="px-5 py-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-white text-sm" style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>CS</div>
            <div>
              <p className="font-bold text-white text-sm">CyberSquare</p>
              <p className="text-teal-500 text-xs">Student Portal</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-0.5 mt-2">
          {links.map(({ to, label, icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition ${isActive
                  ? "text-teal-300 font-semibold"
                  : "text-slate-500 hover:text-slate-200 hover:bg-white/5"}`
              }
              style={({ isActive }) => isActive ? { background:"rgba(13,148,136,0.12)" } : {}}
            >
              <span className="text-base">{icon}</span>{label}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-white/5 m-2 rounded-xl" style={{ background:"rgba(255,255,255,0.03)" }}>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0" style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)", color:"white" }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="overflow-hidden">
              <p className="text-xs font-semibold text-white truncate">{user?.name}</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
          </div>
          <button onClick={() => { dispatch(logout()); navigate("/login"); }}
            className="w-full text-xs text-slate-500 hover:text-red-400 py-1.5 px-2 rounded-lg hover:bg-red-500/10 transition text-left">
            ← Sign Out
          </button>
        </div>
      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>

      <AIAssistant />
    </div>
  );
}
