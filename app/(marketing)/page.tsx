import Navbar from "@/components/landing/navbar";
import Hero from "@/components/landing/hero";
import Features from "@/components/landing/features";
import DashboardPreview from "@/components/landing/dashboard-preview";

export default function MarketingPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <Hero />
      <Features />
      <DashboardPreview />
    </main>
  );
}