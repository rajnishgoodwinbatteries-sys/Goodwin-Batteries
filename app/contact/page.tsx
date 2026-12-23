"use client";

import { useState } from "react";
import { MapPin, Phone, Mail, Clock, ExternalLink, Loader2, ArrowRight } from "lucide-react";
import { useGlobalSettings } from "@/components/GlobalSettingsProvider";
import { supabase } from "@/lib/supabase";

export default function ContactPage() {
  const settings = useGlobalSettings();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: "", type: "" });

    try {
      const id = `GW-MSG-${Date.now().toString().slice(-6)}`;
      const { error } = await supabase.from("enquiries").insert({
        id,
        name: formData.name,
        mobile: formData.phone,
        message: formData.message,
        subject: formData.subject,
      });

      if (error) throw error;
      
      setMessage({ text: "Thank you! Your message has been sent successfully. Our team will contact you shortly.", type: "success" });
      setFormData({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (error: any) {
      setMessage({ text: "Failed to send message. Please try again or contact us directly on WhatsApp.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-white text-slate-900">
      <section className="bg-obsidian-hero bg-grid-pattern-dark text-white py-14 md:py-20 border-b border-white/10 relative overflow-hidden">
        <div className="container relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-white uppercase tracking-tight mb-4">
            CONTACT <span className="text-emerald-400">GOODWIN</span>
          </h1>
          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto">
            Have a question or need support? Our team is ready to assist you.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="flex flex-col gap-12">
              <div>
                <h2 className="text-3xl font-heading font-bold text-foreground mb-8">Get in Touch</h2>
                <div className="flex flex-col gap-8">
                  {/* Delhi Head Office */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-surface border border-border/50 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.1)]">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Delhi Head Office</h4>
                      <p className="text-muted-foreground leading-relaxed mb-2">
                        Shop No. 51, Gokhale Market,<br />
                        Opposite Tis Hazari Court,<br />
                        Delhi – 110054
                      </p>
                      <a href="https://maps.google.com/?q=Gokhale+Market+Tis+Hazari+Court+Delhi+110054" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:underline">
                        View on Google Maps <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Indore Corporate Office */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-surface border border-border/50 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.1)]">
                      <MapPin size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Indore Corporate Office</h4>
                      <p className="text-muted-foreground leading-relaxed mb-2">
                        202, 2nd Floor – Samiksh Landmark,<br />
                        Near Choithram Circle, A.B. Road,<br />
                        Indore – 452012
                      </p>
                      <a href="https://maps.google.com/?q=Samiksh+Landmark+Choithram+Circle+Indore" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary font-bold text-sm hover:underline">
                        View on Google Maps <ExternalLink size={14} />
                      </a>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-surface border border-border/50 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.1)]">
                      <Phone size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Call Us</h4>
                      <a href="tel:9667724411" className="text-muted-foreground leading-relaxed hover:text-primary transition-colors text-lg font-mono mb-1 block">Sales: 96677 24411</a>
                      <a href="tel:9220404411" className="text-muted-foreground leading-relaxed hover:text-primary transition-colors text-lg font-mono mb-1 block">Support: 92204 04411</a>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-surface border border-border/50 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.1)]">
                      <Mail size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-1">Email Us</h4>
                      <a href="mailto:sales@goodwinbatteries.com" className="text-muted-foreground leading-relaxed hover:text-primary transition-colors block mb-1">sales@goodwinbatteries.com (Sales)</a>
                      <a href="mailto:support@goodwinbatteries.com" className="text-muted-foreground leading-relaxed hover:text-primary transition-colors block">support@goodwinbatteries.com (Support)</a>
                    </div>
                  </div>

                  {/* Social Links */}
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-surface border border-border/50 rounded-xl flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,255,102,0.1)]">
                      <ExternalLink size={24} className="text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-foreground mb-3">Connect With Us</h4>
                      <div className="flex flex-wrap gap-2">
                        <a href="https://facebook.com/goodwinbatteries" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-bold hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors">Facebook</a>
                        <a href="https://instagram.com/goodwinbatteries" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-bold hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors">Instagram</a>
                        <a href="https://youtube.com/@goodwinbatteries" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-bold hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors">YouTube</a>
                        <a href="https://twitter.com/goodwinbattery" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-bold hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors">Twitter (X)</a>
                        <a href="https://linkedin.com/company/goodwinbatteries" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-surface border border-border/50 rounded-lg text-sm font-bold hover:bg-primary/10 hover:text-primary hover:border-primary transition-colors">LinkedIn</a>
                      </div>
                    </div>
                  </div>
                  
                  {/* Google Map */}
                  <div className="mt-8">
                    <h4 className="font-bold text-foreground mb-4 uppercase tracking-wider text-sm text-muted-foreground">Location Map</h4>
                    <iframe 
                      src="https://maps.google.com/maps?q=Gokhale%20Market%2C%20Tis%20Hazari%20Court%2C%20Delhi%20110054&t=&z=15&ie=UTF8&iwloc=&output=embed" 
                      width="100%" 
                      height="300" 
                      style={{ border: 0 }} 
                      allowFullScreen 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade" 
                      className="rounded-xl border border-slate-200 shadow-md"
                    ></iframe>
                  </div>

                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg h-fit relative overflow-hidden">
              <h3 className="text-2xl font-heading font-bold text-slate-900 mb-6 relative z-10">Send us a message</h3>
              
              {message.text && (
                <div className={`p-4 rounded-xl mb-6 text-sm font-medium relative z-10 ${message.type === 'success' ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-red-50 text-red-900 border border-red-200'}`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex flex-col gap-5 relative z-10">
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Full Name *</label>
                  <input 
                    type="text" 
                    placeholder="Enter your full name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 transition-all" 
                    required 
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Phone *</label>
                    <input 
                      type="tel" 
                      placeholder="10-digit mobile number"
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 transition-all" 
                      required 
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Email</label>
                    <input 
                      type="email" 
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 transition-all" 
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Subject *</label>
                  <select 
                    required 
                    value={formData.subject}
                    onChange={(e) => setFormData({...formData, subject: e.target.value})}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 transition-all"
                  >
                    <option value="">Select a Subject</option>
                    <option value="sales">Sales Enquiry</option>
                    <option value="support">Warranty / Support</option>
                    <option value="dealer">Dealership Query</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider">Message *</label>
                  <textarea 
                    rows={5} 
                    placeholder="Write your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="w-full bg-white border border-slate-300 rounded-xl px-4 py-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-[#00843D] focus:ring-2 focus:ring-emerald-500/20 transition-all resize-none" 
                    required
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="mt-2 w-full bg-[#00843D] hover:bg-[#00662F] text-white font-heading font-bold text-sm uppercase tracking-wider py-4 px-6 rounded-xl transition-colors flex items-center justify-center gap-2 disabled:opacity-70 shadow-lg cursor-pointer"
                >
                  {loading ? <Loader2 size={20} className="animate-spin" /> : "Send Enquiry"}
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
