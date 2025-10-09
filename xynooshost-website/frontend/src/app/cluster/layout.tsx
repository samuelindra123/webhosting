// xynooshost-website/frontend/src/app/cluster/layout.tsx

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

export default function ClusterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-background text-foreground">
      <Navbar />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </div>
  );
}