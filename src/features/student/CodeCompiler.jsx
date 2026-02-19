import { useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";

const BOILERPLATE = {
  javascript: "console.log('Hello from JS!');",
  python: "print('Hello from Python!')",
  c: '#include <stdio.h>\n\nint main() {\n    printf("Hello from C!");\n    return 0;\n}',
  cpp: '#include <iostream>\n\nint main() {\n    std::cout << "Hello from C++!";\n    return 0;\n}',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello from Java!");\n    }\n}',
};

export default function Compiler() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(BOILERPLATE.javascript);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // Update code template when language changes
  const handleLanguageChange = (newLang) => {
    setLanguage(newLang);
    setCode(BOILERPLATE[newLang]);
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput("Compiling and Running...");
    try {
      const res = await axios.post("http://localhost:5000/run", { language, code });
      setOutput(res.data.output);
    } catch (err) {
      setOutput("Error: Could not connect to the execution server.");
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8 font-sans">
      <div className="max-w-6xl mx-auto shadow-2xl rounded-xl overflow-hidden border border-gray-200">
        
        {/* Toolbar */}
        <div className="bg-white p-4 flex items-center justify-between border-b">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold text-indigo-600">DevCompiler</h1>
            <select
              className="border rounded-md px-3 py-1.5 text-sm outline-none focus:ring-2 ring-indigo-500"
              value={language}
              onChange={(e) => handleLanguageChange(e.target.value)}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="c">C</option>
              <option value="cpp">C++</option>
              <option value="java">Java</option>
            </select>
          </div>
          <button
            onClick={runCode}
            disabled={isRunning}
            className={`px-8 py-2 rounded-md font-bold text-white transition-all ${
              isRunning ? "bg-gray-400" : "bg-indigo-600 hover:bg-indigo-700 active:scale-95"
            }`}
          >
            {isRunning ? "Running..." : "Run ▶"}
          </button>
        </div>

        {/* Editor & Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 bg-white">
          <div className="lg:col-span-2 border-r">
            <Editor
              height="65vh"
              theme="light"
              language={language}
              value={code}
              onChange={(val) => setCode(val)}
              options={{ fontSize: 14, minimap: { enabled: false }, padding: { top: 20 } }}
            />
          </div>

          <div className="flex flex-col bg-slate-50">
            <div className="p-3 bg-slate-200 text-xs font-bold text-slate-600 uppercase tracking-widest">
              Console Output
            </div>
            <pre className="p-6 font-mono text-sm text-slate-800 whitespace-pre-wrap overflow-auto h-full">
              {output || <span className="text-slate-400 italic">Hit run to see output...</span>}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}