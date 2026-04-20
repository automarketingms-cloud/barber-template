import Hero from "../components/shared/Hero";
import Services from "../components/shared/Services";
import Gallery from "../components/shared/Gallery";
import Testimonials from "../components/shared/Testimonials";
import CTA from "../components/shared/CTA";

export default function Home() {
  return (
    <>
      <div className="pt-24">
        <section id="inicio">
          <Hero />
        </section>
        <section id="services">
          <Services />
        </section>
        <Gallery />
        <Testimonials />
        <section id="contact">
          <CTA />
        </section>
      </div>
    </>
  );
}
