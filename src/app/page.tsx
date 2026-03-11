import Image from "next/image";
import Link from "next/link";
import { GOOGLE_FORM_URL } from "@/lib/constants";

export default function Home() {
  return (
    <>
      {/* Section 1: Hero team photo */}
      <section className="w-full">
        <Image
          src="/images/hero-team.jpg"
          alt="CYC UCSB Team"
          width={1330}
          height={709}
          className="w-full h-auto object-cover"
          priority
        />
      </section>

      {/* Section 2: Santa Barbara scenic with overlay */}
      <section className="relative">
        <Image
          src="/images/santa-barbara-scenic.jpg"
          alt="Santa Barbara"
          width={1656}
          height={603}
          className="w-full h-[400px] md:h-[500px] object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <h1 className="text-white text-2xl md:text-4xl lg:text-5xl font-light tracking-[0.2em] text-center px-4 uppercase">
            UCSB&apos;s National Pro-Bono
            <br />
            Consulting Group
          </h1>
        </div>
      </section>

      {/* Section 3: About Us + Our Mission */}
      <section className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* About Us */}
        <div>
          <div className="flex gap-6 items-start">
            <Image
              src="/images/about-photo.jpg"
              alt="About CYC"
              width={280}
              height={186}
              className="hidden sm:block object-cover flex-shrink-0"
            />
            <div>
              <h2 className="font-serif text-2xl mb-4 uppercase tracking-wide">About Us</h2>
              <p className="text-sm leading-relaxed text-black/80 mb-3">
                Consult Your Community (CYC) at UCSB is a student-led consulting organization that
                provides pro-bono, high-impact consulting services to small businesses and startups
                in the Santa Barbara area. We combine strategic thinking, creativity, and a passion
                for service to deliver innovative solutions that help organizations grow and thrive.
              </p>
              <p className="text-sm leading-relaxed text-black/80 mb-4">
                CYC is part of a national nonprofit with over 30 chapters at top universities across
                the country, including UC Berkeley and Cornell. Our UCSB chapter brings together
                highly motivated students who gain real-world experience while making a tangible
                difference in the local community.
              </p>
              <Link
                href="/our-team"
                className="inline-block border border-navy text-navy text-xs px-6 py-2 uppercase tracking-wider hover:bg-navy hover:text-white transition"
              >
                Explore Our Team
              </Link>
            </div>
          </div>
        </div>

        {/* Our Mission */}
        <div>
          <div className="flex gap-6 items-start">
            <div>
              <h2 className="font-serif text-2xl mb-4 uppercase tracking-wide">Our Mission</h2>
              <p className="text-sm leading-relaxed text-black/80 mb-3">
                It is our mission to drive meaningful social impact by offering consulting services
                that empower local small businesses to thrive.
              </p>
              <p className="text-sm leading-relaxed text-black/80 mb-4">
                We are committed to developing the next generation of socially conscious leaders.
                Through real-world experience and a strong foundation in our core values —
                leadership, creativity, social impact, and respect — our members go on to create
                lasting change in their professional paths.
              </p>
              <Link
                href="/for-clients"
                className="inline-block border border-navy text-navy text-xs px-6 py-2 uppercase tracking-wider hover:bg-navy hover:text-white transition"
              >
                Explore Services
              </Link>
            </div>
            <Image
              src="/images/mission-photo.jpg"
              alt="Our Mission"
              width={260}
              height={186}
              className="hidden sm:block object-cover flex-shrink-0"
            />
          </div>
        </div>
      </section>

      {/* Section 4: Recruiting banner */}
      <section className="bg-light-gray py-16 text-center">
        <h2 className="font-serif text-2xl md:text-3xl uppercase tracking-wide mb-6">
          We Are Recruiting in the Winter
        </h2>
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-navy text-white text-xs px-8 py-3 uppercase tracking-wider hover:bg-navy-alt transition"
        >
          Interested? Click Here!
        </a>
      </section>

      {/* Section 5: Three-photo row */}
      <section className="grid grid-cols-1 md:grid-cols-3">
        <Image
          src="/images/students-1.jpg"
          alt="CYC students"
          width={438}
          height={268}
          className="w-full h-64 object-cover"
        />
        <Image
          src="/images/about-photo.jpg"
          alt="CYC event"
          width={438}
          height={268}
          className="w-full h-64 object-cover"
        />
        <Image
          src="/images/students-2.jpg"
          alt="CYC meeting"
          width={438}
          height={268}
          className="w-full h-64 object-cover"
        />
      </section>
    </>
  );
}
