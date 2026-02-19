import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchQs, createQuestion, updateQuestion, deleteQuestion } from "../../store/store";

const blank = { text:"", type:"mcq", hint:"", options:[], yesLabel:"Yes", noLabel:"No", yesTags:[], noTags:[] };

export default function QuestionManager() {
  const dispatch = useDispatch();
  const { questions, loading } = useSelector(s => s.admin);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId]     = useState(null);
  const [form, setForm]         = useState(blank);

  useEffect(() => { dispatch(fetchQs()); }, [dispatch]);

  const addOpt    = () => setForm(f => ({ ...f, options:[...f.options, { value:"", label:"", tags:[] }] }));
  const removeOpt = i  => setForm(f => ({ ...f, options: f.options.filter((_,x) => x!==i) }));
  const setOpt    = (i,k,v) => setForm(f => { const o=[...f.options]; o[i]={...o[i],[k]: k==="tags" ? v.split(",").map(t=>t.trim()).filter(Boolean) : v}; return {...f,options:o}; });

  const save = () => {
    if (!form.text.trim()) return;
    if (editId) dispatch(updateQuestion({ id:editId, ...form }));
    else        dispatch(createQuestion(form));
    setShowForm(false); setEditId(null); setForm(blank);
  };

  const startEdit = q => { setForm({ text:q.text, type:q.type, hint:q.hint||"", options:q.options||[], yesLabel:q.yesLabel||"Yes", noLabel:q.noLabel||"No", yesTags:q.yesTags||[], noTags:q.noTags||[] }); setEditId(q._id); setShowForm(true); };

  const inp = "w-full rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-teal-500";
  const inpStyle = { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", color:"#e2e8f0" };

  if (loading) return <div className="p-8 text-slate-400 text-center">Loading…</div>;

  return (
    <div className="p-8 max-w-4xl mx-auto" style={{ minHeight:"100vh" }}>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-black text-white">Question Manager</h1>
        <button onClick={() => { setForm(blank); setEditId(null); setShowForm(true); }}
          className="px-5 py-2 rounded-xl text-sm font-bold text-white hover:opacity-90 transition"
          style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>+ New Question</button>
      </div>

      {showForm && (
        <div className="rounded-2xl border border-teal-500/30 p-6 mb-6" style={{ background:"rgba(13,148,136,0.05)" }}>
          <h2 className="font-bold text-white mb-4">{editId ? "Edit Question" : "New Question"}</h2>
          <div className="space-y-3 mb-4">
            <textarea rows={2} placeholder="Question text…" value={form.text}
              onChange={e => setForm(f => ({...f, text:e.target.value}))}
              className={`${inp} resize-none`} style={inpStyle} />
            <input placeholder="Hint (optional)" value={form.hint}
              onChange={e => setForm(f => ({...f, hint:e.target.value}))}
              className={inp} style={inpStyle} />
            <select value={form.type} onChange={e => setForm(f => ({...f, type:e.target.value}))}
              className={inp} style={inpStyle}>
              <option value="mcq" className="bg-[#0a0f1e] text-white">
                Multiple Choice (MCQ)</option>
              <option value="multi" className="bg-[#0a0f1e] text-white">Multi-Select</option>
              <option value="yesno" className="bg-[#0a0f1e] text-white">Yes / No</option>
            </select>

            {form.type === "yesno" && (
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">Yes Label</label>
                  <input value={form.yesLabel} onChange={e => setForm(f=>({...f,yesLabel:e.target.value}))} className={inp} style={inpStyle} />
                  <input placeholder="Yes tags (comma sep)" value={form.yesTags?.join(", ")||""} onChange={e => setForm(f=>({...f,yesTags:e.target.value.split(",").map(t=>t.trim()).filter(Boolean)}))} className={`${inp} mt-1.5`} style={inpStyle} />
                </div>
                <div>
                  <label className="text-xs text-slate-500 mb-1 block">No Label</label>
                  <input value={form.noLabel} onChange={e => setForm(f=>({...f,noLabel:e.target.value}))} className={inp} style={inpStyle} />
                  <input placeholder="No tags (comma sep)" value={form.noTags?.join(", ")||""} onChange={e => setForm(f=>({...f,noTags:e.target.value.split(",").map(t=>t.trim()).filter(Boolean)}))} className={`${inp} mt-1.5`} style={inpStyle} />
                </div>
              </div>
            )}

            {(form.type === "mcq" || form.type === "multi") && (
              <div>
                <p className="text-xs text-slate-500 mb-2">Options</p>
                {form.options.map((opt, i) => (
                  <div key={i} className="flex gap-2 mb-2">
                    <input placeholder="key" value={opt.value} onChange={e => setOpt(i,"value",e.target.value)} className="rounded-lg px-2 py-1.5 text-xs w-20" style={inpStyle} />
                    <input placeholder="Label" value={opt.label} onChange={e => setOpt(i,"label",e.target.value)} className="rounded-lg px-2 py-1.5 text-xs flex-1" style={inpStyle} />
                    <input placeholder="tags (comma sep)" value={opt.tags?.join(", ")||""} onChange={e => setOpt(i,"tags",e.target.value)} className="rounded-lg px-2 py-1.5 text-xs w-40" style={inpStyle} />
                    <button onClick={() => removeOpt(i)} className="text-red-400 text-xs px-2">✕</button>
                  </div>
                ))}
                <button onClick={addOpt} className="text-xs text-teal-400 hover:text-teal-300 transition">+ Add option</button>
              </div>
            )}
          </div>
          <div className="flex gap-2 justify-end">
            <button onClick={() => { setShowForm(false); setEditId(null); }} className="px-4 py-2 text-sm text-slate-400 border border-white/10 rounded-xl hover:text-white transition">Cancel</button>
            <button onClick={save} disabled={!form.text.trim()}
              className="px-5 py-2 text-sm font-bold text-white rounded-xl hover:opacity-90 disabled:opacity-40 transition"
              style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>Save</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {questions.map((q, i) => (
          <div key={q._id} className="rounded-2xl border border-white/5 p-5 flex justify-between items-start" style={{ background:"rgba(255,255,255,0.025)" }}>
            <div className="flex-1 mr-4">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-xs font-bold text-slate-500">Q{i+1}</span>
                <span className="text-xs px-2 py-0.5 rounded-full" style={{ background:"rgba(13,148,136,0.15)", color:"#0d9488" }}>{q.type}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${q.isActive ? "text-emerald-400 bg-emerald-500/10" : "text-slate-500 bg-white/5"}`}>{q.isActive ? "Active" : "Off"}</span>
              </div>
              <p className="font-bold text-white text-sm">{q.text}</p>
              {q.hint && <p className="text-xs text-slate-500 mt-0.5">{q.hint}</p>}
            </div>
            <div className="flex gap-2 shrink-0">
              <button onClick={() => startEdit(q)} className="text-xs text-teal-400 hover:text-teal-300 transition">Edit</button>
              <button onClick={() => { if (confirm("Delete?")) dispatch(deleteQuestion(q._id)); }} className="text-xs text-red-400 hover:text-red-300 transition">Delete</button>
            </div>
          </div>
        ))}
        {questions.length === 0 && <p className="text-center text-slate-500 py-12">No questions yet.</p>}
      </div>
    </div>
  );
}
