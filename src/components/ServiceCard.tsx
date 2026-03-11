interface Props {
  name: string;
  items: string[];
}

export default function ServiceCard({ name, items }: Props) {
  return (
    <div className="bg-light-gray p-6 rounded text-center">
      <h3 className="font-bold text-lg mb-3">{name}</h3>
      <ul className="text-sm text-black/70 space-y-1">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
