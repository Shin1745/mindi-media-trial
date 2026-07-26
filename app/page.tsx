import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Grid from "@/components/Grid";
import Testimonial from "@/components/Testimonial";
import SectionHeader from "@/components/SectionHeader";
import FeaturedTemplates from "@/components/FeaturedTemplates";
import Benefits from "@/components/Benefits";
import Process from "@/components/Process";
import CustomerSuccess from "@/components/CustomerSuccess";
import Pricing from "@/components/Pricing";
import QuizCTA from "@/components/QuizCTA";
import Creator from "@/components/Creator";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060606] text-white font-sans overflow-x-hidden">
      <Navbar />
      <Hero />
      <Grid />
      <Testimonial />
      <SectionHeader />
      <FeaturedTemplates />
      <Benefits />
      <Process />
      <CustomerSuccess />
      <Pricing />
      <QuizCTA />
      <Creator />
      <Footer />
    </main>
  );
}