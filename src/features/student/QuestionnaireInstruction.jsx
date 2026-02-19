import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { resetQuestionnaire } from "../../store/store";

export default function QuestionnaireInstructions() {
  const dispatch = useDispatch();
  return (
    <div className="min-h-full flex items-center justify-center p-8" style={{ background:"#0a0f1e" }}>
      <div className="w-full max-w-lg rounded-2xl border border-white/5 p-10" style={{ background:"rgba(255,255,255,0.03)" }}>
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl mb-6" style={{ background:"rgba(13,148,136,0.15)" }}>📋</div>
        <h1 className="text-2xl font-black text-white mb-2">IT Career Assessment</h1>
        <p className="text-slate-400 text-sm mb-8 leading-relaxed">
          Our AI analyses your background, interests and goals across 8 carefully designed questions — including multiple-choice, yes/no and multi-select — to recommend your perfect IT learning path.
        </p>

        <div className="space-y-3 mb-8">
          {[
            ["⏱️","Takes only 3–4 minutes"],
            ["🧠","8 questions: MCQ, Yes/No & Multi-select"],
            ["🎯","Get AI-matched course recommendations instantly"],
            ["🔄","Retake anytime to update your recommendations"],
            ["🤖","Ask Cyra AI if you need help during the quiz"],
          ].map(([icon, text]) => (
            <div key={text} className="flex items-center gap-3 text-sm text-slate-300">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base" style={{ background:"rgba(13,148,136,0.1)" }}>{icon}</span>
              {text}
            </div>
          ))}
        </div>

        <Link to="/student/questionnaire" onClick={() => dispatch(resetQuestionnaire())}
          className="block w-full py-3.5 rounded-xl text-center font-bold text-sm text-white transition hover:opacity-90"
          style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
          Begin Assessment →
        </Link>
        <Link to="/student" className="block text-center mt-3 text-sm text-slate-500 hover:text-slate-300 transition">← Back to Dashboard</Link>
      </div>
    </div>
  );
}
