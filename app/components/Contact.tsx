"use client";

import { useState, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageCircle,
  Calendar,
  Users,
} from "lucide-react";
import { toast } from "sonner";
import { LazyVideo } from "./LazyMedia";

const EVENT_TYPES = [
  "Private Dining",
  "Wedding",
  "Corporate Event",
  "Grazing & Cocktails",
  "Other",
];

interface FormState {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  eventDate: string;
  guestCount: string;
  message: string;
}

const INITIAL_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  eventType: "Private Dining",
  eventDate: "",
  guestCount: "",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      if (customEvent.detail) {
        setForm((prev) => ({ ...prev, eventType: customEvent.detail }));
        setSubmitted(false);
      }
    };
    window.addEventListener("lelo:select-event-type", handler);
    return () => window.removeEventListener("lelo:select-event-type", handler);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        toast.error(data.error || "Could not send your inquiry. Please try again.");
        setSending(false);
        return;
      }

      toast.success("Inquiry sent! Chef Lelo will be in touch with you shortly.");
      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch {
      toast.error("Network error. Please check your connection or reach us by phone.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 lg:py-36 overflow-hidden">
      {/* Subtle Ambient Video Backdrop */}
      <div className="absolute inset-0 opacity-20">
        <LazyVideo
          src="https://videos.pexels.com/video-files/3195394/3195394-uhd_2560_1440_25fps.mp4"
          className="w-full h-full"
          poster=""
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Column: Info & Direct Channels */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="w-8 h-px bg-primary/60" />
              <p className="font-body text-xs tracking-[0.3em] text-primary uppercase">
                Inquiries &amp; Bookings
              </p>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl font-medium text-foreground leading-[1.08] mb-6">
              Let&apos;s Create
              <br />
              Something{" "}
              <span className="italic font-normal rose-gold-text">Unforgettable</span>
            </h2>

            <p className="font-body text-base text-muted-foreground leading-relaxed mb-10 max-w-md">
              Share the details of your upcoming occasion and Chef Lelo will craft a
              bespoke menu and proposal tailored to your vision.
            </p>

            <div className="space-y-4">
              <div className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-body text-sm font-medium text-foreground">
                    Kinross, Mpumalanga
                  </p>
                  <p className="font-body text-xs text-muted-foreground">
                    Available Nationwide across South Africa
                  </p>
                </div>
              </div>

              <a
                href="tel:+27769380079"
                className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">
                    Call Direct
                  </p>
                  <p className="font-body text-sm font-medium text-foreground">
                    +27 76 938 0079
                  </p>
                </div>
              </a>

              <a
                href="mailto:nompumelelomanana084@gmail.com"
                className="glass rounded-2xl p-5 flex items-center gap-4 hover:border-primary/40 transition-colors group"
              >
                <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Mail size={18} />
                </div>
                <div className="min-w-0">
                  <p className="font-body text-xs text-muted-foreground uppercase tracking-wider">
                    Email
                  </p>
                  <p className="font-body text-sm font-medium text-foreground truncate">
                    nompumelelomanana084@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="https://wa.me/27769380079?text=Hello%20Chef%20Lelo%2C%20I%20would%20love%20to%20inquire%20about%20catering%20for%20an%20upcoming%20event."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 w-full mt-2 font-body text-xs font-medium tracking-[0.18em] uppercase px-6 py-4 rounded-2xl glass border-primary/25 text-primary hover:bg-primary/10 hover:border-primary/50 transition-all duration-300"
              >
                <MessageCircle size={16} />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Bespoke Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="glass-strong rounded-3xl p-7 sm:p-10 shadow-2xl">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-14 text-center flex flex-col items-center"
                >
                  <div className="w-16 h-16 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center text-primary mb-6">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="font-display text-3xl text-foreground mb-3">
                    Inquiry Received
                  </h3>
                  <p className="font-body text-sm sm:text-base text-muted-foreground max-w-md leading-relaxed mb-8">
                    Thank you for reaching out to Lelo &amp; Co. Your message has
                    been delivered to Chef Nompumelelo Manana, and we will respond
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="font-body text-xs font-medium tracking-[0.18em] uppercase px-8 py-3.5 rounded-full glass text-primary hover:bg-white/[0.06] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Event Type Pills */}
                  <div>
                    <label className="font-body text-[11px] tracking-[0.2em] text-muted-foreground uppercase mb-3 block">
                      Type of Occasion
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {EVENT_TYPES.map((type) => {
                        const active = form.eventType === type;
                        return (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setForm({ ...form, eventType: type })}
                            className={`font-body text-xs px-4 py-2 rounded-full transition-all duration-300 cursor-pointer border ${
                              active
                                ? "bg-primary text-primary-foreground border-primary font-medium shadow-[0_0_16px_rgba(220,161,146,0.28)]"
                                : "bg-white/[0.03] text-foreground/75 border-white/10 hover:border-primary/40 hover:text-foreground"
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email */}
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase mb-2 block"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="w-full h-12 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase mb-2 block"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full h-12 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Phone, Date, Guest Count */}
                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase mb-2 block"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+27 ..."
                        className="w-full h-12 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-date"
                        className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase mb-2 flex items-center gap-1.5"
                      >
                        <Calendar size={12} className="text-primary" />
                        <span>Event Date</span>
                      </label>
                      <input
                        id="contact-date"
                        type="date"
                        value={form.eventDate}
                        onChange={(e) =>
                          setForm({ ...form, eventDate: e.target.value })
                        }
                        className="w-full h-12 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-foreground focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-all [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-guests"
                        className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase mb-2 flex items-center gap-1.5"
                      >
                        <Users size={12} className="text-primary" />
                        <span>Guest Count</span>
                      </label>
                      <input
                        id="contact-guests"
                        type="text"
                        value={form.guestCount}
                        onChange={(e) =>
                          setForm({ ...form, guestCount: e.target.value })
                        }
                        placeholder="e.g. 50 guests"
                        className="w-full h-12 px-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-all"
                      />
                    </div>
                  </div>

                  {/* Vision / Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="font-body text-[11px] tracking-[0.18em] text-muted-foreground uppercase mb-2 block"
                    >
                      Tell Us About Your Event *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Venue location, menu style, dietary requirements, and the atmosphere you envision..."
                      className="w-full p-4 rounded-xl bg-white/[0.04] border border-white/10 text-sm text-foreground placeholder:text-muted-foreground/70 focus:outline-none focus:border-primary/70 focus:ring-2 focus:ring-primary/20 transition-all resize-y min-h-[120px]"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full inline-flex items-center justify-center gap-2.5 font-body text-xs font-semibold tracking-[0.2em] uppercase py-4 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-60 shadow-[0_0_28px_rgba(220,161,146,0.25)] hover:shadow-[0_0_38px_rgba(220,161,146,0.42)] transition-all duration-300 cursor-pointer"
                  >
                    {sending ? (
                      <>
                        <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                        <span>Sending Your Inquiry...</span>
                      </>
                    ) : (
                      <>
                        <Send size={15} />
                        <span>Send Event Inquiry</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
