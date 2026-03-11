import Image from "next/image";
import Link from "next/link";
import { MEMBERSHIP_BENEFITS, GOOGLE_FORM_URL } from "@/lib/constants";

export const metadata = { title: "For Students | CYC UCSB" };

export default function ForStudents() {
  return (
    <>
      {/* Title */}
      <section className="text-center pt-16 pb-8 px-6">
        <h1 className="font-serif text-4xl uppercase tracking-wide">For Students</h1>
      </section>

      {/* Intro */}
      <section className="max-w-4xl mx-auto px-6 pb-8">
        <p className="text-sm leading-relaxed text-black/80 mb-4">
          At CYC, we&apos;re building the next generation of community leaders through a diverse
          team of students from all majors, backgrounds, and experiences. Our program empowers
          individuals who want to make a difference through collaboration and innovation. Members
          gain professional skills in entrepreneurship, consulting, and business strategy while
          creating meaningful impact.
        </p>
        <p className="text-sm leading-relaxed text-black/80 mb-4">
          As part of the CYC community, you&apos;ll participate in client engagements, educational
          workshops, club meetings, corporate field trips, retreats, and social events.
        </p>
        <p className="text-sm leading-relaxed text-black/80">
          If you&apos;re passionate about having an impact and leading with purpose, join CYC!
        </p>
      </section>

      {/* Two photos */}
      <section className="max-w-4xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-2 gap-6">
        <Image
          src="/images/students-1.jpg"
          alt="CYC students"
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

      <hr className="max-w-5xl mx-auto border-navy/20" />

      {/* About Membership */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-serif text-2xl text-center uppercase tracking-wide mb-6">
          About Membership
        </h2>
        <p className="text-sm text-black/80 mb-4 text-center">
          CYC members collaborate directly with clients each quarter on strategic consulting
          projects. In addition to these engagements, we offer a variety of opportunities for
          professional growth and community building:
        </p>
        <ul className="max-w-xl mx-auto space-y-2">
          {MEMBERSHIP_BENEFITS.map((b) => (
            <li key={b} className="text-sm text-black/80 flex items-start gap-2">
              <span className="mt-1.5 w-1.5 h-1.5 bg-navy rounded-full flex-shrink-0" />
              {b}
            </li>
          ))}
        </ul>
      </section>

      <hr className="max-w-5xl mx-auto border-navy/20" />

      {/* Member Recruitment */}
      <section className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="font-serif text-2xl text-center uppercase tracking-wide mb-6">
          Member Recruitment
        </h2>
        <div className="text-sm text-black/80 space-y-4 text-center">
          <p>
            Recruitment for Fall of 2025 is now closed, but we are recruiting in the winter.
          </p>
          <p>We invite you to fill out our Early Interest Form!</p>
          <a
            href={GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-navy text-white text-xs px-8 py-3 uppercase tracking-wider hover:bg-navy-alt transition"
          >
            Interest Form
          </a>
          <p>
            We encourage all interested students to apply in the fall! CYC has no GPA, major, or
            prior experience requirements.
          </p>
          <p>
            As we grow intentionally, we remain committed to inclusivity, but we will maintain a
            highly selective process to foster a strong, dedicated community.
          </p>
          <p>
            CYC also offers a series of sessions that do not require membership, learn more about{" "}
            <Link href="/cycelevate" className="underline text-navy hover:text-navy-alt">
              CYC Elevate here
            </Link>
            !
          </p>
        </div>
      </section>
    </>
  );
}
