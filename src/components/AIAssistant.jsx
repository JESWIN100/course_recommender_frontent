import { useState, useRef, useEffect } from "react";
import api from "../services/api";

const WELCOME = "Hi! I'm **Cyra**, your CyberSquare AI assistant 🎓\n\nI can help you:\n- Explore IT courses & career paths\n- Understand how to use this platform\n- Find the right course for your goals\n\nWhat would you like to know?";

const parseMarkdown = (text) =>
  text
    .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/\n/g, "<br/>");

export default function AIAssistant() {
  const [open,     setOpen]     = useState(false);
  const [messages, setMessages] = useState([{ role:"assistant", content: WELCOME }]);
  const [input,    setInput]    = useState("");
  const [loading,  setLoading]  = useState(false);
  const [ollamaOk, setOllamaOk] = useState(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior:"smooth" }); }, [messages]);
  useEffect(() => { if (open) { inputRef.current?.focus(); checkOllama(); } }, [open]);

  const checkOllama = async () => {
    try {
      const { data } = await api.get("/chat/status");
      setOllamaOk(data.data.available);
    } catch { setOllamaOk(false); }
  };

  const send = async () => {
    const text = input.trim();
    if (!text || loading) return;
    setInput("");
    const userMsg = { role:"user", content: text };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setLoading(true);

    try {
      const history = newMessages.map(m => ({ role: m.role, content: m.content }));
      const { data } = await api.post("/chat", { messages: history });
      setMessages(prev => [...prev, { role:"assistant", content: data.data.reply }]);
    } catch {
      setMessages(prev => [...prev, { role:"assistant", content:"Sorry, I'm having trouble connecting. Please make sure Ollama is running! 🔧" }]);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); } };

  const quickPrompts = [
    "Which course is best for beginners?",
    "How does the questionnaire work?",
    "Tell me about cybersecurity courses",
    "What is the highest paying IT skill?",
  ];

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{ background: "linear-gradient(135deg, #0d9488, #0891b2)" }}
        title="Ask Cyra - AI Assistant"
      >
        {open ? (
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12"/>
          </svg>
        ) : (
          <span className="text-2xl">🤖</span>
        )}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full animate-pulse border-2 border-white" />
        )}
      </button>

      {/* Chat panel */}
      <div className={`fixed bottom-24 right-6 z-40 w-80 sm:w-96 flex flex-col rounded-2xl shadow-2xl border border-white/10 overflow-hidden transition-all duration-300 origin-bottom-right ${open ? "scale-100 opacity-100" : "scale-90 opacity-0 pointer-events-none"}`}
           style={{ height: "520px", background: "#0f172a" }}>

        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10" style={{ background: "linear-gradient(135deg, #0d9488, #0891b2)" }}>
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center text-lg">🤖</div>
          <div className="flex-1">
            <p className="font-bold text-white text-sm">Cyra — AI Assistant</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className={`w-2 h-2 rounded-full ${ollamaOk === false ? "bg-red-400" : "bg-emerald-400 animate-pulse"}`} />
              <span className="text-white/70 text-xs">{ollamaOk === false ? "Ollama offline" : ollamaOk ? "phi3:mini ready" : "Checking…"}</span>
            </div>
          </div>
          <button onClick={() => setMessages([{ role:"assistant", content: WELCOME }])} className="text-white/60 hover:text-white text-xs transition" title="Clear chat">↺</button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin">
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
              {m.role === "assistant" && (
                <div className="w-6 h-6 rounded-lg mr-2 flex-shrink-0 flex items-center justify-center text-sm mt-1" style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>🤖</div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "rounded-tr-sm text-white"
                    : "rounded-tl-sm text-slate-200"
                }`}
                style={{ background: m.role === "user" ? "linear-gradient(135deg,#0d9488,#0891b2)" : "#1e293b" }}
                dangerouslySetInnerHTML={{ __html: parseMarkdown(m.content) }}
              />
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="w-6 h-6 rounded-lg mr-2 flex-shrink-0 flex items-center justify-center text-sm" style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}>🤖</div>
              <div className="rounded-2xl rounded-tl-sm px-4 py-3" style={{ background:"#1e293b" }}>
                <div className="flex gap-1.5 items-center">
                  <span className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay:"0ms" }} />
                  <span className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay:"150ms" }} />
                  <span className="w-2 h-2 bg-teal-400 rounded-full animate-bounce" style={{ animationDelay:"300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Quick prompts */}
        {messages.length <= 2 && (
          <div className="px-3 pb-2 flex flex-wrap gap-1.5">
            {quickPrompts.map(q => (
              <button
                key={q}
                onClick={() => { setInput(q); setTimeout(send, 50); }}
                className="text-xs px-2.5 py-1 rounded-full border transition hover:bg-teal-500/20 hover:border-teal-500"
                style={{ borderColor:"#334155", color:"#94a3b8" }}
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <div className="p-3 border-t border-white/10">
          <div className="flex gap-2 items-end rounded-xl p-2" style={{ background:"#1e293b" }}>
            <textarea
              ref={inputRef}
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={handleKey}
              placeholder="Ask Cyra anything…"
              rows={1}
              className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-500 resize-none outline-none max-h-24"
              style={{ lineHeight:"1.5" }}
            />
            <button
              onClick={send}
              disabled={!input.trim() || loading}
              className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition disabled:opacity-40"
              style={{ background:"linear-gradient(135deg,#0d9488,#0891b2)" }}
            >
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"/>
              </svg>
            </button>
          </div>
          <p className="text-center text-xs mt-1.5" style={{ color:"#475569" }}>Powered by Ollama phi3:mini · runs offline</p>
        </div>
      </div>
    </>
  );
}
