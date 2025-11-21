import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    "Quick Links": [
      { name: "About Us", href: "#about" },
      { name: "Our Focus", href: "#focus" },
      { name: "Impact", href: "#impact" },
      { name: "Contact", href: "#newsletter" },
    ],
    "Resources": [
      { name: "Research Papers", href: "#" },
      { name: "Blog", href: "#" },
      { name: "Success Stories", href: "#" },
      { name: "Media Kit", href: "#" },
    ],
    "Get Involved": [
      { name: "Join Us", href: "#newsletter" },
      { name: "Volunteer", href: "#" },
      { name: "Partner With Us", href: "#" },
      { name: "Donate", href: "#" },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Linkedin, href: "#", label: "LinkedIn" },
  ];

  return (
    <footer className="bg-foreground text-background py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">PN</span>
              </div>
              <span className="text-xl font-display font-bold">
                Patriotic Nigeria Network
              </span>
            </div>
            <p className="text-background/70 mb-6 leading-relaxed">
              An advocacy group dedicated to highlighting Nigeria's positive developments
              and inspiring national pride through balanced narratives of progress.
            </p>
            <div className="flex items-center space-x-2 text-background/70 mb-2">
              <MapPin className="w-5 h-5" />
              <span>Lagos, Nigeria</span>
            </div>
            <div className="flex items-center space-x-2 text-background/70">
              <Mail className="w-5 h-5" />
              <span>info@patrioticnigeria.org</span>
            </div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-display font-bold text-lg mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-background/70 hover:text-accent transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-8 border-t border-background/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-background/70 text-sm">
              © {currentYear} Patriotic Nigeria Network. All rights reserved.
            </p>
            <div className="flex items-center space-x-6">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-accent hover:text-background transition-all duration-300"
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
