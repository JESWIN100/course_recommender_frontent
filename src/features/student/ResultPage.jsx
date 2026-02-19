import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyResult } from "../../store/store";

export default function ResultPage() {
  const dispatch = useDispatch();
  const { result, recommendedCourses, loading, error } = useSelector(s => s.questionnaire);

  useEffect(() => { if (!result) dispatch(fetchMyResult()); }, [dispatch, result]);

  if (loading) return (
    <div className="min-h-full flex items-center justify-center" style={{ background:"#0a0f1e" }}>
      <div className="text-center"><div className="text-4xl animate-spin mb-3">⚙️</div><p className="text-slate-400">Loading results…</p></div>
    </div>
  );

  if (!result || error) return (
    <div className="min-h-full flex items-center justify-center p-8" style={{ background:"#0a0f1e" }}>
      <div className="text-center max-w-sm">
        <div className="text-5xl mb-4">📭</div>
        <h2 className="text-xl font-black text-white mb-2">No Results Yet</h2>
        <p className="text-slate-500 text-sm mb-6">Take the assessment first to get your personalised course recommendations.</p>
        <Link to="/student/questionnaire-instructions"
          className="px-6 py-3 rounded-xl font-bold text-sm text-white transition hover:opacity-90"
          style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
          Take the Assessment →
        </Link>
      </div>
    </div>
  );

  return (
    <div className="p-8 max-w-6xl mx-auto" style={{ background:"#0a0f1e", minHeight:"100vh" }}>
      {/* Header */}
      <div className="text-center mb-10">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4" style={{ background:"rgba(13,148,136,0.15)" }}>🎉</div>
        <h1 className="text-3xl font-black text-white mb-2">Your Personalised Course Map</h1>
        <p className="text-slate-400 max-w-lg mx-auto text-sm">
          Our AI has analysed your answers and ranked the best IT courses for your unique goals and background.
        </p>
      </div>

      {/* Course grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {recommendedCourses.map((c, i) => (
          <div key={c._id}
            className="rounded-2xl border overflow-hidden flex flex-col hover:border-teal-500/40 transition"
            style={{ background:"rgba(255,255,255,0.025)", borderColor: i === 0 ? "rgba(251,191,36,0.4)" : "rgba(255,255,255,0.06)" }}>

            {i === 0 && (
              <div className="px-3 py-1.5 text-xs font-bold text-center" style={{ background:"linear-gradient(90deg,#f59e0b,#fbbf24)", color:"#1c1917" }}>
                🏆 BEST MATCH — TOP RECOMMENDATION
              </div>
            )}
            {i === 1 && (
              <div className="px-3 py-1.5 text-xs font-bold text-center" style={{ background:"rgba(148,163,184,0.15)", color:"#94a3b8" }}>
                🥈 STRONG MATCH
              </div>
            )}

            <img src={c.thumbnail || `https://via.placeholder.com/400x200/0d9488/ffffff?text=${encodeURIComponent(c.title)}`}
              alt={c.title} className="w-full h-36 object-cover" />

            <div className="p-5 flex flex-col flex-1">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-bold px-2.5 py-1 rounded-full" style={{ background:"rgba(13,148,136,0.15)", color:"#0d9488" }}>{c.category}</span>
                {c.badge && <span className="text-xs font-semibold text-yellow-400">{c.badge}</span>}
              </div>
              <h3 className="font-black text-white text-sm leading-snug mb-1">{c.title}</h3>
              <p className="text-xs text-slate-500 mb-1">by {c.instructor}</p>
              <p className="text-xs text-slate-500 flex-1 line-clamp-2 mb-4">{c.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-slate-400">{c.level}</span>
                <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-slate-400">{c.duration}</span>
                <span className="text-xs px-2 py-0.5 rounded-full text-yellow-400 border border-yellow-500/20">★ {c.rating}</span>
              </div>

              <div className="flex items-center justify-between">
                <span className="font-black text-teal-400 text-base">₹{c.price?.toLocaleString()}</span>
                <a 
                href="https://cybersquare.pro/contact.html"
                  className="text-xs px-3 py-2 rounded-xl font-bold text-white transition hover:opacity-90"
                  style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
                  Enroll →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link to="/student/questionnaire-instructions" className="text-sm text-teal-400 hover:text-teal-300 transition">🔄 Retake the assessment</Link>
      </div>
    </div>
  );
}
