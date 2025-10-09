'use client';

import { motion } from 'framer-motion';
import {
  Zap,
  Globe,
  Shield,
  Database,
  GitBranch,
  Settings,
  Cpu,
  Package,
  Network,
  Lock,
  ArrowRight,
  BarChart,
  Eye,
  Server,
  Cloud,
  FileCode,
  Layers,
} from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const FeatureCard = ({ icon: Icon, title, description, index }: { icon: React.ElementType, title: string, description: string, index: number }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
  // numeric cubic bezier for easeOut
  ease: [0.22, 1, 0.36, 1] as any,
        delay: index * 0.1,
      },
    },
  };

  return (
    <motion.div variants={cardVariants} whileHover={{ y: -5, transition: { duration: 0.2 } }}>
      <Card className="h-full bg-card/60 backdrop-blur-xl border border-xynoos-glow/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-xynoos-glow/30 hover:shadow-2xl hover:shadow-xynoos-glow/10">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="bg-gradient-to-r from-xynoos-primary/20 to-xynoos-secondary/20 p-3 rounded-lg">
              <Icon className="w-6 h-6 text-xynoos-glow" />
            </div>
            <div>
              <h3 className="text-lg font-semibold font-poppins text-foreground mb-2">{title}</h3>
              <p className="text-muted-foreground font-inter leading-relaxed">{description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

const FeaturesPage = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
        transition: {
        duration: 0.8,
  // numeric cubic bezier for easeOut
  ease: [0.22, 1, 0.36, 1] as any,
      },
    },
  };

  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="pt-16">
        {/* 1. Hero Section */}
        <motion.section
          className="relative py-32 md:py-48 text-center overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-xynoos-primary/10 to-background z-0">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
          </div>
          <div className="relative max-w-4xl mx-auto px-4 z-10">
            <motion.h1
              className="text-4xl md:text-6xl font-bold font-poppins text-foreground mb-4"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as any }}
            >
              Power, Control, and Velocity.
              <br />
              Engineered for Developers.
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl font-inter text-muted-foreground max-w-3xl mx-auto"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as any, delay: 0.2 }}
            >
              Explore the XynoosHost ecosystem—from our globally distributed AWS infrastructure and automated scaling clusters to the integrated Appwrite backend.
            </motion.p>
          </div>
        </motion.section>

        {/* 2. Kategori Fitur */}
        <div className="space-y-24 md:space-y-32 py-24">

          {/* 2A. Infrastruktur & Performa Global */}
          <motion.section
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">Built on a Foundation of Speed and Reliability.</h2>
                <p className="text-lg text-muted-foreground font-inter mb-8">Leverage the power of AWS Lightsail and Cloudflare's global network. We ensure your application is fast, resilient, and always online.</p>
                <motion.div className="space-y-4" variants={containerVariants}>
                  <FeatureCard icon={Zap} title="High-Performance AWS Servers" description="SSD-based instances for maximum speed." index={0} />
                  <FeatureCard icon={Globe} title="Global Edge Caching" description="Content delivered faster via Cloudflare CDN." index={1} />
                  <FeatureCard icon={BarChart} title="99.9% Uptime SLA" description="Guaranteed availability for your critical services." index={2} />
                  <FeatureCard icon={Server} title="Automated Backups" description="Daily snapshots of your volumes and databases." index={3} />
                </motion.div>
              </div>
              <motion.div
                className="relative h-96"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {/* Visual: Peta dunia dengan titik-titik node */}
                <Globe className="w-full h-full text-xynoos-primary/10" />
              </motion.div>
            </div>
          </motion.section>

          {/* 2B. Cluster Management & Skalabilitas */}
          <motion.section
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                className="relative h-96 order-last md:order-first"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {/* Visual: Mockup UI Cluster Dashboard */}
                <Layers className="w-full h-full text-xynoos-secondary/10" />
              </motion.div>
              <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">Your Entire Infrastructure, One Dashboard.</h2>
                <p className="text-lg text-muted-foreground font-inter mb-8">Go beyond simple hosting. Deploy, manage, and scale complex multi-node clusters with an intuitive interface. No complex YAML files, just pure control.</p>
                <motion.div className="space-y-4" variants={containerVariants}>
                  <FeatureCard icon={Cpu} title="Node Autoscaling" description="Automatically adjust cluster size based on traffic." index={0} />
                  <FeatureCard icon={Package} title="One-Click Container Deployment" description="Deploy apps from Docker Hub or GitHub Container Registry." index={1} />
                  <FeatureCard icon={BarChart} title="Real-time Metrics" description="Monitor CPU, Memory, and Network I/O live." index={2} />
                  <FeatureCard icon={Network} title="Private Networking" description="Secure communication between your nodes." index={3} />
                </motion.div>
              </div>
            </div>
          </motion.section>

          {/* 2C. Developer Experience (DevEx) */}
          <motion.section
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">A Workflow Designed to Keep You in Flow.</h2>
                <p className="text-lg text-muted-foreground font-inter mb-8">We handle the infrastructure complexity so you can focus on what matters: building great applications. Integrate with your favorite tools and deploy seamlessly.</p>
                <motion.div className="space-y-4" variants={containerVariants}>
                  <FeatureCard icon={GitBranch} title="Git-based Workflow" description="Deploy automatically on git push to any branch." index={0} />
                  <FeatureCard icon={Cloud} title="Unified CLI Tool" description="Manage your entire stack from the command line." index={1} />
                  <FeatureCard icon={FileCode} title="Project Templates" description="Start quickly with pre-configured templates (Next.js, Node.js, Python)." index={2} />
                  <FeatureCard icon={Eye} title="Preview Deployments" description="Test changes on a unique URL before merging to production." index={3} />
                </motion.div>
              </div>
              <motion.div
                className="relative h-96"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {/* Visual: Animasi alur */}
                <Settings className="w-full h-full text-xynoos-glow/10" />
              </motion.div>
            </div>
          </motion.section>

          {/* 2D. Keamanan Terpadu */}
          <motion.section
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
            variants={sectionVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                className="relative h-96 order-last md:order-first"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
              >
                {/* Visual: Ikon perisai */}
                <Shield className="w-full h-full text-xynoos-primary/10" />
              </motion.div>
              <div className="text-left">
                <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">Secure by Default, Configurable by You.</h2>
                <p className="text-lg text-muted-foreground font-inter mb-8">From the network edge to your application runtime, we provide robust security features to protect your infrastructure from threats.</p>
                <motion.div className="space-y-4" variants={containerVariants}>
                  <FeatureCard icon={Lock} title="Free, Automated SSL" description="Wildcard SSL certificates by Cloudflare for all domains." index={0} />
                  <FeatureCard icon={Shield} title="DDoS Protection & WAF" description="Enterprise-grade protection against attacks." index={1} />
                  <FeatureCard icon={Database} title="Environment Variable Management" description="Securely store secrets and API keys." index={2} />
                  <FeatureCard icon={Layers} title="Isolated Environments" description="Projects and clusters are fully isolated." index={3} />
                </motion.div>
              </div>
            </div>
          </motion.section>

        </div>

        {/* 3. CTA (Call to Action) Section */}
        <motion.section
          className="bg-gradient-to-r from-xynoos-primary to-xynoos-secondary py-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="max-w-4xl mx-auto text-center px-4">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-white mb-4">Private Access Only</h2>
              <p className="text-lg text-white/80 font-inter mb-8">This platform is for private hosting. Please sign in to continue.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" onClick={() => window.location.assign('/auth')} className="bg-white text-black dark:text-black hover:bg-white/90 font-semibold px-8 py-3 rounded-full">
                    Sign In
                  </Button>
                </motion.div>
              </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </div>
  );
};

export default FeaturesPage;