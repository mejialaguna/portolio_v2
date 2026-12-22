import Image from 'next/image';

export function SectionTitle({ icon, title }: { icon: string; title: string }) {
  return (
    <h2 className="section-title">
      <Image
        src={`/art/${icon}.png`}
        width={35}
        height={33}
        alt=""
        unoptimized
      />
      {title}
    </h2>
  );
}
