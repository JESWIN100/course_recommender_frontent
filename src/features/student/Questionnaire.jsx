import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchQuestions, setAnswer, nextQuestion, prevQuestion, submitQuestionnaire } from "../../store/store";

export default function Questionnaire() {
  const dispatch  = useDispatch();
  const navigate  = useNavigate();
  const { questions, currentIndex, answers, loading, submitLoading, error } = useSelector(s => s.questionnaire);

  useEffect(() => { if (!questions.length) dispatch(fetchQuestions()); }, [dispatch, questions.length]);

  if (loading) return (
    <div className="min-h-full flex items-center justify-center" style={{ background:"#0a0f1e" }}>
      <div className="text-center"><div className="text-4xl animate-spin mb-3">⚙️</div><p className="text-slate-400">Loading questions…</p></div>
    </div>
  );
  if (!questions.length) return <div className="p-8 text-slate-400 text-center">No questions found.</div>;

  const q        = questions[currentIndex];
  const saved    = answers[q._id] || {};
  const selected = saved.selected || [];
  const yesno    = saved.answer;
  const isFirst  = currentIndex === 0;
  const isLast   = currentIndex === questions.length - 1;
  const pct      = ((currentIndex + 1) / questions.length) * 100;

  // Check if current question is answered
  const isAnswered = () => {
    if (q.type === "yesno")  return !!yesno;
    if (q.type === "mcq")    return selected.length > 0;
    if (q.type === "multi")  return selected.length > 0;
    return false;
  };

  const toggleOption = (value) => {
    if (q.type === "mcq") {
      dispatch(setAnswer({ questionId:q._id, selected:[value], answer:null }));
    } else {
      const next = selected.includes(value) ? selected.filter(v => v !== value) : [...selected, value];
      dispatch(setAnswer({ questionId:q._id, selected:next, answer:null }));
    }
  };

  const answerYesNo = (ans) => {
    dispatch(setAnswer({ questionId:q._id, selected:[], answer:ans }));
  };

  const handleSubmit = async () => {
    const answersArray = Object.entries(answers).map(([questionId, val]) => ({
      questionId, selected: val.selected || [], answer: val.answer || null
    }));
    const res = await dispatch(submitQuestionnaire(answersArray));
    if (!res.error) navigate("/student/result");
  };

  return (
    <div className="min-h-full flex items-center justify-center p-6" style={{ background:"#0a0f1e" }}>
      <div className="w-full max-w-xl">

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between text-xs text-slate-500 mb-2">
            <span>Question {currentIndex + 1} of {questions.length}</span>
            <span className="text-teal-400 font-semibold">{Math.round(pct)}%</span>
          </div>
          <div className="h-1.5 rounded-full" style={{ background:"rgba(255,255,255,0.06)" }}>
            <div className="h-1.5 rounded-full transition-all duration-500" style={{ width:`${pct}%`, background:"linear-gradient(90deg,#0d9488,#38bdf8)" }} />
          </div>
          {/* Step dots */}
          <div className="flex gap-1.5 mt-3 justify-center">
            {questions.map((_, i) => (
              <div key={i} className={`rounded-full transition-all ${i === currentIndex ? "w-6 h-2" : "w-2 h-2"}`}
                style={{ background: i <= currentIndex ? "linear-gradient(90deg,#0d9488,#38bdf8)" : "rgba(255,255,255,0.1)" }} />
            ))}
          </div>
        </div>

        {/* Card */}
        <div className="rounded-2xl border border-white/5 p-8" style={{ background:"rgba(255,255,255,0.03)" }}>
          {/* Type badge */}
          <div className="flex items-center gap-2 mb-5">
            <span className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{ background:"rgba(13,148,136,0.15)", color:"#0d9488" }}>
              {q.type === "yesno" ? "YES / NO" : q.type === "multi" ? "SELECT ALL THAT APPLY" : "MULTIPLE CHOICE"}
            </span>
          </div>

          <h2 className="text-xl font-black text-white mb-2 leading-snug">{q.text}</h2>
          {q.hint && <p className="text-sm text-slate-500 mb-6">{q.hint}</p>}

          {/* YES/NO */}
          {q.type === "yesno" && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { ans:"yes", label:q.yesLabel || "Yes", icon:"✓", color:"#10b981" },
                { ans:"no",  label:q.noLabel  || "No",  icon:"✗", color:"#f43f5e" },
              ].map(({ ans, label, icon, color }) => (
                <button key={ans} onClick={() => answerYesNo(ans)}
                  className="flex flex-col items-center gap-2 py-5 rounded-xl border-2 transition font-semibold text-sm"
                  style={{
                    borderColor: yesno === ans ? color : "rgba(255,255,255,0.08)",
                    background:  yesno === ans ? `${color}18` : "rgba(255,255,255,0.02)",
                    color:       yesno === ans ? color : "#94a3b8"
                  }}>
                  <span className="text-2xl font-black" style={{ color: yesno === ans ? color : "inherit" }}>{icon}</span>
                  <span className="text-center text-xs leading-snug px-2">{label}</span>
                </button>
              ))}
            </div>
          )}

          {/* MCQ / MULTI */}
          {(q.type === "mcq" || q.type === "multi") && (
            <div className="space-y-2.5">
              {q.options?.map(opt => {
                const active = selected.includes(opt.value);
                return (
                  <button key={opt.value} onClick={() => toggleOption(opt.value)}
                    className="w-full text-left px-4 py-3.5 rounded-xl border-2 transition flex items-center gap-3"
                    style={{
                      borderColor: active ? "#0d9488" : "rgba(255,255,255,0.07)",
                      background:  active ? "rgba(13,148,136,0.1)" : "rgba(255,255,255,0.02)",
                    }}>
                    <span className={`w-5 h-5 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition ${active ? "border-teal-400" : "border-white/20"}`}
                      style={{ background: active ? "#0d9488" : "transparent" }}>
                      {active && <span className="text-white text-xs font-bold">✓</span>}
                    </span>
                    <span className="text-sm" style={{ color: active ? "#e2e8f0" : "#94a3b8" }}>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {error && <p className="text-red-400 text-sm mt-4">{error}</p>}

          {/* Nav */}
          <div className="flex items-center justify-between mt-8">
            <button onClick={() => dispatch(prevQuestion())} disabled={isFirst}
              className="px-5 py-2.5 rounded-xl text-sm border border-white/10 text-slate-400 disabled:opacity-30 hover:border-white/20 hover:text-white transition"
              style={{ background:"rgba(255,255,255,0.03)" }}>
              ← Back
            </button>
            {isLast ? (
              <button onClick={handleSubmit} disabled={submitLoading || !isAnswered()}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-40"
                style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
                {submitLoading ? "Processing…" : "🎯 Get My Recommendations"}
              </button>
            ) : (
              <button onClick={() => dispatch(nextQuestion())} disabled={!isAnswered()}
                className="px-6 py-2.5 rounded-xl text-sm font-bold text-white transition hover:opacity-90 disabled:opacity-40"
                style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
                Next →
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
