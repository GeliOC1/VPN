'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  Zap,
  Globe,
  Settings,
  ArrowRight,
  QrCode,
  Download,
  Cpu,
  Lock,
  Power,
  ChevronRight,
  Monitor,
  Smartphone,
  Server
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const GeliOCApp = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [speed, setSpeed] = useState({ up: 0, down: 0 });
  const [selectedServer, setSelectedServer] = useState('New York, USA');

  // Simulated traffic stats
  useEffect(() => {
    let interval: any;
    if (isConnected) {
      interval = setInterval(() => {
        setSpeed({
          up: Math.floor(Math.random() * 20) + 5,
          down: Math.floor(Math.random() * 80) + 120,
        });
      }, 1000);
    } else {
      setSpeed({ up: 0, down: 0 });
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  const handleConnect = () => {
    if (!isConnected) {
      setIsConnecting(true);
      setTimeout(() => {
        setIsConnecting(false);
        setIsConnected(true);
      }, 1500);
    } else {
      setIsConnected(false);
    }
  };

  return (
    <div className="min-h-screen relative overflow-hidden selection:bg-emerald-500/30">
      <div className="grid-bg" />
      <div className="hero-glow" />

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between pointer-events-none">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-2 pointer-events-auto"
        >
          <div className="w-10 h-10 glass-card flex items-center justify-center border-emerald-500/30">
            <Lock className="w-5 h-5 text-emerald-400" />
          </div>
          <span className="text-2xl font-bold tracking-tight bg-white bg-clip-text text-transparent opacity-90">VPN <span className="text-emerald-400">Genius</span></span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="hidden md:flex items-center gap-8 glass-card px-8 py-3 py-1 pointer-events-auto"
        >
          <a href="#" className="nav-link">Servers</a>
          <a href="#" className="nav-link">Security</a>
          <a href="#" className="nav-link">Pricing</a>
          <a href="#" className="nav-link">Docs</a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="pointer-events-auto"
        >
          <button className="btn-secondary py-2 px-6 text-sm">Sign In</button>
        </motion.div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">

          {/* Hero Content */}
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <h1 className="text-6xl md:text-8xl font-extrabold leading-tight mb-6">
                Redefining <br />
                <span className="gradient-text">Web Freedom.</span>
              </h1>
              <p className="text-xl text-slate-400 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
                Experience ultra-low latency redirection through our decentralized backbone.
                Full anonymity. No speed limits. Forever.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button
                  onClick={handleConnect}
                  className="btn-primary text-lg px-8 py-4 group"
                >
                  Get Started <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="btn-secondary text-lg px-8 py-4">Explore Nodes</button>
              </div>

              {/* Stats Bar */}
              <div className="mt-16 grid grid-cols-2 md:grid-cols-3 gap-8">
                {[
                  { label: 'Uptime', value: '99.9%' },
                  { label: 'Nodes', value: '142+' },
                  { label: 'Latency', value: '< 20ms' },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col gap-1">
                    <span className="text-3xl font-bold bg-white/90 bg-clip-text text-transparent">{stat.value}</span>
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">{stat.label}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Connect Dashboard */}
          <div className="flex-1 w-full max-w-lg relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, rotateY: -10 }}
              animate={{ opacity: 1, scale: 1, rotateY: 0 }}
              transition={{ duration: 0.8 }}
              className="glass-card p-8 border-white/10 relative z-10"
            >
              {/* Dashboard Internal */}
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className={cn("w-3 h-3 rounded-full animate-pulse", isConnected ? "bg-emerald-400" : "bg-red-400")} />
                  <span className="text-sm font-semibold tracking-wide uppercase">{isConnected ? "Connected" : "Disconnected"}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Server className="w-3 h-3" />
                  <span>{selectedServer}</span>
                </div>
              </div>

              {/* Control Wheel Area */}
              <div className="flex justify-center p-8 relative">
                <div className="absolute inset-0 bg-emerald-500/5 blur-3xl rounded-full" />
                <button
                  onClick={handleConnect}
                  disabled={isConnecting}
                  className={cn(
                    "w-48 h-48 rounded-full flex flex-col items-center justify-center transition-all duration-700 relative z-10",
                    isConnected
                      ? "bg-slate-900 shadow-[0_0_60px_-10px_rgba(16,185,129,0.3)] border-2 border-emerald-500/50"
                      : "bg-slate-900 border-2 border-white/5 hover:border-emerald-500/20"
                  )}
                >
                  {isConnecting ? (
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400" />
                  ) : (
                    <>
                      <Power className={cn("w-16 h-16 mb-2 transition-colors", isConnected ? "text-emerald-400" : "text-white/20")} />
                      <span className="text-xs font-bold uppercase tracking-widest transition-opacity duration-300 opacity-60">
                        {isConnected ? "Tap to Stop" : "Tap to Start"}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {/* Realtime Stats */}
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="glass-card bg-white/5 border-white/5 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold mb-1">Downlink</span>
                    <span className="text-xl font-bold font-mono text-emerald-400">{speed.down.toFixed(1)} <span className="text-xs">Mb/s</span></span>
                  </div>
                  <Zap className="w-4 h-4 text-emerald-400/50" />
                </div>
                <div className="glass-card bg-white/5 border-white/5 p-4 rounded-xl flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[10px] text-slate-500 uppercase font-bold mb-1">Uplink</span>
                    <span className="text-xl font-bold font-mono text-blue-400">{speed.up.toFixed(1)} <span className="text-xs">Mb/s</span></span>
                  </div>
                  <Zap className="w-4 h-4 text-blue-400/50" />
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between px-2">
                <div className="flex items-center gap-2">
                  <Lock className="w-4 h-4 text-slate-500" />
                  <span className="text-xs text-slate-500 font-medium">AES-256 Bit Encryption</span>
                </div>
                <button className="flex items-center gap-2 text-xs text-emerald-400 font-semibold hover:opacity-80 transition-opacity">
                  <Settings className="w-4 h-4" />
                  Configure
                </button>
              </div>
            </motion.div>

            {/* Background elements for Dashboard */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-500/10 rounded-full blur-3xl" />
          </div>
        </div>

        {/* Features Section */}
        <div className="mt-48 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <Globe className="w-8 h-8 text-blue-400" />,
              title: "Global Reach",
              desc: "142 node locations in 54 countries with optimized routing for zero packet loss."
            },
            {
              icon: <ShieldCheck className="w-8 h-8 text-emerald-400" />,
              title: "Military Grade",
              desc: "Open source WireGuard protocol integration with daily key rotation and no-logs policy."
            },
            {
              icon: <Zap className="w-8 h-8 text-orange-400" />,
              title: "Max Performance",
              desc: "GeliOC doesn't just encrypt; it accelerates by bypassing congested ISP routes."
            }
          ].map((f, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="glass-card p-10 group"
            >
              <div className="mb-6 p-4 glass-card inline-flex bg-white/5 border-white/5">
                {f.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{f.title}</h3>
              <p className="text-slate-400 leading-relaxed no-wrap">
                {f.desc}
              </p>
              <div className="mt-8 flex items-center gap-2 text-sm text-white/40 cursor-pointer group-hover:text-emerald-400 transition-colors">
                Learn more <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </main>

      {/* Footer / CTA */}
      <footer className="border-t border-white/5 pt-12 pb-12 text-center">
        <p className="text-sm text-slate-500">© 2026 GeliOC VPN. Built for the Decentralized Web.</p>
      </footer>

      {/* Styles for Tailwind-like behavior in Vanilla (utility classes) */}
      <style jsx>{`
        .min-h-screen { min-height: 100vh; }
        .relative { position: relative; }
        .overflow-hidden { overflow: hidden; }
        .fixed { position: fixed; }
        .top-0 { top: 0; }
        .left-0 { left: 0; }
        .right-0 { right: 0; }
        .z-50 { z-index: 50; }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
        .py-4 { padding-top: 1rem; padding-bottom: 1rem; }
        .gap-2 { gap: 0.5rem; }
        .w-10 { width: 2.5rem; }
        .h-10 { height: 2.5rem; }
        .text-2xl { font-size: 1.5rem; line-height: 2rem; }
        .font-bold { font-weight: 700; }
        .tracking-tight { letter-spacing: -0.025em; }
        .hidden { display: none; }
        @media (min-width: 768px) { .md\\:flex { display: flex; } }
        .gap-8 { gap: 2rem; }
        .px-8 { padding-left: 2rem; padding-right: 2rem; }
        .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
        .text-sm { font-size: 0.875rem; }
        .max-w-7xl { max-w: 80rem; }
        .mx-auto { margin-left: auto; margin-right: auto; }
        .pt-32 { padding-top: 8rem; }
        .pb-24 { padding-bottom: 6rem; }
        .flex-col { flex-direction: column; }
        @media (min-width: 1024px) { .lg\\:flex-row { flex-direction: row; } }
        .gap-16 { gap: 4rem; }
        .text-center { text-align: center; }
        @media (min-width: 1024px) { .lg\\:text-left { text-align: left; } }
        .text-6xl { font-size: 3.75rem; }
        @media (min-width: 768px) { .md\\:text-8xl { font-size: 6rem; } }
        .font-extrabold { font-weight: 800; }
        .leading-tight { line-height: 1.25; }
        .mb-6 { margin-bottom: 1.5rem; }
        .text-xl { font-size: 1.25rem; }
        .text-slate-400 { color: #94a3b8; }
        .max-w-xl { max-w: 36rem; }
        .mx-0 { margin-left: 0; margin-right: 0; }
        .mb-10 { margin-bottom: 2.5rem; }
        .leading-relaxed { line-height: 1.625; }
        .sm\\:flex-row { flex-direction: row; }
        .gap-4 { gap: 1rem; }
        .justify-center { justify-content: center; }
        @media (min-width: 1024px) { .lg\\:justify-start { justify-content: flex-start; } }
        .mt-16 { margin-top: 4rem; }
        .grid { display: grid; }
        .grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        @media (min-width: 768px) { .md\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); } }
        .text-3xl { font-size: 1.875rem; }
        .text-xs { font-size: 0.75rem; }
        .uppercase { text-transform: uppercase; }
        .tracking-widest { letter-spacing: 0.1em; }
        .text-slate-500 { color: #64748b; }
        .w-full { width: 100%; }
        .max-w-lg { max-w: 32rem; }
        .p-8 { padding: 2rem; }
        .mb-8 { margin-bottom: 2rem; }
        .gap-3 { gap: 0.75rem; }
        .h-3 { height: 0.75rem; }
        .w-3 { width: 0.75rem; }
        .rounded-full { border-radius: 9999px; }
        .animate-pulse { animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite; }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        .font-semibold { font-weight: 600; }
        .p-8 { padding: 2rem; }
        .w-48 { width: 12rem; }
        .h-48 { height: 12rem; }
        .bg-slate-900 { background-color: #0f172a; }
        .mt-10 { margin-top: 2.5rem; }
        .bg-white\\/5 { background-color: rgba(255, 255, 255, 0.05); }
        .border-white\\/5 { border-color: rgba(255, 255, 255, 0.05); }
        .p-4 { padding: 1rem; }
        .rounded-xl { border-radius: 0.75rem; }
        .text-emerald-400 { color: #34d399; }
        .text-blue-400 { color: #60a5fa; }
        .mt-6 { margin-top: 1.5rem; }
        .px-2 { padding-left: 0.5rem; padding-right: 0.5rem; }
        .mt-48 { margin-top: 12rem; }
        .p-10 { padding: 2.5rem; }
        .inline-flex { display: inline-flex; }
        .mb-4 { margin-bottom: 1rem; }
        .mt-8 { margin-top: 2rem; }
        .text-white\\/40 { color: rgba(255, 255, 255, 0.4); }
        .border-t { border-top-width: 1px; }
        .pt-12 { padding-top: 3rem; }
        .pb-12 { padding-bottom: 3rem; }
      `}</style>
    </div>
  );
};

export default GeliOCApp;
