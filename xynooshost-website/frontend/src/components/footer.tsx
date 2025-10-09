'use client';

import { motion } from 'framer-motion';
import { 
  Github, 
  Twitter, 
  Linkedin, 
  Mail,
  Cloud,
  Server,
  Shield,
  ArrowUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    about: [
      { name: 'About XynoosHost', href: '#about' },
      { name: 'Careers', href: '#careers' },
      { name: 'Blog', href: '#blog' },
      { name: 'Press Kit', href: '#press' },
    ],
    quickLinks: [
      { name: 'Documentation', href: '#docs' },
      { name: 'API Reference', href: '#api' },
      { name: 'Dashboard', href: '#dashboard' },
      { name: 'Status Page', href: '#status' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#terms' },
      { name: 'Cookie Policy', href: '#cookies' },
      { name: 'GDPR Compliance', href: '#gdpr' },
    ],
  };

  const socialLinks = [
    { name: 'GitHub', icon: Github, href: '#github' },
    { name: 'Twitter', icon: Twitter, href: '#twitter' },
    { name: 'LinkedIn', icon: Linkedin, href: '#linkedin' },
    { name: 'Email', icon: Mail, href: 'mailto:contact@xynooshost.com' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 20,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <footer className="bg-xynoos-dark border-t border-xynoos-glow/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {/* Brand Column */}
            <motion.div
              variants={itemVariants}
              className="lg:col-span-1"
            >
              <div className="mb-6">
                <h3 className="text-2xl font-bold font-poppins bg-gradient-to-r from-xynoos-glow to-xynoos-secondary bg-clip-text text-transparent mb-4">
                  XynoosHost
                </h3>
                <p className="text-muted-foreground font-inter leading-relaxed mb-6">
                  Modern web hosting platform with powerful cluster management tools. 
                  Deploy, scale, and manage with confidence.
                </p>
                
                {/* Powered By */}
                <div className="space-y-2">
                  <p className="text-sm text-muted-foreground font-inter">Powered by industry leaders:</p>
                  <div className="flex flex-wrap gap-3">
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Cloud className="w-3 h-3" />
                      <span>AWS</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Server className="w-3 h-3" />
                      <span>Appwrite</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Shield className="w-3 h-3" />
                      <span>Cloudflare</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* About Links */}
            <motion.div
              variants={itemVariants}
            >
              <h4 className="text-lg font-semibold font-poppins text-foreground mb-4">
                About
              </h4>
              <ul className="space-y-3">
                {footerLinks.about.map((link) => (
                  <motion.li
                    key={link.name}
                    whileHover={{ x: 5 }}
                    whileTap={{ x: 0 }}
                  >
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-xynoos-glow transition-colors duration-200 font-inter"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Quick Links */}
            <motion.div
              variants={itemVariants}
            >
              <h4 className="text-lg font-semibold font-poppins text-foreground mb-4">
                Quick Links
              </h4>
              <ul className="space-y-3">
                {footerLinks.quickLinks.map((link) => (
                  <motion.li
                    key={link.name}
                    whileHover={{ x: 5 }}
                    whileTap={{ x: 0 }}
                  >
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-xynoos-glow transition-colors duration-200 font-inter"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Legal & Social */}
            <motion.div
              variants={itemVariants}
            >
              <h4 className="text-lg font-semibold font-poppins text-foreground mb-4">
                Legal
              </h4>
              <ul className="space-y-3 mb-6">
                {footerLinks.legal.map((link) => (
                  <motion.li
                    key={link.name}
                    whileHover={{ x: 5 }}
                    whileTap={{ x: 0 }}
                  >
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-xynoos-glow transition-colors duration-200 font-inter"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Social Links */}
              <div>
                <h4 className="text-lg font-semibold font-poppins text-foreground mb-4">
                  Connect
                </h4>
                <div className="flex gap-3">
                  {socialLinks.map((social) => (
                    <motion.a
                      key={social.name}
                      href={social.href}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-card/60 border border-xynoos-glow/20 rounded-lg flex items-center justify-center text-muted-foreground hover:text-xynoos-glow hover:border-xynoos-glow/40 transition-all duration-200"
                    >
                      <social.icon className="w-5 h-5" />
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-xynoos-glow/10 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              viewport={{ once: true }}
              className="text-muted-foreground font-inter text-sm"
            >
              © 2025 XynoosHost. All rights reserved.
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <span className="text-muted-foreground font-inter text-sm">
                Made with ❤️ for developers
              </span>
              
              {/* Back to Top Button */}
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  onClick={scrollToTop}
                  size="sm"
                  className="bg-xynoos-glow/10 hover:bg-xynoos-glow/20 border border-xynoos-glow/30 text-xynoos-glow hover:text-foreground transition-all duration-300"
                >
                  <ArrowUp className="w-4 h-4" />
                </Button>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;