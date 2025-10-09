'use client';

import { useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { useState, useRef } from 'react';
import { ArrowRight, Server, Shield, Zap, Globe, Database, Lock, Cpu, Activity, Cloud, Terminal, Code, GitBranch, Users, BarChart, Settings, RefreshCw, Smartphone, Monitor, Tablet } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

const FeaturesPage = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  
  const y = useSpring(useTransform(scrollY, [0, 1000], [0, 300]), {
    stiffness: 100,
    damping: 30,
  });

  useEffect(() => {
    // Smooth scroll behavior for anchor links
    const handleAnchorClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.hash) {
        e.preventDefault();
        const targetId = anchor.hash.substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
          const offset = 80; // Account for fixed navbar
          const targetPosition = targetElement.offsetTop - offset;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    };

    // Mouse movement handler
    const handleMouseMove = (e: MouseEvent) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        });
      }
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 4 + 1,
    duration: Math.random() * 20 + 10,
  }));

  const sponsors = [
    { 
      name: 'AWS', 
      logo: '/brands/aws.png'
    },
    { 
      name: 'Google Cloud', 
      logo: '/brands/google-cloud.png'
    },
    { 
      name: 'Appwrite', 
      logo: '/brands/appwrite.png'
    },
    { 
      name: 'Cloudflare', 
      logo: '/brands/cloudflare.png'
    },
  ];

  const features = [
    {
      icon: Server,
      title: "High Performance Servers",
      description: "Enterprise-grade SSD storage with latest Intel Xeon processors for blazing fast performance.",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: Shield,
      title: "Advanced Security",
      description: "DDoS protection, SSL certificates, and regular security audits to keep your data safe.",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "Lightning Fast CDN",
      description: "Global content delivery network with 200+ edge locations for optimal speed worldwide.",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Globe,
      title: "Global Infrastructure",
      description: "Data centers across 5 continents with 99.9% uptime guarantee and automatic failover.",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: Database,
      title: "Managed Databases",
      description: "MySQL, PostgreSQL, MongoDB with automated backups and one-click scaling.",
      color: "from-red-500 to-rose-500"
    },
    {
      icon: Lock,
      title: "Enterprise Security",
      description: "End-to-end encryption, firewall management, and compliance with GDPR, SOC2.",
      color: "from-indigo-500 to-blue-500"
    }
  ];

  const technicalFeatures = [
    {
      icon: Cpu,
      title: "Auto-Scaling",
      description: "Automatically scale resources based on traffic demands"
    },
    {
      icon: Activity,
      title: "Real-time Monitoring",
      description: "Comprehensive analytics and performance metrics dashboard"
    },
    {
      icon: Cloud,
      title: "Cloud Storage",
      description: "Unlimited scalable storage with automatic backups"
    },
    {
      icon: Terminal,
      title: "SSH Access",
      description: "Full root access and command-line interface"
    },
    {
      icon: Code,
      title: "Developer Tools",
      description: "Git integration, CI/CD pipelines, and API access"
    },
    {
      icon: GitBranch,
      title: "Version Control",
      description: "Integrated Git workflows and deployment automation"
    }
  ];

  const hostingPlans = [
    {
      name: "Shared Hosting",
      description: "Perfect for small websites and blogs",
      features: ["10GB SSD Storage", "100GB Bandwidth", "Free SSL", "Email Accounts"],
      recommended: false
    },
    {
      name: "VPS Hosting",
      description: "Dedicated resources for growing businesses",
      features: ["50GB SSD Storage", "1TB Bandwidth", "4GB RAM", "Full Root Access"],
      recommended: true
    },
    {
      name: "Dedicated Server",
      description: "Maximum performance for large applications",
      features: ["1TB SSD Storage", "Unlimited Bandwidth", "32GB RAM", "24/7 Support"],
      recommended: false
    }
  ];

  const devices = [
    { icon: Monitor, name: "Desktop" },
    { icon: Tablet, name: "Tablet" },
    { icon: Smartphone, name: "Mobile" }
  ];

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        {/* Hero Section - Features Style */}
        <section
          ref={heroRef}
          className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
        >
          {/* Animated Grid Background */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0" style={{ transform: `translate(${mousePosition.x * 0.02}px, ${mousePosition.y * 0.02}px)` }}>
              <svg className="w-full h-full">
                <defs>
                  <pattern id="features-grid" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#features-grid)" />
              </svg>
            </div>
          </div>

          {/* Floating Particles */}
          {particles.map((particle) => (
            <motion.div
              key={particle.id}
              className="absolute rounded-full bg-white"
              style={{
                width: particle.size,
                height: particle.size,
                left: `${particle.x}%`,
                top: `${particle.y}%`,
              }}
              animate={{
                y: [0, -100, 0],
                opacity: [0, 1, 0],
                scale: [1, 1.5, 1],
              }}
              transition={{
                duration: particle.duration,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          ))}

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />

          {/* Hero Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              {/* Main Headline */}
              <motion.h1
                className="text-5xl md:text-7xl font-bold font-poppins text-white mb-6 leading-tight"
                style={{ y }}
              >
                Powerful Features for
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300">
                  — Modern Hosting
                </span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="text-xl md:text-2xl font-inter text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed"
              >
                Everything you need to deploy, scale, and manage your web applications with confidence — 
                powered by enterprise-grade infrastructure and cutting-edge technology.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-white/90 font-inter px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-white/25 transition-all duration-300"
                  >
                    Start for Free
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-2 border-white text-white hover:bg-white hover:text-black font-inter px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 bg-white/10 backdrop-blur-sm"
                  >
                    View Features
                  </Button>
                </motion.div>
              </motion.div>

              {/* Sponsors */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col items-center"
              >
                <p className="text-gray-400 text-sm font-inter mb-6">Powered by industry leaders</p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
                  {sponsors.map((sponsor, index) => (
                    <motion.div
                      key={sponsor.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-200"
                    >
                      <img 
                        src={sponsor.logo} 
                        alt={sponsor.name} 
                        className="w-8 h-8 object-contain"
                      />
                      <span className="font-semibold">{sponsor.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-white/50 rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </section>

        {/* Main Features Grid */}
        <section className="py-20 px-4 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 text-white">Core Features</h2>
              <p className="text-xl text-gray-400">Enterprise-grade infrastructure for your applications</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-gray-900/50 border-gray-800 hover:border-gray-700 transition-all duration-300 h-full">
                    <CardHeader>
                      <div className={`w-16 h-16 rounded-lg bg-gradient-to-r ${feature.color} p-4 mb-4`}>
                        <feature.icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl font-semibold text-white">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-400 text-base">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Technical Excellence */}
        <section className="py-20 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 text-white">Technical Excellence</h2>
              <p className="text-xl text-gray-400">Advanced tools and capabilities for developers</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technicalFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start space-x-4 p-6 bg-gray-800/50 rounded-lg border border-gray-700"
                >
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-500 p-3 flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Hosting Plans */}
        <section className="py-20 px-4 bg-black">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 text-white">Hosting Solutions</h2>
              <p className="text-xl text-gray-400">Choose the perfect plan for your needs</p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {hostingPlans.map((plan, index) => (
                <motion.div
                  key={plan.name}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`relative ${plan.recommended ? 'scale-105' : ''}`}
                >
                  {plan.recommended && (
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                      <span className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        Recommended
                      </span>
                    </div>
                  )}
                  <Card className={`bg-gray-900/50 border-2 ${plan.recommended ? 'border-cyan-500' : 'border-gray-800'} hover:border-gray-700 transition-all duration-300 h-full`}>
                    <CardHeader className="text-center">
                      <CardTitle className="text-2xl font-bold text-white">{plan.name}</CardTitle>
                      <CardDescription className="text-gray-400">{plan.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <ul className="space-y-3">
                        {plan.features.map((feature, idx) => (
                          <li key={idx} className="flex items-center text-gray-300">
                            <div className="w-2 h-2 bg-cyan-500 rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <Button className={`w-full ${plan.recommended ? 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700' : 'bg-gray-800 hover:bg-gray-700'} text-white py-3 rounded-lg font-semibold transition-all duration-300`}>
                        Choose Plan
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Responsive Design */}
        <section className="py-20 px-4 bg-gray-900/50">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-4 text-white">Fully Responsive</h2>
              <p className="text-xl text-gray-400">Your applications work perfectly on all devices</p>
            </motion.div>

            <div className="flex justify-center items-center space-x-8 mb-12">
              {devices.map((device, index) => (
                <motion.div
                  key={device.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: index * 0.2 }}
                  viewport={{ once: true }}
                  className="text-center"
                >
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 p-4 mb-4 mx-auto">
                    <device.icon className="w-12 h-12 text-white" />
                  </div>
                  <p className="text-gray-300 font-medium">{device.name}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-gray-800/50 rounded-lg p-8 border border-gray-700">
                <h3 className="text-2xl font-bold text-white mb-4">Mobile-First Design</h3>
                <p className="text-gray-400 mb-6">
                  Our platform is optimized for mobile devices, ensuring your customers have the best experience regardless of how they access your applications.
                </p>
                <div className="flex justify-center space-x-8">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400 mb-2">100%</div>
                    <div className="text-gray-400">Mobile Responsive</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400 mb-2">A+</div>
                    <div className="text-gray-400">Performance Grade</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-pink-400 mb-2">24/7</div>
                    <div className="text-gray-400">Monitoring</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-black">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold font-poppins mb-6 text-white">
                Ready to Get Started?
              </h2>
              <p className="text-xl text-gray-300 mb-8">
                Join thousands of developers who trust XynoosHost for their hosting needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" className="bg-white text-black hover:bg-white/90 px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-white/25 transition-all duration-300">
                    Start Free Trial
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 bg-white/10 backdrop-blur-sm">
                    View Documentation
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default FeaturesPage;