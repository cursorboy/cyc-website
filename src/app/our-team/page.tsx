import Image from "next/image";
import { TEAM_MEMBERS } from "@/lib/constants";
import TeamMemberCard from "@/components/TeamMemberCard";

export const metadata = { title: "Our Team | CYC UCSB" };

export default function OurTeam() {
  return (
    <>
      {/* Title */}
      <section className="text-center pt-16 pb-8 px-6">
        <h1 className="font-serif text-4xl uppercase tracking-wide">Our Team</h1>
      </section>

      {/* Intro + Team photo */}
      <section className="max-w-4xl mx-auto px-6 pb-16 flex flex-col md:flex-row gap-8 items-start">
        <p className="text-sm leading-relaxed text-black/80 md:max-w-sm">
          CYC empowers America&apos;s top undergraduate students to leverage their knowledge of
          business with their passion for service, developing outstanding leaders who move on to
          create impactful changes in their professional careers.
        </p>
        <Image
          src="/images/team-group.jpg"
          alt="CYC Executive Team"
          width={464}
          height={346}
          className="object-cover"
        />
      </section>

      {/* Divider */}
      <hr className="max-w-5xl mx-auto border-navy/20" />

      {/* Executive Board */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        <h2 className="font-serif text-2xl text-center uppercase tracking-wide mb-12">
          Executive Board
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {TEAM_MEMBERS.map((member) => (
            <TeamMemberCard key={member.name} {...member} />
          ))}
        </div>
      </section>
    </>
  );
}
