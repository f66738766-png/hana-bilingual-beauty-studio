import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/hana/About";
import { AllServices } from "@/components/hana/AllServices";
import { AppointmentForm } from "@/components/hana/AppointmentForm";
import { BeforeAfter } from "@/components/hana/BeforeAfter";
import { Bridal } from "@/components/hana/Bridal";
import { Contact } from "@/components/hana/Contact";
import { FAQ } from "@/components/hana/FAQ";
import { Footer, ScrollTopButton } from "@/components/hana/Footer";
import { Gallery } from "@/components/hana/Gallery";
import { Header } from "@/components/hana/Header";
import { Hero } from "@/components/hana/Hero";
import { Packages } from "@/components/hana/Packages";
import { SalonAtmosphere } from "@/components/hana/SalonAtmosphere";
import { SignatureServices } from "@/components/hana/SignatureServices";
import { Team } from "@/components/hana/Team";
import { Testimonials } from "@/components/hana/Testimonials";
import { WhyHana } from "@/components/hana/WhyHana";
import { LanguageProvider } from "@/lib/i18n";

const TITLE = "HANA Beauty Studio | سالن زیبایی هانا — الهیه، تهران";
const DESCRIPTION =
  "سالن زیبایی لوکس بانوان هانا در الهیه تهران: میکاپ، رنگ مو و بالیاژ، ناخن، پوست و خدمات عروس. HANA — Beauty, Signed with Boldness.";

// The home route ships no og:image, so hosting can supply the project's social preview.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <LanguageProvider>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <SignatureServices />
        <AllServices />
        <Bridal />
        <Gallery />
        <BeforeAfter />
        <Team />
        <WhyHana />
        <SalonAtmosphere />
        <Packages />
        <Testimonials />
        <AppointmentForm />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollTopButton />
    </LanguageProvider>
  );
}
