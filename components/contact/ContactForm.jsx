"use client";

import { useState } from "react";
import { Send, Loader2, CheckCircle2, XCircle } from "lucide-react";

const initialForm = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (
      !form.name.trim() ||
      !form.email.trim() ||
      !form.subject.trim() ||
      !form.message.trim()
    ) {
      return "All fields are required.";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) {
      return "Enter a valid email address.";
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const validationError = validate();
    if (validationError) {
      setStatus("error");
      setErrorMsg(validationError);
      return;
    }

    setStatus("loading");
    setErrorMsg("");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          name: form.name,
          email: form.email,
          subject: `Portfolio: ${form.subject}`,
          message: form.message,
          from_name: "Portfolio Contact Form",
        }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("success");
        setForm(initialForm);
      } else {
        setStatus("error");
        setErrorMsg(data.message || "Transmission failed. Please try again.");
      }
    } catch (err) {
      setStatus("error");
      setErrorMsg("Network error. Please try again in a moment.");
    }
  };

  return (
    <div className="relative rounded-2xl bg-black/40 backdrop-blur-md border border-white/10 shadow-2xl overflow-hidden">
      {/* Console header bar */}
      <div className="flex items-center justify-between px-6 py-3 border-b border-white/10 bg-white/5">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
        </div>
        <span className="text-[10px] font-mono tracking-[0.2em] text-gray-500 uppercase">
          transmission_console
        </span>
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-6 md:p-8 space-y-5 backdrop:blur-sm"
      >
        {/* honeypot field for spam bots */}
        <input
          type="checkbox"
          name="botcheck"
          className="hidden"
          style={{ display: "none" }}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-2">
            <label
              htmlFor="name"
              className="text-xs tracking-widest text-gray-500"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-full bg-black/30 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/60 focus:ring-1 focus:ring-white/30 transition-colors duration-300"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="email"
              className="text-xs tracking-widest text-gray-500"
            >
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-3 rounded-full bg-black/30 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/60 focus:ring-1 focus:ring-white/30 transition-colors duration-300"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label
            htmlFor="subject"
            className="text-xs tracking-widest text-gray-500"
          >
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={form.subject}
            onChange={handleChange}
            placeholder="What's this about?"
            className="w-full px-4 py-3 rounded-full bg-black/30 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/60 focus:ring-1 focus:ring-white/30 transition-colors duration-300"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="message"
            className="text-xs tracking-widest text-gray-500"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            value={form.message}
            onChange={handleChange}
            placeholder="Tell me a bit about your project or idea..."
            className="w-full px-4 py-3 rounded-3xl bg-black/30 border border-white/10 text-white placeholder:text-gray-600 focus:outline-none focus:border-white/60 focus:ring-1 focus:ring-white/30 transition-colors duration-300 resize-none"
          />
        </div>

        {status === "error" && (
          <div className="flex items-center gap-2 text-red-400 text-sm bg-red-500/10 border border-red-500/30 rounded-lg px-4 py-3 font-mono">
            <XCircle className="w-4 h-4 shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {status === "success" && (
          <div className="flex items-center gap-2 text-green-400 text-sm bg-green-500/10 border border-green-500/30 rounded-lg px-4 py-3 font-mono">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Message sent! I'll get back to you soon.</span>
          </div>
        )}

        <button
          type="submit"
          disabled={status === "loading"}
          className="group relative w-full md:w-auto px-8 py-3 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-sm text-white font-medium overflow-hidden transition-all duration-300 hover:border-white/30 hover:bg-white/[0.06] hover:shadow-lg hover:shadow-white/10 disabled:opacity-60 disabled:hover:scale-100 flex items-center justify-center gap-2"
        >
          <span className="absolute inset-0 rounded-full bg-gradient-to-r from-white/0 via-white/0 to-white/0 group-hover:from-white/5 group-hover:via-white/10 group-hover:to-white/5 transition-all duration-500" />

          {status === "loading" ? (
            <>
              <Loader2 className="relative w-4 h-4 animate-spin" />
              <span className="relative">Sending...</span>
            </>
          ) : (
            <>
              <span className="relative">Send Message</span>
              <Send className="relative w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
