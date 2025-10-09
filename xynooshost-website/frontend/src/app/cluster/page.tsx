// xynooshost-website/frontend/src/app/cluster/page.tsx

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Network, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Impor komponen konten baru
import KubernetesContent from '@/components/page-specific/KubernetesContent';
import ClusterContent from '@/components/page-specific/ClusterContent';
import { KubernetesLogo } from '@/components/icons/KubernetesLogo';

// Tipe untuk state tab aktif
type ActiveTab = 'cluster' | 'kubernetes';

const ClusterPage = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('kubernetes');

  const tabs = [
    { id: 'kubernetes', label: 'Kubernetes Deep Dive', icon: <KubernetesLogo className="w-6 h-6" /> },
    { id: 'cluster', label: 'Cluster Concepts', icon: <Network className="w-6 h-6" /> },
  ];

  return (
    <div>
      {/* 1. Hero Section (Tetap sama) */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative py-32 md:py-48 text-center overflow-hidden border-b border-border"
      >
        <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom mask-image-gradient-to-b from-transparent to-black"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(120,119,198,0.15),rgba(255,255,255,0))]"></div>
        
        <div className="relative max-w-5xl mx-auto px-4 z-10">
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="text-4xl md:text-6xl font-bold font-poppins text-foreground mb-4"
          >
            Kubernetes, Simplified.
            <br />
            Infrastructure, Empowered.
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="text-lg md:text-xl font-inter text-muted-foreground max-w-3xl mx-auto"
          >
            Unlock unparalleled scalability and resilience. XynoosHost provides a managed Kubernetes environment that lets you focus on your code, not on complex configurations.
          </motion.p>
        </div>
        <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] text-primary/5 opacity-50" />
      </motion.section>

      {/* 2. Komponen Sub-Menu Baru */}
      <div className="py-6 sm:py-12 sticky top-16 z-30 bg-background/80 backdrop-blur-lg border-b border-border">
        <div className="max-w-md mx-auto p-1.5 rounded-xl bg-muted border border-border flex items-center justify-center space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as ActiveTab)}
              className={`relative rounded-lg px-4 py-2 text-sm font-medium text-foreground transition-colors w-full flex items-center justify-center gap-2`}
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-background border border-border rounded-lg"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.icon}</span>
              <span className="relative z-10">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 3. Area Konten Dinamis dengan Animasi */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'kubernetes' ? <KubernetesContent /> : <ClusterContent />}
        </motion.div>
      </AnimatePresence>

      {/* CTA Section (Pindah ke sini agar selalu ada di bawah) */}
      <section className="relative py-24 text-center overflow-hidden border-t border-border">
        <div className="absolute inset-0 bg-background"></div>
        <div className="relative max-w-4xl mx-auto px-4 z-10">
              <h2 className="text-3xl md:text-4xl font-bold font-poppins text-foreground mb-4">Private Access Only</h2>
              <p className="text-lg text-muted-foreground font-inter mb-8">This platform is private. Please sign in to access cluster management.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button size="lg" onClick={() => window.location.assign('/auth')} className="bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-8 py-3 rounded-full w-full sm:w-auto">
                    Sign In
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ClusterPage;