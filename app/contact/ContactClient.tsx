"use client";

import React, { useState } from "react";
import {
  Mail,
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Phone,
  Building,
  HelpCircle,
  ExternalLink,
} from "lucide-react";

export default function ContactClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    cnNumber: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "Failed to deliver your message. Please check all fields.");
      } else {
        setSuccess(data.message || "Your message has been sent successfully!");
        setFormData({
          name: "",
          email: "",
          subject: "",
          cnNumber: "",
          message: "",
        });
      }
    } catch {
      setError("A network error occurred. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Contact Form: 7 cols */}
      <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm space-y-6">
        <div>
          <h2 className="text-xl font-bold text-brand-navy">Send Portal Feedback</h2>
          <p className="text-xs text-slate-500 mt-1">
            Use this form for technical suggestions, corrections, and general website questions.
          </p>
        </div>

        {success && (
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Message Submitted Successfully</p>
              <p className="text-xs mt-0.5">{success}</p>
            </div>
          </div>
        )}

        {error && (
          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Submission Notice</p>
              <p className="text-xs mt-0.5">{error}</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Your Full Name *
              </label>
              <input
                id="name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="e.g. John Doe"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Email Address *
              </label>
              <input
                id="email"
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="e.g. john@example.com"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="subject" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Inquiry Subject *
              </label>
              <input
                id="subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Website Suggestion / Bug Report"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red"
              />
            </div>

            <div>
              <label htmlFor="cnNumber" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
                Related CN Number (Optional)
              </label>
              <input
                id="cnNumber"
                type="text"
                value={formData.cnNumber}
                onChange={(e) => setFormData({ ...formData, cnNumber: e.target.value })}
                placeholder="e.g. 7701234567"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-brand-red"
              />
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase mb-1.5">
              Your Message *
            </label>
            <textarea
              id="message"
              required
              rows={5}
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Please describe your technical feedback, question, or inquiry in detail..."
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-brand-red resize-y"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white text-sm font-bold shadow-sm transition-all disabled:opacity-70"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Transmitting Message...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Submit Inquiry</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Official Courier Channels Directory: 5 cols */}
      <div className="lg:col-span-5 space-y-6">
        {/* Official Channels Card */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-5">
          <h2 className="text-base font-bold text-brand-navy flex items-center gap-2">
            <Building className="w-4 h-4 text-brand-red" />
            Official TCS Courier Care Directory
          </h2>

          <div className="space-y-4 text-xs text-slate-600">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-800 block">Pakistan UAN Customer Helpline</span>
              <p className="text-slate-600 font-mono text-sm">111-123-456 (+92 21 111-123-456)</p>
              <span className="text-[11px] text-slate-400 block">
                For delayed parcels, COD complaints, and Express Centre pickup (standard call charges apply)
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-800 block">Official Customer Care Email</span>
              <p className="text-slate-600 font-mono text-sm">customercare@tcs.com.pk</p>
              <span className="text-[11px] text-slate-400 block">
                Include your 10–13 digit CN number when filing a parcel inquiry
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-800 block">UAE Helpline (Middle East)</span>
              <p className="text-slate-600 font-mono text-sm">+971 600 565651</p>
              <span className="text-[11px] text-slate-400 block">
                Official UAE Customer Service desk
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <span className="font-bold text-slate-800 block">Official Website</span>
              <p className="text-red-600 font-medium break-all">
                https://www.tcsexpress.com
              </p>
            </div>
          </div>
        </div>

        {/* Portal Information Card (Clean White Card) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-xs font-bold text-[#F21E26] uppercase tracking-wider">
            <Mail className="w-4 h-4" />
            <span>Platform Technical Webmaster</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            For technical server matters, privacy rights requests, or API integration discussions:
          </p>
          <p className="font-mono text-xs text-[#F21E26] font-bold bg-red-50 border border-red-100 px-3 py-2 rounded-lg inline-block">
            support@tcstracking.org
          </p>
        </div>
      </div>
    </div>
  );
}
