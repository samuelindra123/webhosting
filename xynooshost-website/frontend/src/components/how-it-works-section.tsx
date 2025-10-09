'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { 
  Globe, 
  Rocket, 
  Settings,
  CheckCircle
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const HowItWorksSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const steps = [
    {
      number: 1,
      icon: Globe,
      title: 'Connect your domain',
      description: 'Point your domain to our nameservers or use a free subdomain. We handle the DNS configuration automatically.',
    },
    {
      number: 2,
      icon: Rocket,
      title: 'Deploy your app',
      description: 'Push your code via Git, upload files, or use our CLI. Your application goes live instantly.',
    },
    {
      number: 3,
      icon: Settings,
      title: 'Manage clusters in real-time',
      description: 'Monitor performance, scale resources, and manage your infrastructure from our intuitive dashboard.',
    },
  ];

  const lineVariants = {
    hidden: { pathLength: 0 },
    visible: {
      pathLength: 1,
      transition: {
        duration: 2,
        ease: "easeInOut",
      },
    },
  };

  const stepVariants = {
    hidden: { 
      opacity: 0, 
      scale: 0.8,
      y: 50,
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section
      ref={ref}
      className="py-24 bg-gradient-to-b from-muted/50 to-background"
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
            How It{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary">
              Works
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl font-inter text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Get your applications running in minutes with our simple three-step process.
          </motion.p>
        </motion.div>

        {/* Steps Container */}
        <div className="relative">
          {/* Flow Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 -translate-y-1/2">
            <svg className="w-full h-full">
              <motion.line
                x1="0%"
                y1="50%"
                x2="100%"
                y2="50%"
                stroke="url(#gradient)"
                strokeWidth="2"
                variants={lineVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22D3EE" />
                  <stop offset="50%" stopColor="#0EA5E9" />
                  <stop offset="100%" stopColor="#5B21B6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 relative">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                variants={stepVariants}
                initial="hidden"
                whileInView="visible"
                transition={{ 
                  duration: 0.6,
                  delay: 0.6 + index * 0.2,
                }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step Number Badge */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ 
                    duration: 0.5,
                    delay: 0.8 + index * 0.2,
                    type: "spring",
                    stiffness: 200,
                  }}
                  viewport={{ once: true }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2 z-10"
                >
                  <div className="w-12 h-12 bg-gradient-to-r from-xynoos-glow to-xynoos-secondary rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-xynoos-dark font-bold font-poppins text-lg">
                      {step.number}
                    </span>
                  </div>
                </motion.div>

                {/* Step Card */}
                <motion.div
                  whileHover={{ 
                    scale: 1.05,
                    y: -10,
                  }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-8"
                >
                  <Card className="h-full bg-card/60 backdrop-blur-xl border border-xynoos-glow/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-xynoos-glow/30 hover:shadow-2xl hover:shadow-xynoos-glow/20">
                    <CardContent className="p-8 text-center">
                      {/* Icon */}
                      <motion.div
                        initial={{ rotate: 0 }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                        className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-xynoos-primary/20 to-xynoos-secondary/20 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
                      >
                        <step.icon className="w-10 h-10 text-xynoos-glow" />
                      </motion.div>

                      {/* Content */}
                      <h3 className="text-xl font-bold font-poppins text-foreground mb-4">
                        {step.title}
                      </h3>
                      
                      <p className="text-muted-foreground font-inter leading-relaxed">
                        {step.description}
                      </p>

                      {/* Completion Check */}
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 1 + index * 0.2 }}
                        viewport={{ once: true }}
                        className="mt-6 flex justify-center"
                      >
                        <CheckCircle className="w-6 h-6 text-green-400" />
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>

                {/* Mobile Flow Line */}
                <div className="lg:hidden absolute top-full left-1/2 transform -translate-x-1/2 w-0.5 h-8 bg-gradient-to-b from-xynoos-glow to-xynoos-secondary" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="inline-block"
          >
            <div className="bg-gradient-to-r from-xynoos-primary/10 to-xynoos-secondary/10 backdrop-blur-xl border border-xynoos-glow/20 rounded-2xl p-6">
              <h3 className="text-2xl font-bold font-poppins text-foreground mb-4">
                Ready to start deploying?
              </h3>
              <p className="text-muted-foreground font-inter mb-6">
                Join thousands of developers who trust XynoosHost
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-xynoos-glow to-xynoos-secondary hover:from-xynoos-glow/90 hover:to-xynoos-secondary/90 text-xynoos-dark font-semibold font-inter px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xynoos-glow/25"
              >
                Get Started Now
                <Rocket className="inline-block ml-2 w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default HowItWorksSection;