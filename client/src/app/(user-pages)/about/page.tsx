import type { Metadata } from "next";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AboutHero from "@/components/ui/about/AboutHero";
import AboutTabs from "@/components/ui/about/AboutTabs";
import GithubContributions from "@/components/ui/about/GithubContributions";

export const metadata: Metadata = {
  title: "About | Tenura Wijesooriya",
  description:
    "Tenura Wijesooriya is a Sri Lanka–based product engineer and full stack developer building booking engines, e-commerce stores, admin dashboards and SaaS products with Next.js and React.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <AboutHero />
      <AboutTabs />
      <GithubContributions />
      <Footer />
    </main>
  );
}
