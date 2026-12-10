import { AboutSection } from "@/components/AboutSection";
import { ContactFooter } from "@/components/ContactFooter";
import { ExperienceAndBooking } from "@/components/ExperienceAndBooking";
import { GlampingSection } from "@/components/GlampingSection";
import { HeroSection } from "@/components/HeroSection";
import { MobileStickyCta } from "@/components/MobileStickyCta";
import { Navbar } from "@/components/Navbar";
import { getLandingData } from "@/lib/landing-service";

export const revalidate = 300;

export default async function HomePage() {
  const { data } = await getLandingData();

  return (
    <>
      <Navbar />
      <main id="main-content">
        <HeroSection site={data.site} />
        <AboutSection site={data.site} />
        <GlampingSection glamping={data.glamping} />
        <ExperienceAndBooking
          categories={data.service_categories}
          whatsappNumber={data.site.contact.whatsapp}
        />
      </main>
      <ContactFooter site={data.site} />
      <MobileStickyCta whatsappNumber={data.site.contact.whatsapp} />
    </>
  );
}
