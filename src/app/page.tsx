import Header from "@/components/site/header";
import Hero from "@/components/site/hero";
import Services from "@/components/site/services";
import Packages from "@/components/site/packages";
import Process from "@/components/site/process";
import LeadForm from "@/components/site/lead-form";
import Footer from "@/components/site/footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Packages />
        <Process />
        <section id="contact" className="bg-slate-50">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
            <LeadForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
