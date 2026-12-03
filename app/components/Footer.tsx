"use client";

import { MapPin, Phone, Mail } from "lucide-react";

const FOOTER_LINKS = [
  { label: "Story", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Process", href: "#process" },
  { label: "Chef Lelo", href: "#chef" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/[0.08] bg-card/50 pt-16 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.06]">
          {/* Brand */}
          <div className="md:col-span-5">
            <button
              onClick={() => scrollTo("#hero")}
              className="mb-4 inline-block cursor-pointer"
              aria-label="Back to top"
            >
              <img
                src="/lelo-co-logo.png"
                alt="Lelo & Co."
                className="h-16 w-auto object-contain"
              />
            </button>
            <p className="font-body text-sm text-muted-foreground max-w-sm leading-relaxed">
              Bespoke private catering, banqueting, and patisserie led by Chef
              Nompumelelo Angela Manana. Based in Dinwiddie, Germiston (Gauteng),
              serving Gauteng, Mpumalanga, and nationwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="font-body text-[11px] tracking-[0.25em] uppercase text-primary mb-4">
              Explore
            </p>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="font-body text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-4">
            <p className="font-body text-[11px] tracking-[0.25em] uppercase text-primary mb-4">
              Contact
            </p>
            <ul className="space-y-3 font-body text-sm text-muted-foreground">
              <li className="flex items-center gap-3">
                <MapPin size={15} className="text-primary shrink-0" />
                <span>Dinwiddie, Germiston · Gauteng &amp; Nationwide</span>
              </li>
              <li>
                <a
                  href="tel:+27769380079"
                  className="flex items-center gap-3 hover:text-primary transition-colors"
                >
                  <Phone size={15} className="text-primary shrink-0" />
                  <span>+27 76 938 0079</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:nompumelelomanana084@gmail.com"
                  className="flex items-center gap-3 hover:text-primary transition-colors break-all"
                >
                  <Mail size={15} className="text-primary shrink-0" />
                  <span>nompumelelomanana084@gmail.com</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-body">
          <p>© {new Date().getFullYear()} Lelo &amp; Co. All rights reserved.</p>
          <p className="text-muted-foreground/75">
            Private Catering &amp; Bespoke Events · South Africa
          </p>
        </div>
      </div>
    </footer>
  );
}
