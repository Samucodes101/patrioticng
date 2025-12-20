import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "QUICK LINKS": [
      { name: "Home", path: "/" },
      { name: "About", path: "/about" },
      { name: "Blog", path: "/blog" },
      { name: "Contact", path: "/contact" },
    ],
    "RESOURCES": [
      { name: "Research", path: "#" },
      { name: "Publications", path: "#" },
      { name: "Media Kit", path: "#" },
      { name: "Partners", path: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
    { icon: Twitter, href: "https://twitter.com", label: "Twitter" },
    { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
    { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-foreground text-background py-16 border-t-4 border-accent">
      <div className="max-w-full mx-9 justify-center px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
            <Link to="/" className="flex items-center gap-3 group">
              <img
                src="/pnnFootLogo.png" alt="Nigerian Hope Hub Logo"
                loading="lazy"
                className="object-contain transition-all"
                style={{ width: "clamp(56px, 28vw, 160px)", height: "auto" }}
              />
            </Link>
            </div>
            <p className="text-background/70 mb-8 leading-relaxed font-light">
              Advocating for balanced narratives about Nigeria's progress and development. <br />
              Join us in celebrating achievements while working towards continuous improvement.
            </p>
            <div className="space-y-3 text-background/70 text-sm">
              {/* <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span>Abuja, Nigeria</span>
              </div> */}
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <a href="mailto:info@patrioticnigeria.org" className="hover:text-accent transition-colors">
                  info@patrioticng.org
                </a>
              </div>
              {/* <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <a href="tel:+2341234567890" className="hover:text-accent transition-colors">
                  +234 123 456 7890
                </a>
              </div> */}
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display text-lg mb-6 tracking-wider">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-background/70 hover:text-accent transition-colors duration-300 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-background/60 text-sm">
              © {currentYear} Patriotic Nigeria Network. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-10 h-10 border-2 border-background/20 flex items-center justify-center hover:border-accent hover:bg-accent hover:text-background transition-all duration-300"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
