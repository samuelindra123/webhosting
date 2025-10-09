'use client';

import { motion } from 'framer-motion';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

const FAQSection = () => {
  const faqs = [
    {
      question: 'Apakah XynoosHost bisa untuk multi-node?',
      answer: 'Ya, XynoosHost dirancang khusus untuk mendukung multi-node cluster. Anda dapat mengelola puluhan server dari satu dashboard terpadu dengan fitur auto-scaling, load balancing, dan monitoring real-time untuk setiap node.',
    },
    {
      question: 'Apakah cluster dapat melakukan auto-scale?',
      answer: 'Tentu saja! XynoosHost memiliki sistem auto-scaling cerdas yang dapat memantau traffic, penggunaan CPU, memory, dan secara otomatis menambah atau mengurangi node sesuai kebutuhan. Anda juga dapat mengatur custom scaling rules berdasarkan metrik spesifik.',
    },
    {
      question: 'Apakah gratis untuk 1 server?',
      answer: 'Ya! Kami menawarkan Free Tier yang mencakup 1 cluster dengan 2 GB SSD storage dan 1 domain. Ini sempurna untuk personal projects, testing, atau development environment. Tidak ada biaya tersembunyi.',
    },
    {
      question: 'Apakah saya bisa menggunakan domain pribadi?',
      answer: 'Ya, Anda dapat menggunakan domain pribadi Anda. XynoosHost menyediakan DNS management tools yang lengkap, automatic SSL certificates, dan mudah untuk menghubungkan domain Anda ke aplikasi yang di-hosting di platform kami.',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30,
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
    <section
      id="faq"
      className="py-24 bg-gradient-to-b from-background to-muted/50"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0, rotate: 0 }}
            whileInView={{ scale: 1, rotate: 360 }}
            transition={{ 
              duration: 0.8,
              delay: 0.2,
              type: "spring",
              stiffness: 200,
            }}
            viewport={{ once: true }}
            className="w-16 h-16 bg-gradient-to-r from-xynoos-primary to-xynoos-secondary rounded-2xl flex items-center justify-center mx-auto mb-6"
          >
            <HelpCircle className="w-8 h-8 text-foreground" />
          </motion.div>

          <motion.h2
            className="text-4xl md:text-5xl font-bold font-poppins text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
          >
            Frequently Asked{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-xynoos-glow to-xynoos-secondary">
              Questions
            </span>
          </motion.h2>
          
          <motion.p
            className="text-xl font-inter text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            viewport={{ once: true }}
          >
            Got questions? We've got answers. Find everything you need to know about XynoosHost.
          </motion.p>
        </motion.div>

        {/* FAQ Accordion */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          <Accordion
            type="single"
            collapsible
            className="space-y-4"
          >
            {faqs.map((faq, index) => (
              <motion.div
                key={faq.question}
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-card/60 backdrop-blur-xl border border-xynoos-glow/10 rounded-2xl overflow-hidden transition-all duration-300 hover:border-xynoos-glow/30 hover:shadow-lg hover:shadow-xynoos-glow/10"
                >
                  <AccordionTrigger className="px-6 py-4 text-left hover:no-underline group">
                    <div className="flex items-center gap-4">
                      <div className="w-8 h-8 bg-gradient-to-r from-xynoos-primary/20 to-xynoos-secondary/20 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <span className="text-xynoos-glow font-bold font-poppins text-sm">
                          {index + 1}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold font-poppins text-foreground group-hover:text-xynoos-glow transition-colors duration-300">
                        {faq.question}
                      </h3>
                    </div>
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-4">
                    <div className="pl-12">
                      <p className="text-muted-foreground font-inter leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </motion.div>

        {/* Additional Help Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-xynoos-primary/10 to-xynoos-secondary/10 backdrop-blur-xl border border-xynoos-glow/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold font-poppins text-foreground mb-4">
              Still have questions?
            </h3>
            <p className="text-muted-foreground font-inter mb-6">
              Can't find the answer you're looking for? Our support team is here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-xynoos-glow to-xynoos-secondary hover:from-xynoos-glow/90 hover:to-xynoos-secondary/90 text-xynoos-dark font-semibold font-inter px-6 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xynoos-glow/25"
              >
                Contact Support
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-xynoos-dark/80 border border-xynoos-glow/30 text-xynoos-glow hover:bg-xynoos-glow/10 font-semibold font-inter px-6 py-3 rounded-full transition-all duration-300"
              >
                Browse Documentation
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;