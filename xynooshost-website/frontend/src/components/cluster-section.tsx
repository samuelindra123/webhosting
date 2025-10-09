'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { 
  Server, 
  Activity, 
  HardDrive, 
  Cpu, 
  Zap, 
  Shield, 
  Database,
  Globe,
  BarChart3,
  PieChart,
  CheckCircle,
  XCircle,
  AlertCircle,
  Layers,
  GitBranch,
  RefreshCw,
  Users,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const ClusterSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const clusterBenefits = [
    {
      icon: Layers,
      title: 'High Availability',
      description: 'Eliminate single points of failure with automatic failover and redundancy across multiple nodes.',
      gradient: 'from-xynoos-primary to-xynoos-secondary',
    },
    {
      icon: TrendingUp,
      title: 'Auto-Scaling',
      description: 'Automatically scale your resources up or down based on traffic demands and resource usage.',
      gradient: 'from-xynoos-secondary to-xynoos-glow',
    },
    {
      icon: RefreshCw,
      title: 'Load Balancing',
      description: 'Distribute traffic evenly across your cluster for optimal performance and reliability.',
      gradient: 'from-xynoos-glow to-xynoos-accent',
    },
    {
      icon: Shield,
      title: 'Fault Tolerance',
      description: 'Self-healing capabilities that automatically restart failed containers and maintain service uptime.',
      gradient: 'from-xynoos-accent to-xynoos-primary',
    },
  ];

  const kubernetesFeatures = [
    {
      icon: GitBranch,
      title: 'Container Orchestration',
      description: 'Kubernetes automatically manages the deployment, scaling, and operation of application containers.',
    },
    {
      icon: Database,
      title: 'Service Discovery',
      description: 'Automatic discovery and load balancing between services within your cluster.',
    },
    {
      icon: HardDrive,
      title: 'Storage Management',
      description: 'Persistent storage that survives container restarts and pod rescheduling.',
    },
    {
      icon: Users,
      title: 'Multi-Tenancy',
      description: 'Isolate different applications and teams within the same cluster for resource efficiency.',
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
      id="cluster"
      ref={ref}
      className="relative py-24 bg-muted"
    >
      {/* Background Glow Effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-radial from-xynoos-glow/20 via-xynoos-secondary/10 to-transparent rounded-full blur-3xl" />
        <motion.div
          style={{ y, opacity }}
          className="absolute inset-0 bg-gradient-to-b from-transparent via-xynoos-primary/5 to-transparent"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.h2
            className="text-4xl md:text-6xl font-bold font-poppins text-foreground mb-6"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            Why Choose{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary">
              Cluster Architecture?
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl font-inter text-muted-foreground max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Traditional single-server hosting can't handle modern application demands. 
            Cluster architecture with Kubernetes provides the scalability, reliability, and efficiency 
            that today's businesses need to thrive in the digital landscape.
          </motion.p>
        </motion.div>

        {/* Cluster Benefits Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
        >
          {clusterBenefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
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
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${benefit.gradient} p-4 mb-6 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <benefit.icon className="w-full h-full text-foreground" />
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col">
                    <h3 className="text-xl font-bold font-poppins text-foreground mb-3 group-hover:text-xynoos-glow transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    
                    <p className="text-muted-foreground font-inter leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Kubernetes Explanation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <Card className="bg-gradient-to-r from-xynoos-primary/10 to-xynoos-secondary/10 backdrop-blur-xl border border-xynoos-glow/20 rounded-2xl overflow-hidden">
            <CardContent className="p-8 md:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <motion.h3
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1 }}
                    viewport={{ once: true }}
                    className="text-3xl font-bold font-poppins text-foreground mb-6"
                  >
                    Powered by Kubernetes
                  </motion.h3>
                  
                  <motion.p
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.2 }}
                    viewport={{ once: true }}
                    className="text-muted-foreground font-inter leading-relaxed mb-6"
                  >
                    Kubernetes is the industry-standard container orchestration platform that automates 
                    the deployment, scaling, and management of containerized applications. It provides 
                    the foundation for modern cloud-native infrastructure.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 1.4 }}
                    viewport={{ once: true }}
                    className="space-y-4"
                  >
                    {kubernetesFeatures.map((feature, index) => (
                      <div key={feature.title} className="flex items-start gap-3">
                        <feature.icon className="w-5 h-5 text-xynoos-glow mt-1 flex-shrink-0" />
                        <div>
                          <h4 className="text-lg font-semibold text-foreground mb-1">{feature.title}</h4>
                          <p className="text-muted-foreground text-sm">{feature.description}</p>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>

                {/* Visual Representation */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 1.2 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="relative w-full h-80 bg-card/40 rounded-2xl border border-xynoos-glow/10 p-6">
                    {/* Cluster Visualization */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Master Node */}
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                          className="w-16 h-16 bg-gradient-to-r from-xynoos-glow to-xynoos-secondary rounded-full flex items-center justify-center mb-4"
                        >
                          <Server className="w-8 h-8 text-xynoos-glow" />
                        </motion.div>
                        
                        {/* Worker Nodes */}
                        <div className="flex gap-4 justify-center">
                          {[1, 2, 3].map((node) => (
                            <motion.div
                              key={node}
                              animate={{ 
                                scale: [1, 1.1, 1],
                                opacity: [0.7, 1, 0.7]
                              }}
                              transition={{ 
                                duration: 2, 
                                repeat: Infinity, 
                                delay: node * 0.3,
                                ease: "easeInOut"
                              }}
                              className="w-12 h-12 bg-xynoos-primary/50 rounded-full flex items-center justify-center"
                            >
                              <Cpu className="w-6 h-6 text-foreground" />
                            </motion.div>
                          ))}
                        </div>
                        
                        {/* Connection Lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                          <motion.line
                            x1="50%"
                            y1="20%"
                            x2="30%"
                            y2="60%"
                            stroke="url(#gradient1)"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1, delay: 1.5 }}
                            viewport={{ once: true }}
                          />
                          <motion.line
                            x1="50%"
                            y1="20%"
                            x2="50%"
                            y2="60%"
                            stroke="url(#gradient1)"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1, delay: 1.7 }}
                            viewport={{ once: true }}
                          />
                          <motion.line
                            x1="50%"
                            y1="20%"
                            x2="70%"
                            y2="60%"
                            stroke="url(#gradient1)"
                            strokeWidth="2"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            transition={{ duration: 1, delay: 1.9 }}
                            viewport={{ once: true }}
                          />
                          <defs>
                            <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#22D3EE" />
                              <stop offset="100%" stopColor="#5B21B6" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                    
                    <div className="absolute bottom-4 left-4 right-4">
                      <div className="bg-card/60 backdrop-blur-sm rounded-lg p-3 text-center">
                        <p className="text-xs text-muted-foreground font-inter">
                          Master Node orchestrates Worker Nodes in real-time
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.6 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-xynoos-primary/20 to-xynoos-secondary/20 backdrop-blur-xl border border-xynoos-glow/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold font-poppins text-foreground mb-4">
              Ready to Experience Cluster Power?
            </h3>
            <p className="text-muted-foreground font-inter mb-6 max-w-2xl mx-auto">
              Join thousands of developers who have already migrated to cluster-based hosting 
              and experienced 99.9% uptime with automatic scaling.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Button
                size="lg"
                className="bg-gradient-to-r from-xynoos-glow to-xynoos-secondary hover:from-xynoos-glow/90 hover:to-xynoos-secondary/90 text-xynoos-dark font-semibold px-8 py-4 rounded-full text-lg shadow-2xl hover:shadow-xynoos-glow/25 transition-all duration-300"
              >
                Start Your Cluster Journey
                <Server className="ml-2 w-5 h-5" />
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ClusterSection;