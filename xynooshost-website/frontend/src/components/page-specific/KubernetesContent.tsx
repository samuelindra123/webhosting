// src/components/page-specific/KubernetesContent.tsx

'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, 
  BrainCircuit, 
  BarChartBig, 
  TerminalSquare,
  Network,
  Cpu,
  Database,
  Layers,
  Container,
  GitCommit,
  ArrowRight,
  Share2,
  Package,
  RefreshCw,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from '@/lib/utils';

// Komponen diagram dari file lama (bisa di-refactor jika perlu)
const DiagramNode = ({ label, icon: Icon, className }: { label: string, icon: React.ElementType, className?: string }) => (
  <div className={cn("flex flex-col items-center gap-2", className)}>
    <div className="bg-muted border border-border rounded-lg p-4">
      <Icon className="w-8 h-8 text-primary" />
    </div>
    <span className="text-sm font-medium text-muted-foreground">{label}</span>
  </div>
);

const KubernetesContent = () => {
    const [interactiveElement, setInteractiveElement] = useState<string | null>(null);
    const interactiveContent: { [key: string]: { title: string; description: string } } = {
        'Control Plane': { title: 'Control Plane (Master Node)', description: 'The brain of the Kubernetes cluster. It manages the state of the cluster, schedules applications, and stores all cluster data. XynoosHost fully manages the control plane for you.' },
        'Worker Node': { title: 'Worker Node', description: 'A server where your applications run. Each node is a virtual machine or a physical server that runs containerized applications as Pods. You can scale the number of nodes up or down.'},
        'Pod': { title: 'Pod', description: 'The smallest deployable unit in Kubernetes. A Pod represents a single instance of a running process in your cluster and can contain one or more containers.'},
        'Container': { title: 'Container', description: 'A lightweight, standalone, executable package of software that includes everything needed to run an application: code, runtime, system tools, system libraries and settings.'},
        'Service': { title: 'Service', description: 'An abstract way to expose an application running on a set of Pods as a network service. With Services, you don’t need to modify your application to discover other services.'},
        'Ingress': { title: 'Ingress', description: 'Manages external access to the services in a cluster, typically HTTP. Ingress can provide load balancing, SSL termination, and name-based virtual hosting.'},
    };

    return (
        <>
            {/* Diagram Baru: Kubernetes Application Lifecycle */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                      <h2 className="text-3xl font-bold font-poppins">Kubernetes Application Lifecycle</h2>
                      <p className="mt-4 text-lg text-muted-foreground font-inter max-w-3xl mx-auto">
                        From code to a self-healing deployment, Kubernetes automates the entire process.
                      </p>
                    </div>
                    <div className="border-2 border-dashed border-border p-8 rounded-2xl bg-background">
                      <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-center">
                        <DiagramNode label="Git Push" icon={GitCommit} />
                        <ArrowRight className="text-primary hidden md:block" />
                        <DiagramNode label="CI/CD Builds Container" icon={Container} />
                        <ArrowRight className="text-primary hidden md:block" />
                        <DiagramNode label="Control Plane Schedules" icon={BrainCircuit} />
                        <ArrowRight className="text-primary hidden md:block" />
                        <DiagramNode label="Pods Deploy to Nodes" icon={Package} />
                        <ArrowRight className="text-primary hidden md:block" />
                        <DiagramNode label="Self-Healing" icon={RefreshCw} />
                      </div>
                       <p className="text-center text-muted-foreground mt-8 max-w-2xl mx-auto">
                        When a Pod fails, the Control Plane's self-healing capabilities detect the failure and automatically create a new Pod to replace it, maintaining your desired application state.
                      </p>
                    </div>
                </div>
            </section>
            
            {/* Konten Lama yang Dipindahkan */}
            <section className="py-24 bg-muted/30">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold font-poppins">Your Kubernetes, Supercharged.</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { icon: BrainCircuit, title: 'Managed Control Plane', desc: 'Kami menangani kompleksitas patching, update, dan keamanan control plane, sehingga Anda tidak perlu melakukannya.' },
                    { icon: BarChartBig, title: 'Intelligent Autoscaling', desc: 'Skalakan Pods dan Nodes secara otomatis berdasarkan beban kerja, memastikan performa optimal dengan biaya efisien.' },
                    { icon: TerminalSquare, title: 'Developer-Centric Tooling', desc: 'Integrasi penuh dengan CLI kami, Git-based workflow, dan preview deployments untuk pengalaman pengembangan yang mulus.' },
                  ].map((feature, i) => (
                    <motion.div whileHover={{ y: -5, transition: { duration: 0.2 } }} key={i}>
                      <Card className="h-full bg-background/50 backdrop-blur-sm border border-border transition-all duration-300 hover:border-primary/50 hover:shadow-2xl hover:shadow-primary/10">
                        <CardContent className="p-6 text-center">
                          <div className="inline-block bg-muted p-4 rounded-xl mb-4 border border-border">
                            <feature.icon className="w-8 h-8 text-primary" />
                          </div>
                          <h3 className="text-xl font-poppins font-semibold mb-2">{feature.title}</h3>
                          <p className="text-muted-foreground font-inter">{feature.desc}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>
            
            <section className="py-24">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold font-poppins">Anatomy of a XynoosHost Cluster.</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="md:col-span-2 border-2 border-dashed border-border p-8 rounded-2xl bg-background">
                    <div className="relative">
                      <button onMouseEnter={() => setInteractiveElement('Ingress')} onMouseLeave={() => setInteractiveElement(null)} className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-muted p-3 rounded-lg border border-border cursor-pointer hover:border-primary">
                        <Network className="w-6 h-6 text-primary" />
                      </button>
                      <div className="h-8 w-px bg-border mx-auto border-l-2 border-dashed"></div>
                      <button onMouseEnter={() => setInteractiveElement('Service')} onMouseLeave={() => setInteractiveElement(null)} className="absolute top-8 left-1/2 -translate-x-1/2 z-10 bg-muted p-3 rounded-lg border border-border cursor-pointer hover:border-primary">
                        <Share2 className="w-6 h-6 text-primary" />
                      </button>
                      
                      <div className="mt-20 border border-border rounded-xl p-4">
                        <h3 className="font-bold text-center text-sm mb-4">Worker Node</h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div onMouseEnter={() => setInteractiveElement('Pod')} onMouseLeave={() => setInteractiveElement(null)} className="bg-muted p-4 rounded-lg border border-border cursor-pointer hover:border-primary">
                            <DiagramNode label="Pod" icon={Package} />
                            <div onMouseEnter={() => setInteractiveElement('Container')} onMouseLeave={() => setInteractiveElement(null)} className="mt-2"><DiagramNode label="Container" icon={Container} /></div>
                          </div>
                          <div onMouseEnter={() => setInteractiveElement('Pod')} onMouseLeave={() => setInteractiveElement(null)} className="bg-muted p-4 rounded-lg border border-border cursor-pointer hover:border-primary">
                            <DiagramNode label="Pod" icon={Package} />
                            <div onMouseEnter={() => setInteractiveElement('Container')} onMouseLeave={() => setInteractiveElement(null)} className="mt-2"><DiagramNode label="Container" icon={Container} /></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <AnimatePresence>
                      {interactiveElement && (
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 20 }}
                          transition={{ duration: 0.3 }}
                          className="sticky top-24 bg-muted p-6 rounded-lg border border-border"
                        >
                          <h3 className="font-bold text-lg font-poppins mb-2">{interactiveContent[interactiveElement]?.title}</h3>
                          <p className="text-muted-foreground font-inter">{interactiveContent[interactiveElement]?.description}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </section>

            <section className="py-24 bg-muted/30">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                 <h2 className="text-3xl font-bold font-poppins mb-12">Build Without Limits.</h2>
                  <Tabs defaultValue="microservices" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                      <TabsTrigger value="microservices">Microservices</TabsTrigger>
                      <TabsTrigger value="web-apps">Scalable Web Apps</TabsTrigger>
                      <TabsTrigger value="ci-cd">CI/CD Pipelines</TabsTrigger>
                    </TabsList>
                    <TabsContent value="microservices" className="pt-8">
                      <p className="text-lg text-muted-foreground">Deploy, scale, and manage independent microservices with ease, enabling faster development cycles.</p>
                    </TabsContent>
                    <TabsContent value="web-apps" className="pt-8">
                      <p className="text-lg text-muted-foreground">Handle sudden traffic spikes without downtime. Perfect for e-commerce, SaaS, and high-traffic applications.</p>
                    </TabsContent>
                    <TabsContent value="ci-cd" className="pt-8">
                      <p className="text-lg text-muted-foreground">Automate your build, test, and deploy processes with a robust and repeatable environment.</p>
                    </TabsContent>
                  </Tabs>
              </div>
            </section>
        </>
    );
};

export default KubernetesContent;