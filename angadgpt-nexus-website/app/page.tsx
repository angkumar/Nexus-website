"use client";

import React, { useState, useEffect } from "react";
import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";
import { motion, AnimatePresence } from "framer-motion";
import {
  Terminal,
  ShieldCheck,
  Calendar,
  Folder,
  Code2,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Play,
  Lock,
  Globe
} from "lucide-react";

// --- Minimal monochrome UI styling ---
const GLASS_PANEL =
  "border border-white/15 rounded-2xl relative overflow-hidden";
const GLASS_CARD =
  "border border-white/15 transition-colors duration-200 rounded-xl";
const CORAL_BTN =
  "bg-white text-black font-medium rounded-full transition-colors duration-200 flex items-center justify-center gap-2";

const CHAT_URL = "https://chat-angad-gpt-nexus.vercel.app/";

export default function AngadGPTNexus() {
  // Hero Interactive Prompt State
  const [heroStep, setHeroStep] = useState(0);
  const heroSteps = [
    { type: "prompt", text: 'write NewProject/memes.txt that is a 10 sentence summary of memes' },
    { type: "diff", text: 'Proposed new file (diff below). Reply "apply" to write, or "cancel" to discard.' },
    { type: "action", text: "apply" },
    { type: "tool", text: '{"type": "tool", "tool": "workspace", "result": {"path": "NewProject/memes.txt", "written": true}}' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroStep((prev) => (prev + 1) % heroSteps.length);
    }, 3200);
    return () => clearInterval(interval);
  }, [heroSteps.length]);

  // Demo Interactive State
  const [activeDemoTab, setActiveDemoTab] = useState<"diff" | "json" | "chat">("diff");

  return (
    <div className="nexus-site min-h-screen bg-[#07080C] text-slate-100 font-sans overflow-x-hidden relative">
      
      {/* Background Ambient Radial Glow */}
      <div aria-hidden="true" className="site-ambient fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[650px] h-[650px] bg-rose-900/25 rounded-full blur-[160px] animate-pulse" />
        <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-amber-900/15 rounded-full blur-[180px]" />
        <div className="absolute top-[10%] right-[-5%] w-[600px] h-[600px] bg-indigo-950/40 rounded-full blur-[170px]" />
        <div className="absolute bottom-[-10%] left-[30%] w-[700px] h-[700px] bg-slate-900/50 rounded-full blur-[200px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:28px_28px] opacity-30" />
      </div>

      {/* Top Header Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-2xl bg-[#07080C]/80 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#FF5D38] p-[1px] shadow-lg shadow-[#FF5D38]/20 flex items-center justify-center font-bold text-white text-xs">
              A
            </div>
            <span className="font-medium text-sm tracking-widest uppercase bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
              ANGADGPT <span className="text-[#FF5D38] font-mono ml-1">NEXUS</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-xs font-mono tracking-wider text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">WORKFLOWS</a>
            <a href="#demo" className="hover:text-white transition-colors">INTERACTIVE DEMO</a>
            <a href="#architecture" className="hover:text-white transition-colors">LOCAL ENGINE</a>
            <a href="#pricing" className="hover:text-white transition-colors">PRICING</a>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              online
            </div>
            {process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ? (
              <>
                <Show when="signed-out">
                  <SignInButton mode="redirect">
                    <button className="text-xs font-mono px-3 py-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-300 hover:text-white hover:bg-white/10 transition-colors">
                      Sign in
                    </button>
                  </SignInButton>
                  <SignUpButton mode="redirect">
                    <button className="text-xs font-mono px-3 py-1.5 rounded-lg border border-[#FF5D38]/30 bg-[#FF5D38]/10 text-[#FF5D38] hover:bg-[#FF5D38]/20 transition-colors">
                      Sign up
                    </button>
                  </SignUpButton>
                </Show>
                <Show when="signed-in">
                  <UserButton
                    appearance={{
                      elements: {
                        avatarBox: "w-8 h-8",
                      },
                    }}
                  />
                </Show>
              </>
            ) : (
              <>
                <button disabled className="text-xs font-mono px-3 py-1.5 rounded-full border border-white/10 text-slate-300 disabled:opacity-60">
                  Sign in
                </button>
                <button disabled className="text-xs font-mono px-3 py-1.5 rounded-full border border-white/10 text-slate-300 disabled:opacity-60">
                  Sign up
                </button>
              </>
            )}
            <a
              href={CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CORAL_BTN} px-4 py-2 text-xs font-semibold`}
            >
              Chat Now <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 max-w-7xl mx-auto px-6 z-10">
        <div className="text-center max-w-4xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FF5D38]/10 border border-[#FF5D38]/20 text-[#FF5D38] text-xs font-mono mb-6"
          >
            <Sparkles className="w-3.5 h-3.5" />
            LOCAL-FIRST AGENTIC AI PLATFORM
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.1] text-white mb-6"
          >
            Your own AI agent. <br />
            <span className="bg-gradient-to-r from-white via-slate-200 to-[#FF5D38] bg-clip-text text-transparent">
              Private. Local. Always working.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-slate-400 max-w-2xl mx-auto font-normal leading-relaxed mb-8"
          >
            AngadGPT Nexus gives you an autonomous AI assistant that remembers, plans, and executes code and file tasks safely on your machine.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <a
              href={CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${CORAL_BTN} w-full sm:w-auto px-8 py-3.5 text-sm font-semibold`}
            >
              <Play className="w-4 h-4 fill-current" /> Watch Product Demo
            </a>
            <a
              href={CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`${GLASS_CARD} w-full sm:w-auto px-8 py-3.5 text-sm font-semibold text-slate-200 hover:text-white flex items-center justify-center gap-2`}
            >
              <Terminal className="w-4 h-4 text-[#FF5D38]" /> Chat Now
            </a>
          </motion.div>
        </div>

        {/* HERO VISUAL */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className={`${GLASS_PANEL} p-4 sm:p-6 max-w-5xl mx-auto border-white/15`}
        >
          {/* Top Window Bar */}
          <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6 text-xs font-mono">
            <div className="flex items-center gap-3">
              <div className="w-7 h-7 rounded-lg bg-[#FF5D38] flex items-center justify-center font-bold text-white text-xs">
                A
              </div>
              <span className="text-slate-300 font-medium">ANGADGPT NEXUS</span>
              <span className="text-slate-500">/</span>
              <span className="text-slate-400">Chat</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> online
              </span>
              <span className="px-2.5 py-1 rounded border border-white/10 bg-white/5 text-slate-400 hidden sm:inline">
                Auth token [optional]
              </span>
            </div>
          </div>

          {/* Interactive Agent Chat Room */}
          <div className="space-y-4 max-w-3xl mx-auto py-2">
            
            {/* Quick Suggestions Card */}
            <div className="p-5 rounded-2xl bg-slate-900/60 border border-white/10 backdrop-blur-md">
              <div className="text-[10px] font-mono uppercase tracking-widest text-slate-400 mb-1">WELCOME</div>
              <h3 className="text-lg font-bold text-white mb-2">Talk to Nexus</h3>
              <p className="text-xs text-slate-400 font-mono">
                Ask anything. Try: <span className="text-slate-200">"list files"</span>, <span className="text-slate-200">"read repo/README.md"</span>, or <span className="text-slate-200">"run repo/scripts/train.py"</span>.
              </p>
            </div>

            {/* Simulated Live Product Workflow */}
            <div className="space-y-3 font-mono text-xs">
              
              {heroStep >= 0 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
                  <div className="px-4 py-2 rounded-xl bg-blue-600/30 border border-blue-500/40 text-blue-200">
                    write NewProject/memes.txt that is a 10 sentence summary of memes
                  </div>
                </motion.div>
              )}

              {heroStep >= 1 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-slate-900/90 border border-white/10 space-y-2 text-slate-300">
                  <div className="text-slate-200 font-semibold">
                    Proposed new file (diff below). Reply 'apply' to write, or 'cancel' to discard.
                  </div>
                  <div className="p-3 rounded-lg bg-black/60 font-mono text-[11px] text-slate-400 space-y-1 overflow-x-auto">
                    <div className="text-slate-500">--- /Users/itsak/Desktop/AK_Git_Project_Repos/NewProject/memes.txt</div>
                    <div className="text-slate-500">+++ /Users/itsak/Desktop/AK_Git_Project_Repos/NewProject/memes.txt</div>
                    <div className="text-cyan-400">@@ -0,0 +1,3 @@</div>
                    <div className="text-emerald-400">+ A meme is a cultural phenomenon that spreads rapidly through the internet...</div>
                    <div className="text-emerald-400">+ Originating in the 1990s, memes evolved from text jokes to complex visual media...</div>
                  </div>
                </motion.div>
              )}

              {heroStep >= 2 && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-end">
                  <div className="px-4 py-2 rounded-xl bg-blue-600/30 border border-blue-500/40 text-blue-200">
                    apply
                  </div>
                </motion.div>
              )}

              {heroStep >= 3 && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-slate-900/90 border border-white/10 font-mono text-emerald-400">
                  <pre className="text-[11px] overflow-x-auto">
{`{
  "type": "tool",
  "tool": "workspace",
  "result": {
    "path": "NewProject/memes.txt",
    "written": true
  }
}`}
                  </pre>
                </motion.div>
              )}
            </div>

            {/* Nexus Input Box */}
            <div className="pt-4">
              <div className="relative flex items-center">
                <input
                  type="text"
                  readOnly
                  placeholder="Send a message..."
                  className="w-full pl-4 pr-24 py-3.5 rounded-xl bg-slate-950/80 border border-blue-500/30 text-xs text-slate-300 placeholder-slate-500 focus:outline-none"
                />
                <a
                  href={CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`absolute right-2 ${CORAL_BTN} px-5 py-2 text-xs`}
                >
                  Send
                </a>
              </div>
              <div className="text-[10px] text-slate-500 font-mono mt-1.5 ml-1">
                Press Enter to send, Shift+Enter for a new line.
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* CORE PHILOSOPHY */}
      <section className="py-16 border-y border-white/10 bg-slate-950/60 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-xs font-mono uppercase tracking-widest text-[#FF5D38] mb-3">THE PARADIGM SHIFT</p>
          <blockquote className="text-2xl md:text-4xl font-semibold text-white tracking-tight max-w-3xl mx-auto">
            "Not another chatbot. <br />
            <span className="text-[#FF5D38]">A private AI agent that actually works."</span>
          </blockquote>
        </div>
      </section>

      {/* INTERACTIVE DEMO SHOWCASE SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-6 z-10 relative" id="demo">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            See How Nexus Works
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Explore real file inspection, diff confirmation safety, and structured tool outputs.
          </p>
        </div>

        <div className={`${GLASS_PANEL} p-6 md:p-8 max-w-4xl mx-auto border-white/15`}>
          {/* Tabs */}
          <div className="flex flex-wrap items-center gap-3 border-b border-white/10 pb-4 mb-6">
            <button
              onClick={() => setActiveDemoTab("diff")}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                activeDemoTab === "diff"
                  ? "bg-[#FF5D38]/20 text-[#FF5D38] border border-[#FF5D38]/40"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              01. Safe File Writing (Diff)
            </button>
            <button
              onClick={() => setActiveDemoTab("json")}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                activeDemoTab === "json"
                  ? "bg-[#FF5D38]/20 text-[#FF5D38] border border-[#FF5D38]/40"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              02. Workspace Tool Output
            </button>
            <button
              onClick={() => setActiveDemoTab("chat")}
              className={`px-4 py-2 rounded-xl text-xs font-mono transition-all ${
                activeDemoTab === "chat"
                  ? "bg-[#FF5D38]/20 text-[#FF5D38] border border-[#FF5D38]/40"
                  : "bg-white/5 text-slate-400 hover:text-white"
              }`}
            >
              03. Natural Assistance
            </button>
          </div>

          {/* Active Tab Panel */}
          <AnimatePresence mode="wait">
            {activeDemoTab === "diff" && (
              <motion.div
                key="diff"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 font-mono text-xs"
              >
                <div className="p-3 rounded-lg bg-blue-900/20 border border-blue-500/30 text-blue-200 flex items-center justify-between">
                  <span>&gt; write NewProject/memes.txt that is a 10 sentence summary of memes</span>
                  <span className="text-[10px] text-slate-400">User Prompt</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-white/10 space-y-2">
                  <div className="text-slate-200">Proposed new file (diff below). Reply 'apply' to write, or 'cancel' to discard.</div>
                  <div className="p-3 rounded-lg bg-black/80 text-[11px] space-y-1 text-slate-400 overflow-x-auto">
                    <div>--- /Users/itsak/Desktop/AK_Git_Project_Repos/NewProject/memes.txt</div>
                    <div>+++ /Users/itsak/Desktop/AK_Git_Project_Repos/NewProject/memes.txt</div>
                    <div className="text-cyan-400">@@ -0,0 +1,3 @@</div>
                    <div className="text-emerald-400">+ A meme is a cultural phenomenon that spreads rapidly through the internet...</div>
                    <div className="text-emerald-400">+ Originating in the 1990s, memes evolved from text jokes to complex visual content...</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeDemoTab === "json" && (
              <motion.div
                key="json"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 font-mono text-xs"
              >
                <div className="p-3 rounded-lg bg-blue-900/20 border border-blue-500/30 text-blue-200 flex items-center justify-between">
                  <span>&gt; list files</span>
                  <span className="text-[10px] text-slate-400">User Command</span>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 border border-white/10 font-mono text-emerald-400">
                  <pre className="text-[11px] overflow-x-auto">
{`{
  "type": "tool",
  "tool": "files",
  "result": {
    "items": [
      "AINoteTaker",
      "NewProject",
      "AIProjects",
      ".DS_Store",
      "AppZone",
      "TravelGuideRecommender",
      "StudyCopilot",
      "TicTacToe",
      "ProjectPegasus",
      "NoSleep",
      "BudgetBaller"
    ]
  }
}`}
                  </pre>
                </div>
              </motion.div>
            )}

            {activeDemoTab === "chat" && (
              <motion.div
                key="chat"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4 font-sans text-xs"
              >
                <div className="flex justify-end font-mono">
                  <div className="px-4 py-2 rounded-xl bg-blue-600/30 border border-blue-500/40 text-blue-200">
                    hi how are you
                  </div>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-white/10 text-slate-200 flex items-start gap-3">
                  <div className="w-6 h-6 rounded bg-[#FF5D38] flex items-center justify-center font-bold text-white text-[10px]">
                    A
                  </div>
                  <p className="text-sm">
                    Hi! I'm doing well, thanks to my code and the support of my users. How can I assist you today? 😊
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CORE FEATURES GRID */}
      <section className="py-20 max-w-7xl mx-auto px-6" id="features">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Built for Local Autonomy
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Everything you need from a personal AI agent without cloud compromise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className={`${GLASS_CARD} p-6 space-y-4`}>
            <div className="w-10 h-10 rounded-xl bg-[#FF5D38]/20 text-[#FF5D38] flex items-center justify-center">
              <Folder className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Workspace Operations</h3>
            <p className="text-slate-400 text-sm">Read, list, write, and safely diff-review files before committing changes on disk.</p>
          </div>

          <div className={`${GLASS_CARD} p-6 space-y-4`}>
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 flex items-center justify-center">
              <Code2 className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Script Execution</h3>
            <p className="text-slate-400 text-sm">Run local Python, Node, or shell scripts with real-time streaming execution logs.</p>
          </div>

          <div className={`${GLASS_CARD} p-6 space-y-4`}>
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Task Scheduling</h3>
            <p className="text-slate-400 text-sm">Set autonomous background tasks to summarize repos, clean builds, or train local models.</p>
          </div>

          <div className={`${GLASS_CARD} p-6 space-y-4`}>
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">Persistent Memory</h3>
            <p className="text-slate-400 text-sm">Nexus extracts preferences, project parameters, and deadlines into local memory nodes.</p>
          </div>
        </div>
      </section>

      {/* PRIVACY & SECURITY COMPARISON */}
      <section className="py-20 max-w-7xl mx-auto px-6">
        <div className={`${GLASS_PANEL} p-8 md:p-12 border-white/15`}>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <ShieldCheck className="w-12 h-12 text-[#FF5D38] mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-3">Your Data Stays Yours</h2>
            <p className="text-slate-400 text-sm">100% Local execution with zero third-party cloud data leakage.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-mono text-xs">
            <div className="p-6 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-4">
              <div className="text-rose-400 font-bold flex items-center gap-2">
                <Globe className="w-4 h-4" /> TRADITIONAL CLOUD AI
              </div>
              <p className="text-slate-400">Your Code & Files → Third-Party Servers → Model Training → External Telemetry</p>
            </div>

            <div className="p-6 rounded-2xl bg-[#FF5D38]/10 border border-[#FF5D38]/30 space-y-4">
              <div className="text-[#FF5D38] font-bold flex items-center gap-2">
                <Lock className="w-4 h-4" /> ANGADGPT NEXUS
              </div>
              <p className="text-slate-200">Your Files → Local Machine (`/Users/itsak/...`) → Local AI Engine</p>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="py-24 max-w-7xl mx-auto px-6" id="pricing">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-4">
            Simple Pricing
          </h2>
          <p className="text-slate-400 text-sm md:text-base">
            Start locally for free, or upgrade for team sync and custom tool integration.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Free Tier */}
          <div className={`${GLASS_CARD} p-8 space-y-6`}>
            <div className="text-slate-400 font-mono text-xs uppercase">Community</div>
            <div className="text-4xl font-bold text-white">$0 <span className="text-xs font-normal text-slate-500">/ forever</span></div>
            <p className="text-slate-400 text-xs">Personal local AI agent for individual developers.</p>
            <ul className="space-y-3 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Full Local Model Support</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Safe File Diffs & Tool Approval</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Local Persistent Memory</li>
            </ul>
            <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="block w-full py-3 rounded-xl border border-white/20 text-white font-semibold text-xs text-center hover:bg-white/10 transition-all">Chat Now</a>
          </div>

          {/* Pro Tier */}
          <div className={`${GLASS_PANEL} p-8 space-y-6 border-[#FF5D38]/50 relative`}>
            <div className="absolute top-4 right-4 text-[10px] font-mono px-2 py-1 rounded bg-[#FF5D38]/20 text-[#FF5D38] border border-[#FF5D38]/40">PRODUCT HUNT SPECIAL</div>
            <div className="text-[#FF5D38] font-mono text-xs uppercase">Pro Agent</div>
            <div className="text-4xl font-bold text-white">$19 <span className="text-xs font-normal text-slate-500">/ month</span></div>
            <p className="text-slate-400 text-xs">Advanced background automation and multi-agent workflows.</p>
            <ul className="space-y-3 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Everything in Free</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Nightly Cron Scheduler</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Custom Local Tool Plugins</li>
            </ul>
            <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className={`block w-full py-3 ${CORAL_BTN} text-xs text-center font-semibold`}>Chat Now</a>
          </div>

          {/* Developer Tier */}
          <div className={`${GLASS_CARD} p-8 space-y-6`}>
            <div className="text-slate-400 font-mono text-xs uppercase">Developer</div>
            <div className="text-4xl font-bold text-white">$49 <span className="text-xs font-normal text-slate-500">/ month</span></div>
            <p className="text-slate-400 text-xs">Custom LLM fine-tuning, SDK access, and team features.</p>
            <ul className="space-y-3 text-xs text-slate-300 font-mono">
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Dedicated Tooling SDK</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Custom Model Fine-tuning</li>
              <li className="flex items-center gap-2"><CheckCircle2 className="w-4 h-4 text-[#FF5D38]" /> Priority Support</li>
            </ul>
            <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="block w-full py-3 rounded-xl border border-white/20 text-white font-semibold text-xs text-center hover:bg-white/10 transition-all">Contact Sales</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-12 bg-slate-950 text-slate-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-300">
            <div className="w-5 h-5 rounded bg-[#FF5D38] flex items-center justify-center font-bold text-white text-[10px]">
              A
            </div>
            <span>AngadGPT Nexus © 2026</span>
          </div>
          <div className="flex items-center gap-6">
            <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="hover:text-slate-300 transition-colors">Launch Chat App</a>
            <a href="#" className="hover:text-slate-300 transition-colors">Documentation</a>
            <a href="#" className="hover:text-slate-300 transition-colors">GitHub Repository</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
