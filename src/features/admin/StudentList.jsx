import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "../../store/store";
import { deleteStudent } from "../../store/store";

export default function StudentList() {




  const dispatch = useDispatch();
  const { students, loading } = useSelector(s => s.admin);
  useEffect(() => { dispatch(fetchStudents()); }, [dispatch]);


const handleDelete = (id) => {
  if (window.confirm("Are you sure you want to delete this student?")) {
    dispatch(deleteStudent(id));
  }
};




  const cardBg = { background:"rgba(255,255,255,0.025)", border:"1px solid rgba(255,255,255,0.06)" };
  const completed = students.filter(s => s.questionnaireStatus === "completed").length;

  if (loading) return (
    <div className="flex items-center justify-center min-h-full" style={{ background:"#0a0f1e" }}>
      <div className="text-center"><div className="text-4xl animate-spin mb-3">⚙️</div><p className="text-slate-400">Loading…</p></div>
    </div>
  );

  return (
    <div className="p-8 max-w-6xl mx-auto" style={{ minHeight:"100vh" }}>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-black text-white">Students</h1>
        <span className="text-sm text-slate-500">{students.length} total</span>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[["Total Students", students.length,"#38bdf8"],["Completed Assessment", completed,"#0d9488"],["Pending", students.length-completed,"#f59e0b"]].map(([l,v,c])=>(
          <div key={l} className="rounded-2xl p-4 text-center" style={cardBg}>
            <p className="text-2xl font-black" style={{ color:c }}>{v}</p>
            <p className="text-xs text-slate-500 mt-0.5">{l}</p>
          </div>
        ))}
      </div>

      <div className="rounded-2xl overflow-hidden" style={cardBg}>
        <table className="w-full text-sm">
          <thead style={{ background:"rgba(255,255,255,0.04)" }}>
            <tr>{["Student","Email","Assessment","Completed","Courses Rec.","Status",'Actions'].map(h=>(
              <th key={h} className="px-5 py-3 text-left text-xs font-bold text-slate-500 uppercase tracking-wide">{h}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y" style={{ borderColor:"rgba(255,255,255,0.04)" }}>
            {students.map(s => (
              <tr key={s._id} className="hover:bg-white/2 transition">
                <td className="px-5 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>{s.name?.[0]?.toUpperCase()}</div>
                    <span className="font-semibold text-white">{s.name}</span>
                  </div>
                </td>
                <td className="px-5 py-3 text-slate-500">{s.email}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-semibold ${s.questionnaireStatus==="completed" ? "text-emerald-400 bg-emerald-500/10" : "text-yellow-400 bg-yellow-500/10"}`}>
                    {s.questionnaireStatus}
                  </span>
                </td>
                <td className="px-5 py-3 text-slate-500 text-xs">{s.completedAt ? new Date(s.completedAt).toLocaleDateString() : "—"}</td>
                <td className="px-5 py-3 font-black text-teal-400">{s.recommendedCount || "—"}</td>
                <td className="px-5 py-3">
                  <span className={`flex items-center gap-1.5 text-xs ${s.isActive ? "text-emerald-400":"text-slate-500"}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${s.isActive ? "bg-emerald-400 animate-pulse":"bg-slate-600"}`} />
                    {s.isActive ? "Active":"Inactive"}
                  </span>
                </td>
        <td className="px-5 py-3">
  <button
    onClick={() => handleDelete(s._id)}
    className="text-red-500 hover:text-red-400 text-lg transition"
  >
    🗑️
  </button>
</td>


              </tr>
            ))}
          </tbody>
        </table>
        {students.length === 0 && <p className="text-center text-slate-500 py-12">No students registered yet.</p>}
      </div>
    </div>
  );
}
