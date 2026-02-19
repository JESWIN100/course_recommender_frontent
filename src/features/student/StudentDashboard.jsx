import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { fetchMyResult } from "../../store/store";

export default function StudentDashboard() {
  const dispatch = useDispatch();
  const { user } = useSelector(s => s.auth);
  const { result, recommendedCourses } = useSelector(s => s.questionnaire);
  const done = user?.hasCompletedQuestionnaire || !!result;

  useEffect(() => { if (user?.hasCompletedQuestionnaire && !result) dispatch(fetchMyResult()); }, [user, result, dispatch]);

  const card = "rounded-2xl border border-white/5 p-6";
  const cardBg = { background:"rgba(255,255,255,0.03)" };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Welcome */}
      <div className="mb-8">
        <p className="text-teal-500 text-sm font-semibold mb-1">Welcome back</p>
        <h1 className="text-3xl font-black text-white">{user?.name} 👋</h1>
        <p className="text-slate-500 mt-1">Your personalised IT learning hub at CyberSquare.</p>
      </div>

      {/* Status cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className={`${card} ${done ? "border-teal-500/30" : "border-teal-500/20"}`} style={cardBg}>
          <div className="flex items-start justify-between mb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl" style={{ background:"rgba(13,148,136,0.15)" }}>{done ? "✅" : "📋"}</div>
            {done && <span className="text-xs font-semibold text-teal-400 bg-teal-500/10 px-2.5 py-1 rounded-full">Complete</span>}
          </div>
          <h2 className="font-bold text-white mb-1">{done ? "Assessment Complete" : "Take the Assessment"}</h2>
          <p className="text-sm text-slate-500 mb-4">{done ? "Your personalised course map is ready." : "Answer 8 questions to unlock your personalised course recommendations."}</p>
          <Link to={done ? "/student/result" : "/student/questionnaire-instructions"}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white transition hover:opacity-90"
            style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
            {done ? "View Results →" : "Start Now →"}
          </Link>
        </div>

        <div className={card} style={cardBg}>
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-4" style={{ background:"rgba(56,189,248,0.1)" }}>📚</div>
          <h2 className="font-bold text-white mb-1">Browse All Courses</h2>
          <p className="text-sm text-slate-500 mb-4">Explore 20+ IT courses across Cybersecurity, Cloud, AI, Web Dev and more.</p>
          <Link to="/student/courses"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold border border-white/10 text-slate-300 hover:border-teal-500/50 transition"
            style={{ background:"rgba(255,255,255,0.03)" }}>
            Explore Courses →
          </Link>
        </div>
      </div>

      {/* Top recommendations */}
      {done && recommendedCourses.length > 0 && (
        <>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-white text-lg">🎯 Your Top Picks</h2>
            <Link to="/student/result" className="text-xs text-teal-400 hover:text-teal-300 transition">See all →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {recommendedCourses.slice(0,3).map((c,i) => (
              <div key={c._id} className="rounded-2xl border border-white/5 overflow-hidden hover:border-teal-500/30 transition" style={{ background:"rgba(255,255,255,0.02)" }}>
                {i === 0 && <div className="px-3 py-1 text-xs font-bold text-center text-yellow-900" style={{ background:"linear-gradient(90deg,#fbbf24,#f59e0b)" }}>🏆 TOP PICK</div>}
                <div className="p-4">
                  <span className="text-xs font-semibold text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded-full">{c.category}</span>
                  <h3 className="font-bold text-white text-sm mt-2 mb-1 leading-snug">{c.title}</h3>
                  <p className="text-xs text-slate-500">{c.level} · {c.duration}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-teal-400 font-black text-sm">₹{c.price?.toLocaleString()}</span>
                    <span className="text-yellow-400 text-xs font-semibold">★ {c.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* AI hint */}
      <div className="mt-8 rounded-2xl border border-teal-500/20 p-4 flex items-center gap-4" style={{ background:"rgba(13,148,136,0.05)" }}>
        <span className="text-2xl shrink-0">🤖</span>
        <div>
          <p className="text-sm font-semibold text-teal-300">Cyra AI Assistant is active</p>
          <p className="text-xs text-slate-500 mt-0.5">Click the 🤖 button (bottom-right) to ask Cyra anything about courses, career paths or how to use this platform.</p>
        </div>
      </div>
    </div>
  );
}
