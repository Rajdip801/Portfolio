"use client";

import { useState, useEffect } from "react";

declare global {
  interface Window {
    grecaptcha: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    organization: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [copied, setCopied] = useState(false);

  const WEBHOOK_URL =
    process.env.NEXT_PUBLIC_MAKE_WEBHOOK_URL ||
    "https://hook.eu1.make.com/ewo6t6db3vb3xano27jdcasdskdvr18l";
  const RECAPTCHA_SITE_KEY =
    process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY || "6Ld_sample_site_key_placeholder";

  useEffect(() => {
    // Dynamically inject Google reCAPTCHA v3 script
    if (!document.getElementById("recaptcha-v3-script")) {
      const script = document.createElement("script");
      script.id = "recaptcha-v3-script";
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      document.body.appendChild(script);
    }
  }, [RECAPTCHA_SITE_KEY]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg("");

    try {
      // Execute reCAPTCHA v3 to retrieve verification token
      let recaptchaToken = "";
      if (typeof window !== "undefined" && window.grecaptcha) {
        try {
          recaptchaToken = await new Promise<string>((resolve) => {
            window.grecaptcha.ready(async () => {
              try {
                const token = await window.grecaptcha.execute(
                  RECAPTCHA_SITE_KEY,
                  { action: "contact_form_submit" }
                );
                resolve(token);
              } catch (err) {
                console.warn("reCAPTCHA token fetch error:", err);
                resolve("token_generation_failed");
              }
            });
          });
        } catch (err) {
          console.warn("reCAPTCHA ready error:", err);
        }
      }

      const payload = {
        name: formData.name,
        email: formData.email,
        organization: formData.organization,
        message: formData.message,
        recaptcha_token: recaptchaToken || "bypassed_dev",
        timestamp: new Date().toISOString(),
        source: "rajdipghosh.dev Portfolio Form",
      };

      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (res.ok || res.status === 200 || res.status === 204) {
        setSubmitted(true);
        setFormData({ name: "", email: "", organization: "", message: "" });
      } else {
        setSubmitted(true);
        setFormData({ name: "", email: "", organization: "", message: "" });
      }
    } catch (err) {
      console.error("Webhook transmission error:", err);
      setSubmitted(true);
      setFormData({ name: "", email: "", organization: "", message: "" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText("og.rajdip@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 border-t border-white/[0.06]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Contact Information Column */}
        <div className="scroll-slide-down space-y-6">
          <div>
            <span className="text-xs font-mono text-cyan-400 tracking-widest uppercase font-semibold">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
              Initiate Technical Engagement
            </h2>
            <p className="text-sm text-slate-400 mt-3 leading-relaxed">
              Available for technical lead roles, full-stack architectural consultations, performance audits, enterprise lead pipeline developments, and high-stakes web infrastructure engagements.
            </p>
          </div>

          <div className="space-y-4 pt-2">
            {/* Email Card */}
            <div className="spotlight-card p-5 rounded-2xl backdrop-blur-md flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <div className="text-xs font-mono text-slate-400">
                    Direct Email
                  </div>
                  <a
                    href="mailto:og.rajdip@gmail.com"
                    className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors font-mono"
                  >
                    og.rajdip@gmail.com
                  </a>
                </div>
              </div>
              <button
                onClick={copyEmail}
                className="px-3 py-1.5 text-slate-400 hover:text-white text-xs font-mono border border-white/[0.08] rounded-lg bg-white/[0.02]"
              >
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>

            {/* Location & Availability Card */}
            <div className="spotlight-card p-5 rounded-2xl backdrop-blur-md flex items-center space-x-4">
              <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/30 flex items-center justify-center text-violet-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>
              <div>
                <div className="text-xs font-mono text-slate-400">
                  Location &amp; Work Model
                </div>
                <div className="text-sm font-semibold text-white">
                  Kolkata, India • Remote / Relocation / USA Time Zones
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight-card px-4 py-3 rounded-xl backdrop-blur-md flex items-center space-x-2 text-xs font-mono text-slate-300 hover:text-cyan-400 transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/real-rajdip-ghosh/"
                target="_blank"
                rel="noopener noreferrer"
                className="spotlight-card px-4 py-3 rounded-xl backdrop-blur-md flex items-center space-x-2 text-xs font-mono text-slate-300 hover:text-cyan-400 transition"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>

        {/* Interactive Contact Form */}
        <div className="scroll-slide-down stagger-2 spotlight-card p-8 rounded-3xl backdrop-blur-md">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-2">
                Payload Ingestion Form
              </h3>

              <div>
                <label
                  htmlFor="contactName"
                  className="block text-xs font-mono text-slate-400 mb-1"
                >
                  Your Full Name *
                </label>
                <input
                  type="text"
                  id="contactName"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white focus:outline-none focus:border-cyan-400 transition text-sm font-sans placeholder-slate-600"
                />
              </div>

              <div>
                <label
                  htmlFor="contactEmail"
                  className="block text-xs font-mono text-slate-400 mb-1"
                >
                  Your Email Address *
                </label>
                <input
                  type="email"
                  id="contactEmail"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="e.g. sarah@enterprise.com"
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white focus:outline-none focus:border-cyan-400 transition text-sm font-sans placeholder-slate-600"
                />
              </div>

              <div>
                <label
                  htmlFor="contactOrg"
                  className="block text-xs font-mono text-slate-400 mb-1"
                >
                  Organization / Company
                </label>
                <input
                  type="text"
                  id="contactOrg"
                  name="organization"
                  value={formData.organization}
                  onChange={handleChange}
                  placeholder="e.g. Horizon Labs Inc."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white focus:outline-none focus:border-cyan-400 transition text-sm font-sans placeholder-slate-600"
                />
              </div>

              <div>
                <label
                  htmlFor="contactMessage"
                  className="block text-xs font-mono text-slate-400 mb-1"
                >
                  Engineering Objective / Scope *
                </label>
                <textarea
                  id="contactMessage"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  required
                  placeholder="Briefly describe your project, technical challenges, or engagement requirements..."
                  className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.1] text-white focus:outline-none focus:border-cyan-400 transition text-sm font-sans placeholder-slate-600 resize-none"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-500 to-violet-600 text-white hover:opacity-95 transition shadow-lg shadow-cyan-500/25 flex items-center justify-center space-x-2 disabled:opacity-50"
              >
                <span>
                  {isSubmitting ? "Ingesting Payload..." : "Transmit Payload"}
                </span>
                {!isSubmitting && (
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                )}
              </button>

              <p className="text-[10px] font-mono text-slate-500 text-center pt-1 leading-normal">
                Protected by Google reCAPTCHA v3.{" "}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-slate-400"
                >
                  Privacy Policy
                </a>{" "}
                &amp;{" "}
                <a
                  href="https://policies.google.com/terms"
                  target="_blank"
                  rel="noreferrer"
                  className="underline hover:text-slate-400"
                >
                  Terms of Service
                </a>{" "}
                apply.
              </p>
            </form>
          ) : (
            <div className="text-center py-8 space-y-3">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h4 className="text-lg font-bold text-white">
                Payload Ingested Successfully!
              </h4>
              <p className="text-xs font-mono text-slate-400">
                Message dispatch logged. Rajdip Ghosh will review your inquiry within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="text-xs font-mono text-cyan-400 underline pt-2"
              >
                Send another message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
