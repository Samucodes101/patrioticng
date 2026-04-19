import { Link } from "react-router-dom";
import { Mail, Instagram, Linkedin, Facebook, ArrowUpRight } from "lucide-react";
import XIcon from "./icons/XIcon";
import { motion } from "framer-motion";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Mail, href: "mailto:info@patrioticng.org", label: "Email", handle: "info@patrioticng.org" },
    { icon: Facebook, href: "https://www.facebook.com/share/17k9YxidGC/?mibextid=wwXIfr", label: "Facebook", handle: "Patriotic Nigeria Network" },
    { icon: XIcon, href: "https://x.com/pnnconnect", label: "X", handle: "@pnnconnect" },
    { icon: Instagram, href: "https://www.instagram.com/ngpatriot", label: "Instagram", handle: "@ngpatriot" },
    { icon: Linkedin, href: "https://linkedin.com/company/patriotic-nigeria-network", label: "LinkedIn", handle: "Patriotic Nigeria Network" },
  ];

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <footer className="relative bg-gradient-to-b from-background to-card border-t border-border overflow-hidden">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

      <div className="relative w-full px-6 lg:px-16 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-6 group">
              <img
                src="/pnnFootLogo.png"
                alt="PNN Logo"
                loading="lazy"
                className="object-contain transition-all"
                style={{ width: "clamp(56px, 24vw, 140px)", height: "auto" }}
              />
            <h1 className="text-3xl font-display text-white ">Patriotic Nigeria Network</h1>
            </Link>
            <p className="text-muted-foreground text-base leading-relaxed max-w-lg ">
              Beyond headlines lies a more complete story, one of resilience,
              innovation, and opportunity. We document, validate, and amplify
              the real stories shaping Nigeria's future.
            </p>

            {/* Social icon row */}
            {/* <div className="flex flex-wrap gap-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative w-11 h-11 rounded-xl bg-secondary/50 backdrop-blur-sm flex items-center justify-center text-muted-foreground hover:text-primary transition-all duration-300 hover:bg-secondary border border-border/50 hover:border-primary/30"
                  aria-label={social.label}
                  whileHover={{ scale: 1.05, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <social.icon size={17} className="relative z-10" />
                </motion.a>
              ))}
            </div> */}
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 lg:col-start-7">
            <h4 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {quickLinks.map((link, index) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    to={link.path}
                    className="group flex items-center gap-2 text-muted-foreground hover:text-foreground transition-all duration-300 text-sm"
                  >
                    <span className="w-0 h-px bg-primary group-hover:w-4 transition-all duration-300" />
                    <span className="group-hover:translate-x-1 transition-transform duration-300">
                      {link.name}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Follow Us */}
          <div className="lg:col-span-3 lg:col-start-10">
            <h4 className="text-foreground font-semibold text-sm uppercase tracking-wider mb-6">Follow Us</h4>
            <ul className="space-y-4">
              {socialLinks.map((social, index) => (
                <motion.li
                  key={social.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between text-muted-foreground hover:text-foreground transition-all duration-300 text-sm"
                  >
                    <span className="flex items-center gap-2">
                      <social.icon size={14} className="flex-shrink-0" />
                      <span className="flex flex-col leading-tight group-hover:translate-x-1 transition-transform duration-300">
                        <span>{social.label}</span>
                        <span className="text-xs text-muted-foreground/50">{social.handle}</span>
                      </span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 -translate-y-1 translate-x-1 group-hover:translate-y-0 group-hover:translate-x-0 transition-all duration-300"
                    />
                  </a>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-muted-foreground text-sm">
              © {currentYear} Patriotic Nigerian Network. All rights reserved.
            </p>
            <div className="flex items-center gap-8 text-sm">
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-300 relative group">
                Privacy Policy
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-300 relative group">
                Terms
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-foreground group-hover:w-full transition-all duration-300" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;