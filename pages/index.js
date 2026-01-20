import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ChevronRight, Copy, Terminal, Sparkles } from 'lucide-react';

export default function ArchitectPrime() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ intent: "", stack: "", api: "", logic: "" });
  const [copied, setCopied] = useState(false);
  const score = (data.intent.length > 5 ? 25 : 0) + (data.stack ? 25 : 0) + (data.api ? 25 : 0) + (data.logic ? 25 : 0);

  const prompt = `# ROLE: Lead Architect\n# INTENT: ${data.intent}\n# STACK: ${data.stack}\n# INTEGRATIONS: ${data.api}\n# LOGIC: ${data.logic}\n\nPROTOCOL: 1. Skill Discovery 2. Technical Blueprint 3. Validation. Wait for approval before coding.`;

  return (
    <div className="min-h-screen bg-[#050507] text-white font-sans p-8">
      <div className="max-w-6xl mx-auto flex justify-between items-center mb-12 border-b border-white/10 pb-6">
        <h1 className="text-xl font-black tracking-tighter text-cyan-400">ARCHITECT<span className="text-white">PRIME V2</span></h1>
        <div className="w-40 h-1 bg-gray-800 rounded-full"><motion.div className="h-full bg-cyan-400" animate={{ width: `${score}%` }} /></div>
      </div>
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl">
          {step === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2"><Sparkles className="text-cyan-400"/> Define Vision</h2>
              <textarea className="w-full bg-black/50 border border-white/10 rounded-xl p-4 h-40 outline-none focus:border-cyan-400" placeholder="Describe the app..." onChange={e => setData({...data, intent: e.target.value})} />
              <button onClick={() => setStep(1)} className="mt-4 w-full py-4 bg-cyan-400 text-black font-bold rounded-xl">Next Step</button>
            </motion.div>
          ) : (
            <div className="space-y-4">
              <input className="w-full bg-black/50 border border-white/10 p-4 rounded-xl outline-none" placeholder="Tech Stack" onChange={e => setData({...data, stack: e.target.value})} />
              <input className="w-full bg-black/50 border border-white/10 p-4 rounded-xl outline-none" placeholder="Integrations" onChange={e => setData({...data, api: e.target.value})} />
              <input className="w-full bg-black/50 border border-white/10 p-4 rounded-xl outline-none" placeholder="Core Logic/Constraints" onChange={e => setData({...data, logic: e.target.value})} />
              <button onClick={() => setStep(0)} className="text-gray-500 text-sm italic">Back to intent</button>
            </div>
          )}
        </div>
        <div className="bg-black/60 border border-cyan-400/20 rounded-3xl p-6 font-mono text-sm relative">
          <div className="flex justify-between items-center mb-4 text-cyan-400 border-b border-white/5 pb-2">
            <span className="flex items-center gap-2"><Terminal size={14}/> META_PROMPT_v2.0</span>
            <button onClick={() => {navigator.clipboard.writeText(prompt); setCopied(true)}} className="hover:text-white transition-colors">{copied ? "COPIED" : <Copy size={16}/>}</button>
          </div>
          <pre className="text-gray-400 whitespace-pre-wrap">{prompt}</pre>
        </div>
      </div>
    </div>
  );
}