import Image from "next/image";

export function Logo({ size = 44 }: { size?: number }) {
  return (
    <div
      className="relative overflow-hidden rounded-2xl border border-red-500/30 bg-gradient-to-br from-red-700 to-black shadow-glow"
      style={{ width: size, height: size }}
    >
      <Image
        src="/hiddenbuild-logo.jpeg"
        alt="HiddenBuild logo"
        fill
        className="object-cover"
        priority
      />
    </div>
  );
}
