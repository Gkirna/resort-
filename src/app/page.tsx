import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Dining } from "@/components/Dining";
import { Enquiry } from "@/components/Enquiry";
import { Events } from "@/components/Events";
import { Experiences } from "@/components/Experiences";
import { Features } from "@/components/Features";
import { FinalCTA } from "@/components/FinalCTA";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Location } from "@/components/Location";
import { Navbar } from "@/components/Navbar";
import { Rooms } from "@/components/Rooms";
import { SmoothAnchors } from "@/components/SmoothAnchors";
import { Testimonials } from "@/components/Testimonials";
import { resortData } from "@/data/resortData";
import { telHref } from "@/lib/links";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export default function HomePage() {
  return (
    <>
      <Navbar
        name={resortData.name}
        subtitle={resortData.location.shortLabel}
        nav={resortData.nav}
        bookHref={buildWhatsAppUrl(resortData.whatsapp.bookingMessage)}
        callHref={telHref(resortData.contact.phone.e164)}
        phoneDisplay={resortData.contact.phone.display}
        labels={resortData.navCta}
      />
      <main id="main" className="flex-1">
        <Hero />
        <Highlights />
        <About />
        <Features />
        <Rooms />
        <Experiences />
        <Gallery />
        <Dining />
        <Events />
        <Testimonials />
        <Location />
        <Enquiry />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <SmoothAnchors />
    </>
  );
}
