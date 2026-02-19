import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import { loginUser, registerUser, clearAuthError } from "../../store/store";
import { FaChevronLeft } from "react-icons/fa";

export default function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector(s => s.auth);
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  useEffect(() => {
    if (user) navigate(user.role === "admin" ? "/admin" : "/student", { replace: true });
  }, [user, navigate]);

  const h = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    dispatch(clearAuthError());
    if (mode === "login") dispatch(loginUser({ email: form.email, password: form.password }));
    else dispatch(registerUser({ name: form.name, email: form.email, password: form.password }));
  };

  const toggle = () => {
    setMode(m => m === "login" ? "register" : "login");
    setForm({ name: "", email: "", password: "" });
    dispatch(clearAuthError());
  };

  return (
    <div className="min-h-screen flex bg-white font-sans text-slate-900">
      
      {/* Left panel - Branding & Info (Matching Home Page Style) */}
      <div className="hidden lg:flex flex-col justify-between w-1/2 p-16 bg-slate-50 border-r border-gray-100">
        <div>
          <Link to="/" className="flex items-center gap-2 text-[#0056D2] font-bold text-sm mb-12 hover:underline">
             <FaChevronLeft className="text-[10px]" /> Back to Home
          </Link>
          <h1 className="text-3xl font-bold text-[#0056D2] tracking-tight mb-8">
            Smartpath
          </h1>
          
          <h2 className="text-4xl font-extrabold leading-tight mb-6">
            Advance your career with <br />
            <span className="text-[#0056D2]">personalized learning.</span>
          </h2>
          
          <div className="space-y-6 mt-10">
            {[
              { t: "AI-Powered Recommendations", d: "Get course suggestions based on your unique goals." },
              { t: "Industry Recognized", d: "Certifications from Google, AWS, and leading tech giants." },
              { t: "Expert Support", d: "24/7 access to our dedicated learning community." }
            ].map((item, i) => (
              <div key={i} className="flex gap-4">
                <div className="w-6 h-6 rounded-full bg-blue-100 text-[#0056D2] flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-xs font-bold">{i + 1}</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-800">{item.t}</h4>
                  <p className="text-sm text-slate-500">{item.d}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <p className="text-slate-400 text-xs italic">
          "The best way to predict the future is to create it."
        </p>
      </div>

      {/* Right panel - Form */}
      <div className="flex-1 flex items-center justify-center p-8 lg:p-24">
        <div className="w-full max-w-sm">
          {/* Mobile Logo */}
          <div className="lg:hidden mb-8 text-center">
            <h1 className="text-2xl font-bold text-[#0056D2]">Smartpath</h1>
          </div>

          <div className="mb-10 text-center lg:text-left">
            <h1 className="text-3xl font-bold text-slate-900 mb-2">
              {mode === "login" ? "Login" : "Join Smartpath"}
            </h1>
            <p className="text-slate-500 text-sm font-medium">
              {mode === "login" ? "Enter your credentials to continue" : "Start your 7-day free trial today"}
            </p>
          </div>

          {error && (
            <div className="flex items-center gap-3 rounded-lg px-4 py-3 mb-6 text-sm text-red-700 bg-red-50 border border-red-100">
              <span className="text-lg">⚠️</span>
              <span className="flex-1 font-medium">{error}</span>
              <button onClick={() => dispatch(clearAuthError())} className="text-red-400 hover:text-red-600">✕</button>
            </div>
          )}

          <form onSubmit={submit} className="space-y-5">
            {mode === "register" && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">Full Name</label>
                <input 
                  name="name" type="text" required value={form.name} onChange={h} placeholder="John Doe"
                  className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-[#0056D2] transition-all"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">Email Address</label>
              <input 
                name="email" type="email" required value={form.email} onChange={h} placeholder="email@example.com"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-[#0056D2] transition-all"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">Password</label>
                {mode === "login" && <button type="button" className="text-xs font-bold text-[#0056D2] hover:underline">Forgot?</button>}
              </div>
              <input 
                name="password" type="password" required minLength={6} value={form.password} onChange={h} placeholder="••••••••"
                className="w-full border border-gray-300 rounded-md px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-[#0056D2] transition-all"
              />
            </div>

            <button 
              type="submit" disabled={loading}
              className="w-full bg-[#0056D2] text-white py-3.5 rounded-md font-bold text-sm hover:bg-blue-700 transition-colors shadow-md shadow-blue-100 disabled:opacity-50 mt-4"
            >
              {loading ? "Processing..." : (mode === "login" ? "Login" : "Create Account")}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-slate-600">
              {mode === "login" ? "New to Smartpath?" : "Already have an account?"}
              <button onClick={toggle} className="ml-2 text-[#0056D2] font-bold hover:underline">
                {mode === "login" ? "Sign up for free" : "Sign in"}
              </button>
            </p>
          </div>

          {/* Demo Access Box */}
          <div className="mt-10 p-5 bg-slate-50 rounded-lg border border-gray-200">
            <h5 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-3">Demo Credentials</h5>
            <div className="space-y-2">
              <p className="text-xs text-slate-600 flex justify-between">
                <span>Admin:</span>
                <span className="font-mono font-medium text-slate-800">admin@cybersquare.in</span>
              </p>
              <p className="text-xs text-slate-600 flex justify-between">
                <span>Student:</span>
                <span className="font-mono font-medium text-slate-800">arjun@student.com</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}