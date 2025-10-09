'use client';

import { motion } from 'framer-motion';
import { 
  Database, 
  Shield, 
  Zap, 
  Layers,
  ArrowRight
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const FeaturesSection = () => {
  const features = [
    {
      icon: Database,
      title: 'Appwrite Integrated Backend',
      description: 'Powerful backend-as-a-service with real-time databases, authentication, and cloud functions ready to use.',
      gradient: 'from-xynoos-primary to-xynoos-secondary',
    },
    {
      icon: Shield,
      title: 'Full SSL & Domain Control',
      description: 'Complete domain management with automatic SSL certificates, DNS configuration, and security monitoring.',
      gradient: 'from-xynoos-secondary to-xynoos-glow',
    },
    {
      icon: Zap,
      title: 'Cluster Scaling Automation',
      description: 'Intelligent auto-scaling based on traffic patterns, resource usage, and custom scaling rules.',
      gradient: 'from-xynoos-glow to-xynoos-accent',
    },
    {
      icon: Layers,
      title: 'Multi-Project Deployment',
      description: 'Deploy and manage multiple projects, websites, and applications from a single unified dashboard.',
      gradient: 'from-xynoos-accent to-xynoos-primary',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      id="features"
      className="py-24 bg-gradient-to-b from-background to-muted/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold font-poppins text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Powerful Features for{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary">
              Modern Development
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl font-inter text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Everything you need to build, deploy, and scale your applications with confidence.
          </motion.p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={cardVariants}
              whileHover={{ 
                scale: 1.05,
                y: -10,
              }}
              whileTap={{ scale: 0.98 }}
              className="group"
            >
              <Card className="h-full bg-card/60 backdrop-blur-xl border border-xynoos-glow/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-xynoos-glow/30 hover:shadow-2xl hover:shadow-xynoos-glow/20">
                <CardContent className="p-6 h-full flex flex-col">
                  {/* Icon Container */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.6 + index * 0.1,
                      type: "spring",
                      stiffness: 200,
                    }}
                    viewport={{ once: true }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className="w-full h-full text-foreground" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-xl font-bold font-poppins text-foreground mb-3 group-hover:text-xynoos-glow transition-colors duration-300">
                      {feature.title}
                    </h3>
                    
                    <p className="text-muted-foreground font-inter leading-relaxed mb-6 flex-1">
                      {feature.description}
                    </p>

                    {/* Learn More Link */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                      viewport={{ once: true }}
                      className="flex items-center gap-2 text-xynoos-glow font-inter font-medium group-hover:gap-3 transition-all duration-300"
                    >
                      <span>Learn more</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <div className="bg-gradient-to-r from-xynoos-primary/20 to-xynoos-secondary/20 backdrop-blur-xl border border-xynoos-glow/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold font-poppins text-foreground mb-4">
                Ready to get started?
              </h3>
              <p className="text-muted-foreground font-inter mb-6">
                Join thousands of developers already using XynoosHost
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-xynoos-glow to-xynoos-secondary hover:from-xynoos-glow/90 hover:to-xynoos-secondary/90 text-xynoos-dark font-semibold font-inter px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xynoos-glow/25"
              >
                Start Free Trial
                <ArrowRight className="inline-block ml-2 w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;