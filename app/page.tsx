import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LocationPopup from "@/components/widgets/LocationPopup";
import SalemAI from "@/components/widgets/SalemAI";
import WhatsAppButton from "@/components/widgets/WhatsAppButton";
import GroupHero from "@/components/home/GroupHero";
import GroupContactSection from "@/components/home/GroupContactSection";
import BrandsSection from "@/components/home/BrandsSection";
import PartnershipsSection from "@/components/home/PartnershipsSection";
import CorporateSection from "@/components/home/CorporateSection";
import SaudiMediaSection from "@/components/home/SaudiMediaSection";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f4ef]">
      <Navbar />
      <LocationPopup />
      <GroupHero />
      <BrandsSection />
      <PartnershipsSection />
      <CorporateSection />
      <SaudiMediaSection />
      <GroupContactSection />
      <Footer />
      <WhatsAppButton />
      <SalemAI />
    </main>
  );
}

