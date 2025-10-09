// src/components/page-specific/ClusterContent.tsx

'use client';

import { ArrowRightLeft, Server, XCircle, ArrowDown } from 'lucide-react';

const ClusterContent = () => {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold font-poppins">The Power of a Unified Cluster</h2>
          <p className="mt-4 text-lg text-muted-foreground font-inter max-w-3xl mx-auto">
            Clusters form the backbone of modern, resilient infrastructure. Discover how XynoosHost makes it simple to harness their power.
          </p>
        </div>
        
        <div className="border-2 border-dashed border-border p-8 rounded-2xl bg-background">
          <h3 className="text-xl font-poppins font-semibold text-center mb-8">
            High Availability & Load Balancing in Action
          </h3>
          <div className="flex flex-col items-center gap-8">
            <div className="text-center">
              <p className="font-semibold">Incoming Traffic</p>
              <ArrowDown className="w-8 h-8 mx-auto mt-2 text-primary" />
            </div>
            
            <div className="bg-muted p-4 rounded-lg border border-border flex items-center gap-4">
              <ArrowRightLeft className="w-10 h-10 text-primary" />
              <div>
                <h4 className="font-bold">XynoosHost Load Balancer</h4>
                <p className="text-sm text-muted-foreground">Distributes requests intelligently</p>
              </div>
            </div>

            <ArrowDown className="w-8 h-8 mx-auto mt-2 text-primary" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                <NodeCard status="active" />
                <NodeCard status="active" />
                <NodeCard status="failed" />
                <NodeCard status="active" />
            </div>
             <p className="text-center text-muted-foreground mt-4 max-w-3xl mx-auto">
                The load balancer automatically performs health checks. It detects the failed node and reroutes traffic only to healthy nodes, ensuring zero downtime for your application.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const NodeCard = ({ status }: { status: 'active' | 'failed' }) => (
    <div className={`p-4 rounded-lg border-2 ${status === 'active' ? 'border-green-500 bg-green-500/10' : 'border-red-500 bg-red-500/10'} flex flex-col items-center gap-2 transition-all`}>
        <div className="relative">
            <Server className={`w-12 h-12 ${status === 'active' ? 'text-green-500' : 'text-red-500'}`} />
            {status === 'failed' && <XCircle className="absolute -top-1 -right-1 w-5 h-5 text-red-500 fill-background" />}
        </div>
        <span className="font-semibold">{status === 'active' ? 'Node Healthy' : 'Node Failed'}</span>
    </div>
);

export default ClusterContent;