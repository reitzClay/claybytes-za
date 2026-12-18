import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', business: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-[#0b1120] border border-[#3c666b]/30 rounded-3xl p-8 sm:p-12 shadow-2xl">
        <div className="space-y-6">
          <span className="text-xs font-mono text-[#4561d1] uppercase tracking-wider">Book an Audit</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Ready to Stop Missing Calls &amp; Automate Your Spreadsheets?
          </h2>
          <p className="text-sm text-[#9baeb0] leading-relaxed">
            Book a 15-minute onsite or Zoom audit with Clayton Reitz. We review your current phone and spreadsheet workflow and show you how Clibo can be live in 7 days.
          </p>

          <div className="space-y-4 pt-4 text-xs">
            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-[#3c666b]/20 border border-[#3c666b]/40 flex items-center justify-center text-[#3c666b]">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold block">Headquarters</span>
                <span className="text-[#9baeb0]">Ceres, Witzenberg Valley, Western Cape</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-[#4561d1]/20 border border-[#4561d1]/40 flex items-center justify-center text-[#4561d1]">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold block">Email Inquiries</span>
                <span className="text-[#9baeb0]">info@claybytes.co.za</span>
              </div>
            </div>

            <div className="flex items-center gap-3 text-white">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold block">Direct WhatsApp</span>
                <span className="text-[#9baeb0]">+27 (0)82 000 0000</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#0f172a] border border-[#3c666b]/40 rounded-2xl p-6 sm:p-8">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-lg font-bold text-white mb-2">Request 15-Min Discovery Audit</h3>
              <div>
                <label className="block text-xs font-mono text-[#9baeb0] mb-1">Your Name</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Pieter van der Merwe"
                  className="w-full bg-[#0b1120] border border-[#3c666b]/40 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#4561d1]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9baeb0] mb-1">Business / Farm Name</label>
                <input
                  type="text"
                  required
                  value={form.business}
                  onChange={(e) => setForm({ ...form, business: e.target.value })}
                  placeholder="e.g. Ceres Packhouse Co-op"
                  className="w-full bg-[#0b1120] border border-[#3c666b]/40 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#4561d1]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9baeb0] mb-1">WhatsApp / Phone Number</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="+27 82 000 0000"
                  className="w-full bg-[#0b1120] border border-[#3c666b]/40 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#4561d1]"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#9baeb0] mb-1">Your Workflow / Bottleneck</label>
                <textarea
                  rows={3}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about your missed calls, spreadsheet queries, or WhatsApp needs..."
                  className="w-full bg-[#0b1120] border border-[#3c666b]/40 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-[#4561d1] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#3c666b] to-[#4561d1] hover:opacity-90 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Submit Audit Request</span>
              </button>
            </form>
          ) : (
            <div className="py-12 text-center space-y-4">
              <div className="w-14 h-14 bg-emerald-500/20 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto text-emerald-400">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white">Audit Request Received!</h3>
              <p className="text-xs text-[#9baeb0] leading-relaxed">
                Thank you, <span className="text-white font-bold">{form.name}</span>. Clayton Reitz will review your inquiry for <span className="text-white font-bold">{form.business}</span> and contact you via WhatsApp shortly.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
