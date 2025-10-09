'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from 'next-themes';
import { useRouter } from 'next/navigation';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'Features', href: '/features' },
    { name: 'Cluster', href: '#cluster' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Docs', href: '#docs' },
    { name: 'Dashboard', href: '#dashboard' },
  ];

  const handleSmoothScroll = (href: string) => {
    if (href.startsWith('/')) {
      // For page navigation
      router.push(href);
    } else {
      // For anchor navigation
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
    setIsOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-background/95 backdrop-blur-md border-b border-border shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            className="flex-shrink-0 flex items-center"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="flex items-center space-x-3">
              {/* Premium Hosting Logo */}
              <div className="relative w-10 h-10 group">
                {/* Main gradient background */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 via-blue-600 to-purple-600 rounded-lg shadow-lg shadow-cyan-500/25"></div>
                
                {/* Inner black core */}
                <div className="absolute inset-0.5 bg-black rounded-md flex items-center justify-center">
                  {/* Abstract server icon */}
                  <div className="relative w-5 h-5">
                    {/* Horizontal server lines */}
                    <div className="absolute inset-x-0 top-0.5 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full"></div>
                    <div className="absolute inset-x-0 top-1.5 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full"></div>
                    <div className="absolute inset-x-0 top-2.5 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full"></div>
                    <div className="absolute inset-x-0 bottom-0.5 h-0.5 bg-gradient-to-r from-pink-400 to-cyan-400 rounded-full"></div>
                    
                    {/* Vertical connection */}
                    <div className="absolute left-1/2 top-0.5 bottom-0.5 w-0.5 bg-gradient-to-b from-cyan-300 to-pink-300 rounded-full transform -translate-x-1/2"></div>
                    
                    {/* Status lights */}
                    <div className="absolute right-0 top-0 w-1 h-1 bg-cyan-300 rounded-full animate-pulse"></div>
                    <div className="absolute right-0 top-2 w-1 h-1 bg-green-300 rounded-full animate-pulse delay-75"></div>
                    <div className="absolute right-0 bottom-0 w-1 h-1 bg-purple-300 rounded-full animate-pulse delay-150"></div>
                  </div>
                </div>
                
                {/* Hover glow effect */}
                <div className="absolute -inset-0.5 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-lg opacity-0 group-hover:opacity-40 blur-md transition-all duration-300 group-hover:scale-105"></div>
                
                {/* Tech frame corners */}
                <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t-2 border-l-2 border-cyan-400 rounded-tl-sm"></div>
                <div className="absolute top-0 right-0 w-1.5 h-1.5 border-t-2 border-r-2 border-blue-400 rounded-tr-sm"></div>
                <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-b-2 border-l-2 border-purple-400 rounded-bl-sm"></div>
                <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-b-2 border-r-2 border-pink-400 rounded-br-sm"></div>
              </div>
              
              <h1 className="text-2xl font-bold font-poppins text-white dark:text-white drop-shadow-lg">
                XynoosHost
              </h1>
            </div>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <motion.button
                key={item.name}
                onClick={() => handleSmoothScroll(item.href)}
                className="text-white dark:text-white hover:text-primary transition-colors duration-200 font-inter font-medium drop-shadow-sm"
                whileHover={{ y: -2 }}
                whileTap={{ y: 0 }}
              >
                {item.name}
              </motion.button>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Theme Toggle */}
            <motion.button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200 border border-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-white" />
              ) : (
                <Moon className="w-5 h-5 text-white" />
              )}
            </motion.button>

            {/* CTA Button */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-white text-black hover:bg-white/90 font-inter px-6 py-2 rounded-full">
                Get Started
              </Button>
            </motion.div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {/* Theme Toggle Mobile */}
            <motion.button
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200 border border-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.1, rotate: 180 }}
              whileTap={{ scale: 0.9 }}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-white" />
              ) : (
                <Moon className="w-5 h-5 text-white" />
              )}
            </motion.button>

            <motion.button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200 text-white border border-white/20 backdrop-blur-sm"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-2 pt-2 pb-3 space-y-1 bg-background/95 backdrop-blur-md rounded-lg mt-2 border border-border shadow-lg">
                {navItems.map((item) => (
                  <motion.button
                    key={item.name}
                    onClick={() => handleSmoothScroll(item.href)}
                    className="block w-full text-left px-3 py-2 rounded-md text-foreground hover:text-primary hover:bg-muted transition-all duration-200 font-inter font-medium"
                    whileHover={{ x: 10 }}
                    whileTap={{ x: 0 }}
                  >
                    {item.name}
                  </motion.button>
                ))}
                <div className="px-3 py-2">
                  <Button className="w-full bg-white text-black hover:bg-white/90 font-inter">
                    Get Started
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
};

export default Navbar;