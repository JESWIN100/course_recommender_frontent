import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCourses, fetchCategories } from "../../store/store";

export default function CourseDetails() {
  const dispatch = useDispatch();
  const { list, categories, loading } = useSelector(s => s.courses);
  const [search, setSearch] = useState("");
  const [cat,    setCat]    = useState("");
  const [level,  setLevel]  = useState("");

  useEffect(() => { dispatch(fetchCategories()); dispatch(fetchCourses()); }, [dispatch]);

  const apply = () => {
    const p = {};
    if (search) p.search   = search;
    if (cat)    p.category = cat;
    if (level)  p.level    = level;
    dispatch(fetchCourses(p));
  };

  const clear = () => { setSearch(""); setCat(""); setLevel(""); dispatch(fetchCourses()); };

  const inp = "rounded-xl px-4 py-2 text-sm outline-none transition focus:ring-1 focus:ring-teal-500";
  const inpStyle = { background:"rgba(255,255,255,0.05)", border:"1px solid rgba(255,255,255,0.08)", color:"#e2e8f0" };

  return (
    <div className="p-8 max-w-7xl mx-auto" style={{ minHeight:"100vh" }}>
      <div className="mb-6">
        <h1 className="text-2xl font-black text-white">Browse IT Courses</h1>
        <p className="text-slate-500 text-sm mt-1">{list.length} courses across all specialisations</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-8 p-4 rounded-2xl border border-white/5" style={{ background:"rgba(255,255,255,0.02)" }}>
        <input value={search} onChange={e => setSearch(e.target.value)} onKeyDown={e => e.key==="Enter" && apply()}
          placeholder="Search courses, skills, tags…" className={`${inp} flex-1 min-w-44 placeholder-slate-600`} style={inpStyle} />
        <select value={cat} onChange={e => setCat(e.target.value)} className={inp} style={inpStyle}>
          <option value="">All Categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select value={level} onChange={e => setLevel(e.target.value)} className={inp} style={inpStyle}>
          <option value="">All Levels</option>
          {["Beginner","Intermediate","Advanced"].map(l => <option key={l} value={l}>{l}</option>)}
        </select>
        <button onClick={apply}
          className="px-5 py-2 rounded-xl text-sm font-bold text-white transition hover:opacity-90"
          style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>Search</button>
        {(search||cat||level) && <button onClick={clear} className="px-4 py-2 rounded-xl text-xs text-slate-500 border border-white/10 hover:text-slate-300 transition">Clear</button>}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="text-center"><div className="text-4xl animate-spin mb-3">⚙️</div><p className="text-slate-400">Loading courses…</p></div>
        </div>
      ) : list.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-5xl mb-3">🔍</div>
          <p className="text-slate-500">No courses found.</p>
          <button onClick={clear} className="mt-3 text-teal-400 hover:text-teal-300 text-sm transition">Clear filters</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {list.map(c => (
            <div key={c._id}
              className="rounded-2xl border border-white/5 overflow-hidden flex flex-col hover:border-teal-500/30 transition"
              style={{ background:"rgba(255,255,255,0.025)" }}>
              <div className="relative">
                <img src={c.thumbnail} alt={c.title} className="w-full h-36 object-cover" />
                {c.badge && <span className="absolute top-2 right-2 text-xs font-bold px-2 py-0.5 rounded-full" style={{ background:"rgba(0,0,0,0.7)", color:"#fbbf24", backdropFilter:"blur(4px)" }}>{c.badge}</span>}
              </div>
              <div className="p-4 flex flex-col flex-1">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full w-fit mb-2" style={{ background:"rgba(13,148,136,0.15)", color:"#0d9488" }}>{c.category}</span>
                <h3 className="font-black text-white text-sm leading-snug mb-1 line-clamp-2">{c.title}</h3>
                <p className="text-xs text-slate-500 mb-3 flex-1 line-clamp-2">{c.description}</p>
                <div className="flex flex-wrap gap-1.5 mb-3">
                  <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-slate-400">{c.level}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full border border-white/10 text-slate-400">{c.duration}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="font-black text-teal-400 text-sm">₹{c.price?.toLocaleString()}</span>
                    <span className="text-yellow-400 text-xs ml-2">★ {c.rating}</span>
                  </div>
                  <a href={c.link || "#"}
                    className="text-xs px-3 py-1.5 rounded-xl font-bold text-white hover:opacity-90 transition"
                    style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>
                    Details →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
