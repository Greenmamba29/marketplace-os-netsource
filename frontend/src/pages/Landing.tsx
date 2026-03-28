import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Network, ShieldCheck, Zap, Globe, Cpu, Server, Router, ArrowRight } from 'lucide-react';

const Landing = () => {
  const brands = ['Cisco', 'Juniper', 'Aruba', 'Fortinet', 'Palo Alto', 'HPE', 'Dell', 'Ubiquiti'];
  return (
    <div className="py-24 flex flex-col gap-32">
      <section className="max-w-7xl mx-auto px-4 text-center">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-7xl font-black font-display mb-8 leading-tight">
          ENTERPRISE <span className="text-primary italic">NETWORK HARDWARE</span>, <br />SOURCED GLOBALLY.
        </motion.h1>
        <p className="text-xl text-surface-400 max-w-3xl mx-auto mb-12">The largest B2B inventory of switches, routers, and firewalls. Genuine certified equipment from 280+ resellers worldwide.</p>
        <div className="flex justify-center gap-4">
          <Link to="/products" className="btn btn-primary px-10 py-4 text-lg uppercase tracking-widest">Explore SKUs</Link>
          <Link to="/rfq" className="btn btn-secondary px-10 py-4 text-lg uppercase tracking-widest">Build BOM RFQ</Link>
        </div>
        <div className="grid grid-cols-3 gap-12 mt-24">
          <div><div className="text-4xl font-bold font-display">320K+</div><div className="text-surface-400 uppercase text-xs tracking-widest mt-2">SKUs in Stock</div></div>
          <div><div className="text-4xl font-bold font-display">98%</div><div className="text-surface-400 uppercase text-xs tracking-widest mt-2">Genuine Guarantee</div></div>
          <div><div className="text-4xl font-bold font-display">280+</div><div className="text-surface-400 uppercase text-xs tracking-widest mt-2">Certified Resellers</div></div>
        </div>
      </section>

      <section className="bg-surface-50 py-16 border-y border-surface-100">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-center text-xs font-black uppercase tracking-[0.4em] text-surface-400 mb-12 italic">Authorized Brand Distribution</h2>
          <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all">
            {brands.map(b => <span key={b} className="text-2xl font-black font-display italic uppercase">{b}</span>)}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
        {[
          { icon: ShieldCheck, title: 'Compliance First', desc: 'TAA compliant and NDAA verified hardware for government and enterprise.' },
          { icon: Zap, title: 'Same Day Shipping', desc: 'Critical spares shipped within 4 hours from our global logistics hubs.' },
          { icon: Cpu, title: 'Tech Verification', desc: 'Every unit passes a 25-point physical and firmware diagnostic test.' },
        ].map(f => (
          <div key={f.title} className="p-10 bg-surface-50 border border-surface-100 rounded-2xl hover:border-primary/50 transition-colors">
            <f.icon className="w-10 h-10 text-primary mb-6" />
            <h3 className="text-xl font-bold mb-4">{f.title}</h3>
            <p className="text-surface-400 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </section>

      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-primary/5 border border-primary/20 rounded-[3rem] p-20 text-center flex flex-col items-center">
           <Network className="w-16 h-16 text-primary mb-8" />
           <h2 className="text-5xl font-black font-display mb-8">Ready to upgrade your infrastructure?</h2>
           <Link to="/register" className="btn btn-primary px-12 py-5 text-xl uppercase tracking-widest">Get Sourcing Access <ArrowRight className="ml-2"/></Link>
        </div>
      </section>
    </div>
  );
};
export default Landing;
