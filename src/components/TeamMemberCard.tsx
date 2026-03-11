import Image from "next/image";

interface Props {
  name: string;
  title: string;
  photo: string;
  description: string;
}

export default function TeamMemberCard({ name, title, photo, description }: Props) {
  return (
    <div className="flex gap-6">
      <Image
        src={photo}
        alt={name}
        width={160}
        height={138}
        className="object-cover flex-shrink-0"
      />
      <div>
        <h3 className="font-bold uppercase tracking-wide text-sm">{name}</h3>
        <p className="text-sm font-semibold text-black/70 mb-2">{title}</p>
        <p className="text-sm text-black/80 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
