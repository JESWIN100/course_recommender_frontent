import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchAnalytics } from "../../store/store";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts";

const COLORS = ["#0d9488","#38bdf8","#a78bfa","#f59e0b","#10b981","#f43f5e"];
const darkTooltip = { contentStyle:{ background:"#1e293b", border:"1px solid rgba(255,255,255,0.1)", borderRadius:"12px", color:"#e2e8f0", fontSize:"12px" }, cursor:{fill:"rgba(255,255,255,0.03)"} };

export default function CourseAnalytics() {
  const dispatch = useDispatch();
  const { analytics, loading } = useSelector(s => s.admin);
  useEffect(() => { dispatch(fetchAnalytics()); }, [dispatch]);

  if (loading || !analytics) return (
    <div className="flex items-center justify-center min-h-full" style={{ background:"#0a0f1e" }}>
      <div className="text-center"><div className="text-4xl animate-spin mb-3">⚙️</div><p className="text-slate-400">Loading…</p></div>
    </div>
  );

  const { courseStats, categoryDistribution, monthlyCompletions, summary } = analytics;
  const cardBg = { background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.06)" };

  return (
    <div className="p-8 max-w-6xl mx-auto" style={{ minHeight:"100vh" }}>
      <h1 className="text-2xl font-black text-white mb-6">Course Analytics</h1>

      {/* Summary */}
      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="rounded-2xl p-5" style={cardBg}>
          <p className="text-xs text-slate-500 mb-1">Total Recommendations Given</p>
          <p className="text-3xl font-black text-teal-400">{summary.totalRecommendations}</p>
        </div>
        <div className="rounded-2xl p-5" style={cardBg}>
          <p className="text-xs text-slate-500 mb-1">Assessment Completions</p>
          <p className="text-3xl font-black text-emerald-400">{summary.totalCompletions}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mb-5">
        {/* Pie */}
        <div className="rounded-2xl p-5" style={cardBg}>
          <h2 className="font-bold text-white text-sm mb-4">Recommendations by Category</h2>
          {categoryDistribution.length === 0 ? <p className="text-slate-500 text-sm">No data yet.</p> : (
            <ResponsiveContainer width="100%" height={220}>
              <PieChart><Pie data={categoryDistribution} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label={({ name }) => name}>
                {categoryDistribution.map((_,i) => <Cell key={i} fill={COLORS[i%COLORS.length]} />)}
              </Pie><Tooltip {...darkTooltip} /></PieChart>
            </ResponsiveContainer>
          )}
        </div>
        {/* Line */}
        <div className="rounded-2xl p-5" style={cardBg}>
          <h2 className="font-bold text-white text-sm mb-4">Monthly Assessment Completions</h2>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={monthlyCompletions}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:"#64748b" }} />
              <YAxis allowDecimals={false} tick={{ fontSize:11, fill:"#64748b" }} />
              <Tooltip {...darkTooltip} />
              <Line type="monotone" dataKey="count" stroke="#0d9488" strokeWidth={2} dot={{ r:4, fill:"#0d9488" }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bar chart */}
      <div className="rounded-2xl p-5 mb-5" style={cardBg}>
        <h2 className="font-bold text-white text-sm mb-4">Most Recommended Courses</h2>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={courseStats.slice(0,8)} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis type="number" allowDecimals={false} tick={{ fontSize:11, fill:"#64748b" }} />
            <YAxis dataKey="title" type="category" width={180} tick={{ fontSize:10, fill:"#94a3b8" }} />
            <Tooltip {...darkTooltip} />
            <Bar dataKey="timesRecommended" fill="#0d9488" radius={[0,6,6,0]} name="Recommended" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Table */}
      <div className="rounded-2xl overflow-hidden" style={cardBg}>
        <table className="w-full text-sm">
          <thead style={{ background:"rgba(255,255,255,0.04)" }}>
            <tr>{["Course","Category","Level","Rating","Recommended"].map(h => (
              <th key={h} className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor:"rgba(255,255,255,0.04)" }}>
            {courseStats.map(c => (
              <tr key={c._id} className="hover:bg-white/3 transition">
                <td className="px-5 py-3 font-semibold text-white">{c.title}</td>
                <td className="px-5 py-3 text-slate-500">{c.category}</td>
                <td className="px-5 py-3"><span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-slate-400">{c.level}</span></td>
                <td className="px-5 py-3 text-yellow-400 font-semibold">★ {c.rating}</td>
                <td className="px-5 py-3 font-black text-teal-400">{c.timesRecommended}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
