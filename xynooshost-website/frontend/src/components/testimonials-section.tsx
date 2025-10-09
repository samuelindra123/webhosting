'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Star,
  Quote
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const TestimonialsSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Chen',
      role: 'DevOps Engineer at TechCorp',
      avatar: 'SC',
      content: 'Managing multiple servers never felt this easy. XynoosHost brings everything together in one beautiful interface. The cluster management features are exactly what our team needed.',
      rating: 5,
      company: 'TechCorp',
    },
    {
      id: 2,
      name: 'Michael Rodriguez',
      role: 'Full-Stack Developer',
      avatar: 'MR',
      content: 'XynoosHost brings Vercel-like control to self-hosting. I can deploy my Next.js apps with the same simplicity but with full control over my infrastructure.',
      rating: 5,
      company: 'Freelance',
    },
    {
      id: 3,
      name: 'Emily Johnson',
      role: 'CTO at StartupHub',
      avatar: 'EJ',
      content: 'The cluster dashboard is intuitive and powerful. We scaled from 1 to 20 servers in just a few weeks, and XynoosHost handled everything flawlessly.',
      rating: 5,
      company: 'StartupHub',
    },
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index: number) => {
    setCurrentIndex(index);
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  const [[page, direction], setPage] = useState([0, 0]);

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  return (
    <section className="py-24 bg-gradient-to-b from-muted/50 to-background">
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
            What Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary">
              Customers Say
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl font-inter text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Join thousands of developers who trust XynoosHost for their infrastructure needs.
          </motion.p>
        </motion.div>

        {/* Testimonials Carousel */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation Buttons */}
          <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 z-20 pointer-events-none">
            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(-1)}
              className="bg-xynoos-dark/80 backdrop-blur-sm border-xynoos-glow/30 text-xynoos-glow hover:bg-xynoos-glow/10 pointer-events-auto"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => paginate(1)}
              className="bg-xynoos-dark/80 backdrop-blur-sm border-xynoos-glow/30 text-xynoos-glow hover:bg-xynoos-glow/10 pointer-events-auto"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>

          {/* Testimonial Cards */}
          <div className="relative h-96 overflow-hidden">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 },
                }}
                className="absolute inset-0"
              >
                <Card className="h-full bg-card/60 backdrop-blur-xl border border-xynoos-glow/10 rounded-2xl overflow-hidden">
                  <CardContent className="p-8 md:p-12 h-full flex flex-col justify-between">
                    {/* Quote Icon */}
                    <motion.div
                      initial={{ scale: 0, rotate: 0 }}
                      animate={{ scale: 1, rotate: 360 }}
                      transition={{ 
                        duration: 0.8,
                        delay: 0.2,
                        type: "spring",
                        stiffness: 200,
                      }}
                      className="mb-6"
                    >
                      <Quote className="w-12 h-12 text-xynoos-glow/20" />
                    </motion.div>

                    {/* Testimonial Content */}
                    <div className="flex-1 flex flex-col justify-center">
                      <motion.blockquote
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="text-xl md:text-2xl font-inter text-foreground leading-relaxed mb-8"
                      >
                        "{testimonials[page % testimonials.length].content}"
                      </motion.blockquote>

                      {/* Rating */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                        className="flex gap-1 mb-6"
                      >
                        {Array.from({ length: testimonials[page % testimonials.length].rating }).map((_, i) => (
                          <Star key={i} className="w-5 h-5 text-xynoos-accent fill-current" />
                        ))}
                      </motion.div>

                      {/* Author Info */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="flex items-center gap-4"
                      >
                        <div className="w-12 h-12 bg-gradient-to-r from-xynoos-primary to-xynoos-secondary rounded-full flex items-center justify-center">
                          <span className="text-foreground font-bold font-poppins">
                            {testimonials[page % testimonials.length].avatar}
                          </span>
                        </div>
                        <div>
                          <h4 className="text-lg font-semibold font-poppins text-foreground">
                            {testimonials[page % testimonials.length].name}
                          </h4>
                          <p className="text-muted-foreground font-inter">
                            {testimonials[page % testimonials.length].role} at {testimonials[page % testimonials.length].company}
                          </p>
                        </div>
                      </motion.div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <motion.button
                key={index}
                onClick={() => setPage([index, index > page ? 1 : -1])}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  page % testimonials.length === index
                    ? 'bg-xynoos-glow w-8'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.8 }}
              />
            ))}
          </div>
        </div>

        {/* Bottom Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: '10,000+', label: 'Active Developers' },
              { number: '99.9%', label: 'Uptime SLA' },
              { number: '24/7', label: 'Support Available' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ 
                  duration: 0.6,
                  delay: 1.2 + index * 0.1,
                  type: "spring",
                  stiffness: 200,
                }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-3xl md:text-4xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary mb-2">
                  {stat.number}
                </div>
                <div className="text-muted-foreground font-inter">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;