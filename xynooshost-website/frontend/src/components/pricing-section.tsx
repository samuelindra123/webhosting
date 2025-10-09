'use client';

import { motion } from 'framer-motion';
import { 
  Check, 
  X, 
  Star,
  Zap,
  Shield,
  Database
} from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const PricingSection = () => {
  const plans = [
    {
      name: 'Free Tier',
      price: '$0',
      period: '/month',
      description: 'Perfect for personal projects and testing',
      gradient: 'from-gray-600 to-gray-700',
      borderColor: 'border-gray-600',
      features: [
        { text: '1 Cluster', included: true },
        { text: '2 GB SSD Storage', included: true },
        { text: '1 Domain', included: true },
        { text: 'Basic SSL Certificate', included: true },
        { text: 'Community Support', included: true },
        { text: 'API Access', included: false },
        { text: 'Custom DNS', included: false },
        { text: 'Load Balancer', included: false },
      ],
      popular: false,
    },
    {
      name: 'Pro Tier',
      price: '$29',
      period: '/month',
      description: 'For growing businesses and professional developers',
      gradient: 'from-xynoos-primary to-xynoos-secondary',
      borderColor: 'border-xynoos-primary',
      features: [
        { text: '5 Clusters', included: true },
        { text: '20 GB SSD Storage', included: true },
        { text: '10 Domains', included: true },
        { text: 'Advanced SSL & Security', included: true },
        { text: 'Priority Support', included: true },
        { text: 'Full API Access', included: true },
        { text: 'Custom DNS', included: true },
        { text: 'Basic Load Balancer', included: false },
      ],
      popular: true,
    },
    {
      name: 'Enterprise Tier',
      price: 'Custom',
      period: '',
      description: 'For large-scale applications and teams',
      gradient: 'from-xynoos-secondary to-xynoos-glow',
      borderColor: 'border-xynoos-secondary',
      features: [
        { text: 'Unlimited Clusters', included: true },
        { text: 'Unlimited Storage', included: true },
        { text: 'Unlimited Domains', included: true },
        { text: 'Enterprise SSL & Security', included: true },
        { text: '24/7 Dedicated Support', included: true },
        { text: 'Advanced API Access', included: true },
        { text: 'Custom DNS & CDN', included: true },
        { text: 'Advanced Load Balancer', included: true },
      ],
      popular: false,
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
      id="pricing"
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
            Simple, Transparent{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary">
              Pricing
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl font-inter text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Choose the perfect plan for your needs. Scale up or down anytime.
          </motion.p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={plan.name}
              variants={cardVariants}
              whileHover={{ 
                scale: plan.popular ? 1.05 : 1.02,
                y: -10,
              }}
              whileTap={{ scale: 0.98 }}
              className="relative"
            >
              <Card className={`h-full bg-card/60 backdrop-blur-xl border-2 ${plan.borderColor} rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-xynoos-glow/20 ${plan.popular ? 'ring-2 ring-xynoos-glow/50' : ''}`}>
                <CardHeader className={`p-6 pt-8 bg-gradient-to-r ${plan.gradient} text-center relative`}>
                  {/* Popular Badge - Inside the card */}
                  {plan.popular && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.5,
                        delay: 0.2,
                        type: "spring",
                        stiffness: 200,
                      }}
                      viewport={{ once: true }}
                      className="absolute -top-3 left-1/2 transform -translate-x-1/2"
                    >
                      <div className="bg-gradient-to-r from-xynoos-glow to-xynoos-secondary text-xynoos-dark px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="font-semibold font-inter text-xs">Most Popular</span>
                      </div>
                    </motion.div>
                  )}
                  <h3 className="text-2xl font-bold font-poppins text-foreground mb-2">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold text-foreground">{plan.price}</span>
                    <span className="text-lg text-muted-foreground">{plan.period}</span>
                  </div>
                  <p className="text-muted-foreground font-inter mt-2">
                    {plan.description}
                  </p>
                </CardHeader>
                
                <CardContent className="p-6">
                  {/* Features List */}
                  <div className="space-y-4 mb-8">
                    {plan.features.map((feature, featureIndex) => (
                      <motion.div
                        key={feature.text}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ 
                          duration: 0.4,
                          delay: 1 + index * 0.1 + featureIndex * 0.05,
                        }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3"
                      >
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-400 flex-shrink-0" />
                        ) : (
                          <X className="w-5 h-5 text-gray-500 flex-shrink-0" />
                        )}
                        <span className={`font-inter ${feature.included ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {feature.text}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button
                      size="lg"
                      className={`w-full font-semibold font-inter transition-all duration-300 ${
                        plan.popular
                          ? 'bg-gradient-to-r from-xynoos-glow to-xynoos-secondary hover:from-xynoos-glow/90 hover:to-xynoos-secondary/90 text-xynoos-dark shadow-lg hover:shadow-xynoos-glow/25'
                          : 'bg-xynoos-dark/80 border border-xynoos-glow/30 text-xynoos-glow hover:bg-xynoos-glow/10'
                      }`}
                    >
                      {plan.name === 'Enterprise Tier' ? 'Contact Sales' : 'Start Now'}
                    </Button>
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-muted/60 backdrop-blur-xl border border-xynoos-glow/10 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-6">
              <div className="flex items-center gap-3">
                <Zap className="w-6 h-6 text-xynoos-glow" />
                <span className="text-foreground font-inter">No setup fees</span>
              </div>
              <div className="flex items-center gap-3">
                <Shield className="w-6 h-6 text-xynoos-glow" />
                <span className="text-foreground font-inter">30-day money back guarantee</span>
              </div>
              <div className="flex items-center gap-3">
                <Database className="w-6 h-6 text-xynoos-glow" />
                <span className="text-foreground font-inter">Cancel anytime</span>
              </div>
            </div>
            <p className="text-muted-foreground font-inter">
              All plans include our core infrastructure with 99.9% uptime SLA
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;