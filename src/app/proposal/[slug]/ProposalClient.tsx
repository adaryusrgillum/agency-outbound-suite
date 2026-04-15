"use client"

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldAlert, AlertTriangle, ArrowRight, CheckCircle2, TrendingDown, Timer, Smartphone, Play, Calculator, Mail } from 'lucide-react';
import { InlineWidget } from 'react-calendly';

export default function ProposalClient({ business }: { business: any }) {
  const [mounted, setMounted] = useState(false);
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 100]);

  // ROI Calculator State
  const [avgTicket, setAvgTicket] = useState(500);
  const [monthlyTraffic, setMonthlyTraffic] = useState(1000);
  
  useEffect(() => { setMounted(true); }, []);

  if (!mounted) return null;

  const currentConversion = 0.01; // 1%
  const newConversion = 0.035; // 3.5%
  
  const currentRevenue = monthlyTraffic * currentConversion * avgTicket;
  const newRevenue = monthlyTraffic * newConversion * avgTicket;
  const monthlyGain = newRevenue - currentRevenue;

  return (
    <div className="min-h-screen bg-[#020202] text-gray-200 selection:bg-blue-500/30 font-sans overflow-hidden">
      {/* Cinematic Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.15, 0.1] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] sm:top-[-20%] left-[-10%] sm:left-1/4 w-[60vw] h-[60vw] bg-blue-600/20 rounded-full blur-[150px] mix-blend-screen" 
        />
        <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] bg-blue-700/10 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-[-10%] left-1/3 w-[50vw] h-[50vw] bg-blue-800/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay pointer-events-none" />
      </div>

      {/* Grid Overlay */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/5 py-4 px-6 md:px-12 flex justify-between items-center transition-all">
        <div className="font-bold text-xl tracking-tighter text-white flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] animate-pulse" />
          GrowthLab
        </div>
        <button className="px-5 py-2.5 bg-white text-black font-semibold rounded-full hover:scale-105 transition-all text-sm shadow-[0_0_20px_rgba(255,255,255,0.2)]">
          Claim My Mockup
        </button>
      </nav>

      <main className="relative z-10 pt-32 sm:pt-40 pb-24 px-6 md:px-12 max-w-[1400px] mx-auto flex flex-col gap-32 sm:gap-48 overflow-x-visible">
        
        {/* HERO SECTION */}
        <section className="min-h-[75vh] flex flex-col items-center justify-center gap-8 relative text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", damping: 20 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 w-fit text-xs font-bold uppercase tracking-widest shadow-[0_0_30px_rgba(2ef,68,68,0.1)]"
          >
            <Terminal className="w-4 h-4" />
            Diagnostic Report Complete
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8, ease: "easeOut" }}
            className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter leading-[0.95] text-white max-w-5xl [text-shadow:0_0_40px_rgba(255,255,255,0.1)]"
          >
            Is <span className="bg-clip-text text-transparent bg-gradient-to-br from-blue-400 via-blue-300 to-blue-400 inline-block px-2">{business.name}</span> silently losing clients right now?
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg sm:text-xl text-gray-400 max-w-2xl leading-relaxed mt-4"
          >
            We ran a raw data audit on <strong className="text-white font-medium">{business.website || "your primary digital endpoints"}</strong>. We isolated 3 massive gaps in your infrastructure that are feeding your competitors traffic.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 mt-8 w-full sm:w-auto"
          >
             <button onClick={() => document.getElementById('audit')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-white text-black rounded-full font-bold shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] hover:scale-105 transition-all flex items-center justify-center gap-2">
              View The Damage <Play className="w-4 h-4 fill-black" />
            </button>
          </motion.div>
        </section>

        {/* Before / After 3D Mockup Display */}
        <section className="relative z-20 flex flex-col items-center justify-center min-h-screen py-12 w-full max-w-[1400px] mx-auto perspective-[2000px]">
          
          <div className="text-center mb-16 relative z-30">
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Bleeding Edge</span> vs The <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-blue-600">Modern Standard</span>
            </h2>
          </div>

          <div className="flex flex-col lg:flex-row w-full gap-12 lg:gap-20 justify-center items-center px-4">
            {/* LEFT: Current State (Screenshot API) */}
            <motion.div 
               style={{ y: y1 }}
               initial={{ rotateY: 15, z: -100, opacity: 0.7 }}
               whileInView={{ rotateY: 15, z: -100, opacity: 0.8 }}
               viewport={{ once: true }}
               transition={{ duration: 1, type: "spring" }}
               whileHover={{ opacity: 1, z: 0, rotateY: 0, filter: "grayscale(0)", scale: 1.02 }}
               className="flex-1 w-full max-w-[600px] rounded-2xl overflow-hidden border border-red-500/20 shadow-2xl relative bg-[#0a0a0a] flex flex-col filter grayscale-[1] transition-all cursor-crosshair z-10"
            >
              <div className="absolute inset-0 bg-red-900/20 mix-blend-color pointer-events-none" />
              {/* Mac Browser Frame */}
              <div className="h-10 bg-[#151515] flex items-center px-4 gap-2 border-b border-red-500/10 relative shrink-0">
                <div className="w-3 h-3 rounded-full bg-red-500/80 animate-pulse" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="w-3 h-3 rounded-full bg-zinc-800" />
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#050505] px-4 py-1 rounded-md border border-red-500/20 text-[11px] text-red-500/70 font-mono line-through truncate max-w-[200px]">
                  🔒 {business.website ? business.website.replace(/^https?:\/\//i, '') : 'current-setup.com'}
                </div>
              </div>
              {/* Screenshot Body */}
              <div className="flex-1 relative bg-[#050505] min-h-[400px] sm:min-h-[500px]">
                {business.website ? (
                  <img 
                    src={`https://image.thum.io/get/width/1200/crop/1000/https://${business.website.replace(/^https?:\/\//i, '')}`} 
                    alt="Current Website" 
                    className="w-full h-full object-cover object-top opacity-50" 
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-red-500/50 font-mono text-sm border border-red-500/20 p-4 m-8 border-dashed rounded-xl text-center">
                    <AlertTriangle className="w-6 h-6 mr-3 mx-auto mb-2 inline-block" /> <br/> NO DIGITAL INFRASTRUCTURE DETECTED
                  </div>
                )}
                <div className="absolute top-4 left-4 bg-red-500/10 backdrop-blur-md text-red-400 border border-red-500/30 px-4 py-2 rounded-lg text-xs font-bold uppercase shadow-lg flex flex-col gap-1">
                  <span className="flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full animate-ping"/> Current Asset</span>
                  <span className="text-[10px] text-red-500/50">Performance: Critical</span>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: New Standard (GrowthLab Framework) */}
            <motion.div 
               style={{ y: y2 }}
               initial={{ rotateY: -15, z: 0, opacity: 0 }}
               whileInView={{ rotateY: -15, z: 50, opacity: 1 }}
               viewport={{ once: true }}
               transition={{ duration: 1, type: "spring", delay: 0.2 }}
               whileHover={{ z: 100, scale: 1.05, rotateY: 0 }}
               className="flex-1 w-full max-w-[650px] rounded-2xl overflow-hidden border border-amber-500/40 shadow-[0_0_100px_rgba(34,197,94,0.15)] relative bg-[#0a0a0a] flex flex-col z-20 backdrop-blur-xl"
            >
              {/* Mac Browser Frame */}
              <div className="h-10 bg-[#101010] flex items-center px-4 gap-2 border-b border-amber-500/10 relative shrink-0">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f] shadow-[0_0_10px_rgba(39,201,63,0.8)]" />
                <div className="absolute left-1/2 -translate-x-1/2 flex items-center gap-2 bg-amber-500/10 px-4 py-1 rounded-md border border-amber-500/30 text-[11px] text-amber-400 font-mono shadow-[0_0_15px_rgba(34,197,94,0.2)]">
                  🔒 upgrade.{business.website ? business.website.replace(/^https?:\/\//i, '').replace(/^www\./i, '') : 'client.com'}
                </div>
              </div>
              
              {/* Premium Realistic Interface Mockup */}
              <div className="flex-1 relative bg-black overflow-hidden min-h-[450px] sm:min-h-[550px] flex flex-col justify-between">
                 {/* Decorative Top Gradient */}
                 <div className="absolute top-0 w-full h-[500px] bg-[radial-gradient(ellipse_at_top,rgba(0,180,100,0.15)_0%,transparent_70%)] pointer-events-none" />
                 
                 {/* Mockup Header */}
                 <header className="p-6 sm:p-8 flex items-center justify-between z-10 border-b border-white/[0.03]">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-400 to-blue-600 shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center justify-center">
                        <span className="text-sm font-black text-black">{String(business.name).charAt(0)}</span>
                      </div>
                      <span className="font-bold text-white tracking-widest text-sm uppercase">{business.name.split(' ')[0]} PRO</span>
                   </div>
                   <div className="hidden sm:flex items-center gap-6 text-xs font-semibold text-gray-400">
                     <span className="hover:text-amber-400 cursor-pointer">Products</span>
                     <span className="hover:text-amber-400 cursor-pointer">Solutions</span>
                     <span className="hover:text-amber-400 cursor-pointer">Testimonials</span>
                     <div className="px-4 py-2 bg-white/10 text-white rounded-full ml-4">Start Scaling</div>
                   </div>
                 </header>

                 {/* Mockup Hero Body */}
                 <div className="px-6 pb-20 sm:pb-32 z-10 max-w-2xl mx-auto text-center flex-1 flex flex-col justify-center items-center mt-12">
                   <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-full text-[10px] font-bold uppercase tracking-widest mb-6">
                     <CheckCircle2 className="w-3 h-3" /> Fully Optimized System Active
                   </div>
                   <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1] mb-6">
                     Outpace The Market <br/>
                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-blue-500 to-amber-600">On Autopilot.</span>
                   </h1>
                   <p className="text-sm sm:text-base text-gray-400 max-w-lg mb-10 leading-relaxed font-medium">
                     Your business deserves digital infrastructure that works 24/7. High-ticket sales, automated booking, zero friction.
                   </p>
                   <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                     <div className="px-8 py-3 bg-white text-black font-bold text-sm rounded cursor-pointer shadow-[0_0_30px_rgba(255,255,255,0.2)]">Book Consultation</div>
                     <div className="px-8 py-3 bg-transparent border border-white/20 text-white font-bold text-sm rounded cursor-pointer hover:bg-white/5">Watch Demo</div>
                   </div>
                 </div>

                 {/* Simulated Floating Browser Widgets */}
                 <div className="absolute right-[-20px] top-1/3 w-64 p-4 rounded-xl bg-[#111] border border-white/10 shadow-2xl z-20 flex flex-col gap-3 transform rotate-[-5deg]">
                   <div className="flex justify-between items-center text-xs text-gray-400 font-semibold uppercase tracking-wider mb-1">
                     <span>Conversion Rate</span>
                     <span className="text-amber-400">+312%</span>
                   </div>
                   <div className="w-full h-8 bg-[#0a0a0a] rounded border border-white/5 relative overflow-hidden">
                     {/* Fake Graph */}
                     <svg className="w-full h-full text-amber-500 opacity-50" viewBox="0 0 100 30" preserveAspectRatio="none">
                       <path d="M0,30 Q20,25 40,20 T70,10 T100,5" fill="none" stroke="currentColor" strokeWidth="2" />
                       <path d="M0,30 Q20,25 40,20 T70,10 T100,5 L100,30 L0,30 Z" fill="currentColor" opacity="0.2" />
                     </svg>
                   </div>
                 </div>

                 <div className="absolute left-[-20px] bottom-1/4 w-48 p-4 rounded-xl bg-amber-500/10 border border-amber-500/30 backdrop-blur-md shadow-2xl z-20 flex items-center gap-4 transform rotate-[5deg]">
                    <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center border-4 border-black shrink-0">
                      <Terminal className="w-4 h-4 text-black" />
                    </div>
                    <div>
                      <div className="text-xs text-amber-400 font-bold tracking-widest uppercase">System</div>
                      <div className="text-sm font-semibold text-white">Online</div>
                    </div>
                 </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ISSUES SECTION */}
        <section id="audit" className="scroll-mt-32 max-w-6xl mx-auto w-full relative">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Bleeding Edge.</span>
            </h2>
            <p className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
              You aren't losing to competitors because they are better. You're losing because their digital friction is lower than yours. 
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: <Timer className="w-10 h-10 text-orange-400" />,
                title: "Bounce Velocity",
                desc: "Amazon found a 100ms load delay cost 1% of sales. If your site isn't loading instantly on a 5G connection, you are immediately abandoned by high-intent local buyers.",
                metric: "72% Drop-off"
              },
              {
                icon: <Smartphone className="w-10 h-10 text-blue-400" />,
                title: "Mobile Architecture",
                desc: "Over 68% of local searches are mobile. If a user needs to pinch-to-zoom to read your phone number, they will hit the back button and call someone else.",
                metric: "Failed UX"
              },
              {
                icon: <TrendingDown className="w-10 h-10 text-blue-400" />,
                title: "Funnel Vacuum",
                desc: "Your site is an informational brochure, not a mousetrap. There is zero psychological pull forcing a user to surrender their email or book an estimate immediately.",
                metric: "0% Capture"
              }
            ].map((issue, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.15, type: 'spring' }}
                className="bg-[#0c0c0c] border border-white/5 rounded-3xl p-8 hover:bg-[#111] transition-colors relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 font-bold text-6xl text-white select-none pointer-events-none group-hover:scale-110 transition-transform">
                  0{idx + 1}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center mb-8 shadow-inner group-hover:scale-110 group-hover:bg-white/[0.08] transition-all">
                  {issue.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{issue.title}</h3>
                <p className="text-gray-400 leading-relaxed text-sm mb-6 min-h-[80px]">{issue.desc}</p>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-red-500/10 text-red-400 rounded-full text-xs font-bold border border-red-500/20">
                  {issue.metric}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ROI CALCULATOR SECTION */}
        <section className="relative py-12">
          <div className="absolute inset-0 bg-blue-900/10 -mx-[50vw] px-[50vw] border-y border-white/5" />
          <div className="relative z-10 flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full text-xs font-bold uppercase tracking-wider border border-amber-500/20 mb-2">
                <Calculator className="w-3 h-3"/> Cost of Inaction
              </div>
              <h2 className="text-4xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                Calculate your <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-blue-600">Lost Monthly Revenue</span>
              </h2>
              <p className="text-gray-400 text-lg">
                Fixing your funnel isn't an expense, it's plugging a hole in your pocket. Adjust the numbers below to match your business.
              </p>
            </div>
            
            <div className="flex-1 w-full bg-[#050505] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-3xl rounded-full" />
               <div className="space-y-8 relative z-10">
                 <div>
                   <div className="flex justify-between text-sm mb-2 font-medium">
                     <span className="text-gray-300">Monthly Website Visitors</span>
                     <span className="text-white bg-white/10 px-2 py-0.5 rounded">{monthlyTraffic}</span>
                   </div>
                   <input type="range" min="100" max="10000" step="100" value={monthlyTraffic} onChange={e => setMonthlyTraffic(Number(e.target.value))} className="w-full accent-amber-500" />
                 </div>
                 
                 <div>
                   <div className="flex justify-between text-sm mb-2 font-medium">
                     <span className="text-gray-300">Average Client Value ($)</span>
                     <span className="text-white bg-white/10 px-2 py-0.5 rounded">${avgTicket}</span>
                   </div>
                   <input type="range" min="100" max="5000" step="100" value={avgTicket} onChange={e => setAvgTicket(Number(e.target.value))} className="w-full accent-amber-500" />
                 </div>

                 <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/10">
                    <div className="p-4 bg-red-500/5 rounded-2xl border border-red-500/10">
                      <div className="text-xs text-red-400 mb-1 font-semibold uppercase tracking-wider">Current Revenue (1%)</div>
                      <div className="text-2xl font-bold text-white">${currentRevenue.toLocaleString()}</div>
                    </div>
                    <div className="p-4 bg-amber-500/10 rounded-2xl border border-amber-500/30 relative">
                      <div className="absolute -top-3 -right-3 text-[10px] bg-amber-500 text-black px-2 py-1 rounded-full animate-bounce font-bold">+250% Boost</div>
                      <div className="text-xs text-amber-400 mb-1 font-semibold uppercase tracking-wider">New Revenue (3.5%)</div>
                      <div className="text-2xl font-bold text-white">${newRevenue.toLocaleString()}</div>
                    </div>
                 </div>

                 <div className="pt-2 text-center text-sm font-medium text-gray-400 border-white/10">
                   You are losing <span className="text-amber-400 font-bold text-lg">${monthlyGain.toLocaleString()} / mo</span> by ignoring your digital infrastructure.
                 </div>
               </div>
            </div>
          </div>
        </section>

        {/* EXECUTION & ONBOARDING STRATEGY */}
        <section className="relative z-20 py-24 border-t border-white/10">
          <div className="absolute inset-x-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-blue-500/50 to-transparent" />
          
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white mb-4">
              The Path To <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-500">Execution.</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We don't do proposals. We do immediate deployment. Here is exactly what happens when you hit the button below.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
            {/* The Timeline */}
            <div className="flex-1 space-y-8 relative before:absolute before:inset-y-0 before:left-[19px] before:w-0.5 before:bg-white/10">
              {[
                { step: "01", title: "Free Custom Build", desc: "We design and code a custom high-performance funnel for your business absolutely free. You review it before paying a dime." },
                { step: "02", title: "Infrastructure Transfer", desc: "Once approved, we map it to your domain, set up the SSL, and integrate the calendar routing systems." },
                { step: "03", title: "Go-Live & Scale", desc: "We launch the platform. Your traffic conversion rate instantly spikes, and lead notifications route directly to your phone." }
              ].map((phase, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="relative pl-12"
                >
                  <div className="absolute left-[-1px] top-1 w-10 h-10 rounded-full bg-[#0a0a0a] border-2 border-blue-500 flex items-center justify-center text-xs font-bold text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                    {phase.step}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{phase.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{phase.desc}</p>
                </motion.div>
              ))}
            </div>

            {/* REAL CALENDLY INTEGRATION */}
            <div className="flex-1 w-full bg-[#050505] border border-white/10 rounded-3xl overflow-hidden shadow-2xl relative h-[700px]">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] rounded-full pointer-events-none z-0" />
               <div className="relative z-10 w-full h-[750px] -mt-2">
                 <InlineWidget 
                    url="https://calendly.com/adaryusgillum15" 
                    styles={{ height: '100%', width: '100%', overflow: 'hidden' }}
                    pageSettings={{
                      backgroundColor: '050505',
                      hideEventTypeDetails: false,
                      hideLandingPageDetails: false,
                      primaryColor: '3b82f6',
                      textColor: 'ffffff'
                    }}
                 />
               </div>
            </div>
          </div>
        </section>

        <footer className="border-t border-white/10 pt-10 pb-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600 gap-4">
          <div><span className="font-bold text-gray-400">GrowthLab Agency</span> © {new Date().getFullYear()}</div>
          <div className="bg-white/5 py-1.5 px-4 rounded-full border border-white/5 text-xs font-mono">
            Prepared exclusively for: <span className="text-white ml-2">{business.name}</span>
          </div>
        </footer>

      </main>
    </div>
  );
}
