import React from 'react';
import { Zap, ShieldCheck, MapPin, Mail, Phone } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b1120] border-t border-[#3c666b]/30 text-[#9baeb0] py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Col 1: Brand & Bio */}
        <div className="space-y-4 md:col-span-1">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#3c666b] flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-white text-lg">ClayBytes</span>
          </div>
          <p className="text-xs leading-relaxed text-[#9baeb0]">
            Vertical AI & Workflow Automation Provider. Building high-throughput voice, WhatsApp, and document operations AI for deskless South African businesses.
          </p>
          <div className="flex items-center gap-2 text-xs text-emerald-400 font-mono">
            <ShieldCheck className="w-4 h-4" />
            <span>B-BBEE Level 1 Contributor</span>
          </div>
        </div>

        {/* Col 2: Legal & Company Info */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-white uppercase tracking-wider">Company Details</h4>
          <ul className="space-y-2 text-xs">
            <li><strong className="text-white">Entity:</strong> ClayBytes (Pty) Ltd</li>
            <li><strong className="text-white">CIPC Reg:</strong> 2026/960006/07</li>
            <li><strong className="text-white">Location:</strong> Ceres, Witzenberg, Western Cape</li>
            <li><strong className="text-white">Compliance:</strong> POPIA-Ready Architecture</li>
          </ul>
        </div>

        {/* Col 3: Navigation */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-white uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-2 text-xs">
            <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
            <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
            <li><a href="#products" className="hover:text-white transition-colors">Products & Solutions</a></li>
            <li><a href="#price" className="hover:text-white transition-colors">Pricing & Tiers</a></li>
            <li><a href="#contact" className="hover:text-white transition-colors">Contact & Audit</a></li>
          </ul>
        </div>

        {/* Col 4: Contact & Direct WhatsApp */}
        <div className="space-y-3">
          <h4 className="text-xs font-mono text-white uppercase tracking-wider">Get in Touch</h4>
          <ul className="space-y-2 text-xs">
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#4561d1]" />
              <span>Witzenberg Valley, Ceres, ZA</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#4561d1]" />
              <span>info@claybytes.co.za</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#4561d1]" />
              <span>+27 (0)82 000 0000</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-8 border-t border-[#3c666b]/20 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#9baeb0]/60">
        <p>&copy; 2026 ClayBytes (Pty) Ltd. All rights reserved.</p>
        <p className="font-mono mt-2 sm:mt-0">Edge Hosted: Cloudflare CPT/JNB Node • LiveKit Real-Time Voice</p>
      </div>
    </footer>
  );
};
