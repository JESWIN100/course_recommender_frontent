// ── AdminDashboard.jsx ────────────────────────────────────────────────────────
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchDashboard } from "../../store/store";

export function AdminDashboard() {
  const dispatch = useDispatch();
  const { dashboard, loading } = useSelector(s => s.admin);
  useEffect(() => { dispatch(fetchDashboard()); }, [dispatch]);

  if (loading || !dashboard) return (
    <div className="flex items-center justify-center min-h-full" style={{ background:"#0a0f1e" }}>
      <div className="text-center"><div className="text-4xl animate-spin mb-3">⚙️</div><p className="text-slate-400">Loading…</p></div>
    </div>
  );
  const { stats, topCategories } = dashboard;
  const statCards = [
    ["Total Students", stats.totalStudents, "#38bdf8"],
    ["Completed Assessment", stats.completedQuestionnaire, "#0d9488"],
    ["Pending", stats.pendingQuestionnaire, "#f59e0b"],
    ["Completion Rate", `${stats.completionRate}%`, "#a78bfa"],
    ["Total Courses", stats.totalCourses, "#38bdf8"],
    ["Active Questions", stats.totalQuestions, "#0d9488"],
  ];

  return (
    <div className="p-8 max-w-5xl mx-auto" style={{ minHeight:"100vh" }}>
      <h1 className="text-2xl font-black text-white mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {statCards.map(([label, val, color]) => (
          <div key={label} className="rounded-2xl border border-white/5 p-5" style={{ background:"rgba(255,255,255,0.03)" }}>
            <p className="text-xs text-slate-500 mb-1">{label}</p>
            <p className="text-3xl font-black" style={{ color }}>{val}</p>
          </div>
        ))}
      </div>
      <div className="rounded-2xl border border-white/5 p-6" style={{ background:"rgba(255,255,255,0.02)" }}>
        <h2 className="font-bold text-white mb-5">📊 Top Recommended Categories</h2>
        {topCategories.length === 0 ? (
          <p className="text-slate-500 text-sm">No data yet — students need to complete the assessment.</p>
        ) : topCategories.map(({ name, count }, i) => {
          const pct = Math.round(count / topCategories[0].count * 100);
          return (
            <div key={name} className="flex items-center gap-4 mb-3">
              <span className="text-xs text-slate-500 w-4">{i+1}</span>
              <span className="text-sm text-slate-300 w-44 truncate">{name}</span>
              <div className="flex-1 h-2 rounded-full" style={{ background:"rgba(255,255,255,0.06)" }}>
                <div className="h-2 rounded-full transition-all" style={{ width:`${pct}%`, background:"linear-gradient(90deg,#0d9488,#38bdf8)" }} />
              </div>
              <span className="text-xs text-teal-400 w-5">{count}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
export default AdminDashboard;
