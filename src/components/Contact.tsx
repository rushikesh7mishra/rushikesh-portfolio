
"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const updateField = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    if (status) setStatus(null);
  };

  useEffect(() => {
  if (status?.type === "success") {
    const timer = setTimeout(() => {
      setStatus(null);
    }, 5000);

    return () => clearTimeout(timer);
  }
}, [status]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (loading) return;

    setLoading(true);
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      setStatus({
        type: "success",
        message: "Your message has been sent successfully!",
      });

      setForm({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to send your message. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101010] px-6 pt-12 pb-3 sm:pt-16 sm:pb-3"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-0 top-1/3 h-80 w-80 rounded-full bg-[#C6A15B]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-20 text-center"
        >
          <h2 className="font-serif text-4xl font-semibold text-[#F1E8D7] sm:text-5xl lg:text-6xl">
            Get in <span className="text-[#C6A15B]">Touch.</span>
          </h2>

          <p className="mt-5 text-base text-[#A99D8B] sm:text-lg">
            Have a project in mind or want to collaborate? I'd love to hear from you.
          </p>

          <div className="mx-auto mt-8 h-px w-28 bg-[#C6A15B]/70" />
        </motion.div>

        {/* Main Content */}
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Left: Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3 className="font-serif text-2xl font-semibold text-[#F1E8D7]">
              Let's build something amazing.
            </h3>

            <p className="mt-5 max-w-xl text-base leading-8 text-[#A99D8B]">
              I'm always open to discussing new projects, creative ideas
              and opportunities. Feel free to reach out.
            </p>

            <div className="mt-10 space-y-5">
              <a
                href="mailto:rushikeshmishra7@gmail.com"
                className="group flex items-center gap-4"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/30 bg-[#C6A15B]/[0.06] text-[#C6A15B] transition group-hover:bg-[#C6A15B] group-hover:text-[#101010]">
                  <Mail size={19} />
                </span>

                <span className="text-sm text-[#D5C9B5] transition group-hover:text-[#C6A15B]">
                  rushikeshmishra7@gmail.com
                </span>
              </a>

              <div className="flex items-center gap-4">
                <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C6A15B]/30 bg-[#C6A15B]/[0.06] text-[#C6A15B]">
                  <MapPin size={19} />
                </span>

                <span className="text-sm text-[#D5C9B5]">
                  Odisha, India · Open to Remote
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name and Email */}
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C6A15B]">
                    NAME
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={updateField}
                    placeholder="Your name"
                    maxLength={100}
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-[#C6A15B]/25 bg-[#171512] px-5 py-4 text-sm text-[#F1E8D7] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C6A15B]">
                    EMAIL
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="your@email.com"
                    maxLength={254}
                    required
                    disabled={loading}
                    className="w-full rounded-xl border border-[#C6A15B]/25 bg-[#171512] px-5 py-4 text-sm text-[#F1E8D7] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Subject */}
              <div>
                <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C6A15B]">
                  SUBJECT
                </label>

                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={updateField}
                  placeholder="What's this about?"
                  maxLength={150}
                  required
                  disabled={loading}
                  className="w-full rounded-xl border border-[#C6A15B]/25 bg-[#171512] px-5 py-4 text-sm text-[#F1E8D7] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] disabled:opacity-60"
                />
              </div>

              {/* Message */}
              <div>
                <label className="mb-3 block text-xs font-semibold tracking-wider text-[#C6A15B]">
                  MESSAGE
                </label>

                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Tell me about your project..."
                  maxLength={5000}
                  required
                  rows={6}
                  disabled={loading}
                  className="w-full resize-none rounded-xl border border-[#C6A15B]/25 bg-[#171512] px-5 py-4 text-sm text-[#F1E8D7] outline-none transition placeholder:text-[#77716A] focus:border-[#C6A15B] disabled:opacity-60"
                />
              </div>

              {/* Hidden Honeypot Field */}
              <div className="absolute -left-[9999px]" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  type="text"
                  name="website"
                  value={form.website}
                  onChange={updateField}
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>

              {/* Status Message */}
              {status && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-sm ${
                    status.type === "success"
                      ? "border-[#C6A15B]/40 bg-[#C6A15B]/[0.07] text-[#E8D3A2]"
                      : "border-red-500/30 bg-red-500/[0.06] text-red-300"
                  }`}
                >
                  {status.type === "success" ? (
                    <CheckCircle size={18} />
                  ) : (
                    <AlertCircle size={18} />
                  )}

                  {status.message}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-3 rounded-full bg-[#C6A15B] px-8 py-4 font-semibold text-[#101010] transition duration-300 hover:bg-[#E8D3A2] hover:shadow-[0_0_25px_rgba(198,161,91,0.15)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send size={17} />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
