import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, ChevronRight, Copy, Terminal, Sparkles, Layers, Zap, Code, ArrowLeft } from 'lucide-react';

export default function ArchitectPrime() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ intent: "", stack: "", api: "", logic: "" });
  const [copied, setCopied] = useState(false);
  const score = (data.intent.length > 5 ? 25 : 0) + (data.stack ? 25 : 0) + (data.api ? 25 : 0) + (data.logic ? 25 : 0);

  const prompt = `# ROLE: Lead Architect V2\n# INTENT: ${data.intent}\n# STACK: ${data.stack}\n# INTEGRATIONS: ${data.api}\n# LOGIC: ${data.logic}\n\nPROTOCOL: 1. Skill Discovery 2. Technical Blueprint 3. Validation. Wait for approval before coding.`;

  const steps = [
    { title: "Define Vision", icon: Sparkles, placeholder: "Describe your app idea...", key: "intent" },
    { title: "Tech Stack", icon: Layers, placeholder: "React, Node.js, etc.", key: "stack" },
    { title: "Integrations", icon: Zap, placeholder: "APIs, databases...", key: "api" },
    { title: "Core Logic", icon: Code, placeholder: "Constraints, rules...", key: "logic" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050507] via-[#0a0a0f] to-[#050507] text-white font-sans p-4 md:p-8 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.1),transparent_50%)] pointer-events-none"></div>
      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-400/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-7xl mx-auto relative z-10"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 border-b border-white/10 pb-8">
          <motion.h1
            className="text-3xl md:text-4xl font-black tracking-tighter bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4 md:mb-0"
            whileHover={{ scale: 1.05 }}
          >
            ARCHITECT<span className="text-white">PRIME V2</span>
          </motion.h1>
          <div className="flex items-center gap-4">
            <div className="text-sm text-gray-400">Progress</div>
            <div className="w-32 h-2 bg-gray-800 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-cyan-400 to-purple-400"
                animate={{ width: `${score}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <div className="text-sm font-bold text-cyan-400">{score}%</div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form Section */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 50 }}
              transition={{ duration: 0.5 }}
              className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-2xl"
            >
               <div className="mb-6">
                 <h2 className="text-2xl font-bold mb-2 flex items-center gap-3">
                   {React.createElement(steps[step].icon, { className: "text-cyan-400", size: 24 })}
                   {steps[step].title}
                 </h2>
                <div className="flex gap-2 mb-4">
                  {steps.map((_, i) => (
                    <motion.div
                      key={i}
                      className={`h-1 flex-1 rounded-full ${i <= step ? 'bg-cyan-400' : 'bg-gray-700'}`}
                      animate={{ backgroundColor: i <= step ? '#00F2FF' : '#374151' }}
                    />
                  ))}
                </div>
              </div>

              {step === 0 ? (
                <div className="space-y-6">
                  <textarea
                    className="w-full bg-black/50 border border-white/10 rounded-xl p-4 h-40 outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all resize-none"
                    placeholder={steps[0].placeholder}
                    onChange={e => setData({...data, intent: e.target.value})}
                  />
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep(1)}
                    className="w-full py-4 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-xl shadow-lg hover:shadow-cyan-400/25 transition-all"
                  >
                    Next Step
                  </motion.button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-4">
                     {steps.slice(1).map((s, i) => (
                       <div key={i} className="relative">
                         {React.createElement(s.icon, { className: "absolute left-4 top-4 text-gray-500", size: 16 })}
                         <input
                          className="w-full bg-black/50 border border-white/10 p-4 pl-12 rounded-xl outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                          placeholder={s.placeholder}
                          onChange={e => setData({...data, [s.key]: e.target.value})}
                        />
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setStep(step - 1)}
                      className="flex-1 py-3 border border-white/20 text-gray-300 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-2"
                    >
                      <ArrowLeft size={16} /> Back
                    </motion.button>
                    {step < 3 ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setStep(step + 1)}
                        className="flex-1 py-3 bg-gradient-to-r from-cyan-400 to-purple-500 text-black font-bold rounded-xl"
                      >
                        Next
                      </motion.button>
                    ) : (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => alert('Prompt generated!')}
                        className="flex-1 py-3 bg-gradient-to-r from-green-400 to-cyan-400 text-black font-bold rounded-xl"
                      >
                        Generate
                      </motion.button>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Prompt Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-black/60 border border-cyan-400/20 rounded-3xl p-6 font-mono text-sm relative shadow-2xl backdrop-blur-xl"
          >
            <div className="flex justify-between items-center mb-4 text-cyan-400 border-b border-white/5 pb-2">
              <span className="flex items-center gap-2">
                <Terminal size={14} />
                META_PROMPT_v2.0
              </span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                onClick={() => {navigator.clipboard.writeText(prompt); setCopied(true); setTimeout(() => setCopied(false), 2000)}}
                className="hover:text-white transition-colors"
              >
                {copied ? "COPIED" : <Copy size={16} />}
              </motion.button>
            </div>
            <motion.pre
              className="text-gray-300 whitespace-pre-wrap leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              {prompt}
            </motion.pre>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}