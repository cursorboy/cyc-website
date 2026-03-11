import Image from "next/image";
import Link from "next/link";
import { SERVICES } from "@/lib/constants";
import ServiceCard from "@/components/ServiceCard";

export const metadata = { title: "For Clients | CYC UCSB" };

export default function ForClients() {
  return (
    <>
      {/* Title */}
      <section className="text-center pt-16 pb-8 px-6">
        <h1 className="font-serif text-4xl uppercase tracking-wide">For Clients</h1>
      </section>

      {/* Intro with photo */}
      <section className="max-w-4xl mx-auto px-6 pb-16 flex flex-col md:flex-row gap-8 items-start">
        <Image
          src="/images/ucsb-building.jpg"
          alt="UCSB"
          width={320}
          height={320}
          className="object-cover flex-shrink-0"
        />
        <div className="text-sm leading-relaxed text-black/80">
          <p className="mb-3">
            We provide high-quality, <strong>pro-bono consulting services</strong> designed to help
            your business grow and thrive. Our teams are made up of driven undergraduate analysts,
            managers, and executive leaders, supported by experienced mentors and professional
            consultants. We deliver strategic, research-backed recommendations tailored to your
            unique goals. All we ask is a bit of your time and insight so we can create meaningful,
            long-term impact for your business.
          </p>
          <p>
            Interested?{" "}
            <Link href="/contact-us" className="underline">
              Contact us
            </Link>{" "}
            to learn how we can support your business!
          </p>
        </div>
      </section>

      <hr className="max-w-5xl mx-auto border-navy/20" />

      {/* Services */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="font-serif text-2xl text-center uppercase tracking-wide mb-2">Services</h2>
        <p className="text-sm text-center text-black/70 mb-10">
          We are proud to offer a variety of services:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s) => (
            <ServiceCard key={s.name} {...s} />
          ))}
        </div>
      </section>

      {/* About Our Team dark section */}
      <section className="bg-navy-dark text-white py-16">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1">
            <h2 className="font-serif text-2xl uppercase tracking-wide mb-4">About Our Team</h2>
            <p className="text-sm leading-relaxed text-white/80 mb-6">
              The CYC UCSB team is made up of dedicated student leaders who combine strong academic
              backgrounds with a shared passion for uplifting the local community. Guided by purpose,
              we apply our knowledge and enthusiasm to create meaningful impact in our community.
            </p>
            <Link
              href="/our-team"
              className="inline-block border border-white text-white text-xs px-6 py-2 uppercase tracking-wider hover:bg-white hover:text-navy-dark transition"
            >
              Meet Us
            </Link>
          </div>
          <Image
            src="/images/clients-team.jpg"
            alt="CYC Team"
            width={380}
            height={290}
            className="object-cover"
          />
        </div>
      </section>
    </>
  );
}
