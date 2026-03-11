import Image from "next/image";
import Link from "next/link";
import { GOOGLE_FORM_URL } from "@/lib/constants";

export const metadata = { title: "CYC Elevate | CYC UCSB" };

export default function CYCElevate() {
  return (
    <>
      {/* Title */}
      <section className="text-center pt-16 pb-8 px-6">
        <h1 className="font-serif text-4xl uppercase tracking-wide">CYC Elevate</h1>
      </section>

      {/* Description */}
      <section className="max-w-3xl mx-auto px-6 pb-12">
        <p className="text-sm leading-relaxed text-black/80 mb-4">
          CYC Elevate is a new initiative by Consult Your Community designed to help students
          develop practical business and professional skills through a series of engaging sessions.
          Hosted by CYC&apos;s President, each session is hands-on and focuses on topics that build
          career readiness, confidence, and leadership.
        </p>
        <p className="text-sm leading-relaxed font-bold mb-4">
          No application, no cost, EVERYONE is welcome!
        </p>
        <p className="text-sm leading-relaxed text-black/80 mb-4">
          While becoming a member of Consult Your Community involves a competitive application
          process and focuses on consulting engagements (
          <Link href="/for-students" className="underline text-navy">
            learn more here
          </Link>
          ), CYC Elevate is open to all students, no membership or application required! Whether
          you&apos;re interested in business, preparing for your career, or simply looking to learn,
          anyone is welcome.
        </p>
        <p className="text-sm leading-relaxed text-black/80">
          Sign up below to join our CYC Elevate sessions and events.
        </p>
      </section>

      {/* Interest form button */}
      <section className="text-center pb-12">
        <a
          href={GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block border border-navy text-navy text-xs px-8 py-3 uppercase tracking-wider hover:bg-navy hover:text-white transition"
        >
          CYC Elevate Interest Form
        </a>
      </section>

      {/* Photo grid */}
      <section className="max-w-3xl mx-auto px-6 pb-16 grid grid-cols-2 md:grid-cols-3 gap-4">
        <Image
          src="/images/elevate-1.jpg"
          alt="CYC Elevate session"
          width={259}
          height={187}
          className="w-full h-48 object-cover col-span-1"
        />
        <Image
          src="/images/elevate-2.jpg"
          alt="CYC Elevate event"
          width={259}
          height={170}
          className="w-full h-48 object-cover col-span-1"
        />
        <Image
          src="/images/elevate-3.jpg"
          alt="CYC Elevate"
          width={220}
          height={377}
          className="w-full h-48 object-cover col-span-2 md:col-span-1"
        />
      </section>
    </>
  );
}
