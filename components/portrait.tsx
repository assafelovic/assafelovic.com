import Image from "next/image";
import { site } from "@/lib/data";

export function Portrait({ size }: { size: number }) {
  return (
    <Image
      src={site.portrait}
      alt={site.name}
      width={size}
      height={size}
      loading="eager"
      className="mb-6 rounded-full"
    />
  );
}
