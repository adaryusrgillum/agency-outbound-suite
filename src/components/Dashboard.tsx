"use client"

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mail, ExternalLink, Link as LinkIcon, ChevronRight, ChevronLeft, Building, Target, Zap, DollarSign, X } from 'lucide-react';
import businessesData from '@/data/businesses.json';

const ITEMS_PER_PAGE = 50;

export default function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedLead, setSelectedLead] = useState<any>(null);

  const filteredData = useMemo(() => {
    return businessesData.filter(b => {
      const nameMatch = b.name ? b.name.toString().toLowerCase().includes(searchTerm.toLowerCase()) : false;
      const emailMatch = b.email ? b.email.toString().toLowerCase().includes(searchTerm.toLowerCase()) : false;
      return nameMatch || emailMatch;
    });
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredData.length / ITEMS_PER_PAGE);
  const currentData = useMemo(() => {
    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const stats = useMemo(() => {
    const total = businessesData.length;
    const withEmail = businessesData.filter(b => b.email).length;
    const highValue = businessesData.filter(b => b.originalData?.Score > 90).length;
    return { total, withEmail, highValue };
  }, []);

  const LIVE_URL = 'https://adaryusrgillum.github.io/agency-outbound-suite';

  const handleCopyLink = (slug: string) => {
    const url = `${LIVE_URL}/proposal/${slug}`;
    navigator.clipboard.writeText(url);
    // Fake toast generic trick
    alert('Live Proposal Link copied to clipboard!');
  };

  const getEmailTemplate = (business: any, template: 'audit' | 'value' | 'short') => {
    const proposalUrl = `${LIVE_URL}/proposal/${business.slug}`;
    if (template === 'audit') {
      return {
        subject: `Question about ${business.name}'s website infrastructure`,
        body: `Hi there,\n\nI ran a diagnostic on ${business.website || business.name} and noticed a few critical conversion blockers that are actively bleeding potential clients.\n\nI built a private interactive breakdown showing exactly what's broken and the revenue impact. You can view your custom audit here:\n${proposalUrl}\n\nLet me know if you want to hop on a 5-min call to discuss.\n\nBest,\n[Your Name]`
      };
    }
    if (template === 'value') {
      return {
        subject: `New design mockup for ${business.name}`,
        body: `Hi there,\n\nI am a local web strategist and noticed your current online presence wasn't reflecting the true quality of ${business.name}.\n\nAs a proof of concept, my team put together a new strategic framework and mockup specifically for your brand. It's completely free to review: \n${proposalUrl}\n\nWould love your thoughts.\n\nBest,\n[Your Name]`
      };
    }
    return {
      subject: `Is ${business.name} taking new clients?`,
      body: `Hey,\n\nQuick question - are you taking on more volume right now at ${business.name}? \n\nI found 3 areas on your website that are throttling your traffic. I documented them here: ${proposalUrl} \n\nBest,\n[Your Name]`
    };
  };

  const openEmailPlatform = (business: any, templateParam: 'audit' | 'value' | 'short') => {
    const { subject, body } = getEmailTemplate(business, templateParam);
    window.open(`mailto:${business.email || ''}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`);
  };

  return (
    <div className="min-h-screen bg-[#020202] text-gray-200 p-6 md:p-12 relative overflow-hidden font-sans">
      {/* Immersive Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-900/20 rounded-full blur-[150px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-600/10 to-transparent" />
      </div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-blue-400 mb-4">
              <Zap className="w-3 h-3" /> Agency CRM v2.0
            </div>
            <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500 tracking-tight">
              Command Center
            </h1>
          </div>
          
          <div className="relative w-full md:w-96 group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl opacity-20 group-focus-within:opacity-50 transition duration-500 blur" />
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4" />
              <input 
                type="text" 
                placeholder="Search prospects, domains..." 
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#0a0a0a] border border-white/10 focus:border-white/20 rounded-xl py-3 pl-12 pr-4 text-sm text-white placeholder-gray-600 outline-none transition-all shadow-inner shadow-black/50"
              />
            </div>
          </div>
        </header>

        {/* METRICS ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {[
            { label: "Total Target Accounts", val: stats.total, icon: <Building className="w-5 h-5 text-gray-400" /> },
            { label: "Direct Email Available", val: stats.withEmail, icon: <Mail className="w-5 h-5 text-blue-400" /> },
            { label: "High Probability Leads", val: stats.highValue, icon: <Target className="w-5 h-5 text-blue-400" /> },
          ].map((stat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              key={i} 
              className="bg-white/5 border border-white/10 p-6 rounded-2xl glass-panel relative overflow-hidden group"
            >
              <div className="flex justify-between items-start mb-4 relative z-10">
                <span className="text-gray-400 font-medium text-sm tracking-wide">{stat.label}</span>
                {stat.icon}
              </div>
              <div className="text-4xl font-bold text-white relative z-10">
                {stat.val.toLocaleString()}
              </div>
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors" />
            </motion.div>
          ))}
        </div>

        {/* MAIN DATA GRID */}
        <div className="bg-[#050505] border border-white/10 rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)]">
          <div className="overflow-x-auto min-h-[500px]">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="border-b border-white/5 bg-[#0a0a0a]">
                  <th className="py-5 px-6 text-xs font-semibold text-gray-500 uppercase tracking-widest">Business Detail</th>
                  <th className="py-5 px-6 text-xs font-semibold text-gray-500 uppercase tracking-widest">Lead Score</th>
                  <th className="py-5 px-6 text-xs font-semibold text-gray-500 uppercase tracking-widest">Direct Contact</th>
                  <th className="py-5 px-6 text-xs font-semibold text-gray-500 uppercase tracking-widest text-right">Outbound Actions</th>
                </tr>
              </thead>
              <tbody>
                {currentData.map((business, i) => (
                  <motion.tr 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.015 }}
                    key={business.id} 
                    className="border-b border-white/[0.03] hover:bg-white/[0.02] transition-colors group cursor-default"
                  >
                    <td className="py-4 px-6">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-gray-800 to-black border border-white/10 flex items-center justify-center shrink-0 shadow-lg group-hover:border-blue-600/30 transition-colors">
                          <span className="text-sm font-bold text-gray-300">{String(business.name).charAt(0)}</span>
                        </div>
                        <div>
                          <div className="font-semibold text-gray-200 group-hover:text-white transition-colors">{business.name}</div>
                          <div className="text-xs text-gray-500 mt-0.5 max-w-[200px] truncate">{business.originalData?.Address || "No address on file"}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                       {business.originalData?.Score ? (
                          <div className="flex items-center gap-2">
                            <div className="w-full h-1.5 bg-gray-800 rounded-full overflow-hidden max-w-[60px]">
                              <div 
                                className={`h-full rounded-full ${business.originalData.Score > 90 ? 'bg-amber-500' : business.originalData.Score > 80 ? 'bg-yellow-500' : 'bg-red-500'}`} 
                                style={{ width: `${business.originalData.Score}%` }}
                              />
                            </div>
                            <span className="text-xs font-mono text-gray-400">{business.originalData.Score}</span>
                          </div>
                       ) : <span className="text-xs text-gray-600">-</span>}
                    </td>
                    <td className="py-4 px-6">
                      <div className="text-sm">
                        {business.email ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-blue-600/10 text-blue-400 text-xs font-medium border border-blue-600/20">
                            <Mail className="w-3 h-3" /> {business.email}
                          </span>
                        ) : (
                          <span className="text-gray-600 italic text-xs">Extraction Miss</span>
                        )}
                        {business.website && (
                          <a href={business.website.startsWith('http') ? business.website : `https://${business.website}`} target="_blank" rel="noreferrer" className="block text-xs mt-2 text-gray-500 hover:text-white flex items-center gap-1 transition-colors w-fit">
                            <ExternalLink className="w-3 h-3" /> {business.website.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0]}
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleCopyLink(business.slug)}
                          className="px-3 py-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-gray-300 transition-colors flex items-center gap-2 text-xs font-medium"
                        >
                          <LinkIcon className="w-3 h-3" /> Copy Link
                        </button>
                        <button 
                          onClick={() => setSelectedLead(business)}
                          className="px-3 py-1.5 bg-blue-600 hover:bg-blue-600 shadow-lg shadow-blue-600/20 rounded-lg text-white transition-all flex items-center gap-2 text-xs font-medium"
                        >
                          Launch Outreach <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            
            {filteredData.length === 0 && (
              <div className="py-24 text-center">
                <Target className="w-12 h-12 text-gray-700 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-400">No prospects located</h3>
                <p className="text-gray-600 text-sm mt-2">Adjust your search parameters</p>
              </div>
            )}
          </div>
          
          {/* PAIGNATION FOOTER */}
          {totalPages > 1 && (
            <div className="py-4 px-6 border-t border-white/5 bg-[#0a0a0a] flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-sm text-gray-500 font-medium">
                Records {((currentPage - 1) * ITEMS_PER_PAGE) + 1} - {Math.min(currentPage * ITEMS_PER_PAGE, filteredData.length)} of {filteredData.length.toLocaleString()}
              </span>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="w-8 h-8 flex items-center justify-center border border-white/10 rounded disabled:opacity-30 hover:bg-white/5 transition-all text-gray-400"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="px-4 font-mono text-sm text-gray-400 bg-black/50 py-1.5 rounded border border-white/5 shadow-inner">
                  {currentPage} <span className="opacity-50">/</span> {totalPages}
                </div>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="w-8 h-8 flex items-center justify-center border border-white/10 rounded disabled:opacity-30 hover:bg-white/5 transition-all text-gray-400"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* OUTREACH MODAL */}
      <AnimatePresence>
        {selectedLead && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="w-full max-w-2xl bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col relative"
            >
              <button onClick={() => setSelectedLead(null)} className="absolute top-4 right-4 p-2 text-gray-500 hover:text-white transition-colors bg-white/5 rounded-full z-10"><X className="w-4 h-4" /></button>
              
              <div className="p-8 border-b border-white/10 relative overflow-hidden bg-gradient-to-b from-blue-900/10 to-transparent">
                <h2 className="text-2xl font-bold mb-1">Engage: {selectedLead.name}</h2>
                <p className="text-gray-400 text-sm">Select an outreach angle to generate an automated tailored draft.</p>
              </div>

              <div className="p-8 grid gap-4 bg-[#050505]">
                {[
                  { id: 'audit', title: "The 'Broken Funnel' Audit", desc: "Aggressive problem-identification approach.", icon: <ShieldAlert className="w-5 h-5 text-red-400"/> },
                  { id: 'value', title: "The Pre-Built Value", desc: "Soft framing focusing on the new mockup.", icon: <DollarSign className="w-5 h-5 text-amber-400"/> },
                  { id: 'short', title: "The Cold 3-Liner", desc: "Extremely brief curiosity driver.", icon: <Zap className="w-5 h-5 text-blue-400"/> },
                ].map(tmpl => (
                  <button 
                    key={tmpl.id}
                    onClick={() => {
                      openEmailPlatform(selectedLead, tmpl.id as any);
                      setSelectedLead(null);
                    }}
                    className="w-full text-left p-4 rounded-xl border border-white/5 hover:border-blue-600/30 hover:bg-blue-600/5 transition-all flex items-start gap-4 group"
                  >
                    <div className="bg-[#111] p-3 rounded-lg border border-white/10 group-hover:bg-blue-600/10 transition-colors">
                       {tmpl.icon}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-200 group-hover:text-blue-400 transition-colors">{tmpl.title}</div>
                      <div className="text-sm text-gray-500 mt-1">{tmpl.desc}</div>
                    </div>
                    <ChevronRight className="w-5 h-5 ml-auto text-gray-700 group-hover:text-blue-600 my-auto transition-colors transform group-hover:translate-x-1" />
                  </button>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ShieldAlert = ({className}:{className?:string}) => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>;
