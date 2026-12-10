import Image from "next/image";

interface NamuHejoLogoProps {
  inverted?: boolean;
}

export function NamuHejoLogo({ inverted = false }: NamuHejoLogoProps) {
  return (
    <span
      className={
        inverted
          ? "inline-flex items-center rounded-2xl bg-white/95 px-4 py-2.5 shadow-sm"
          : "inline-flex items-center"
      }
    >
      <Image
        src="/images/brand/namu-hejo-logo.webp"
        alt="Namu Hejo Glamping Riverside"
        width={332}
        height={173}
        className={
          inverted
            ? "h-12 w-auto object-contain"
            : "h-9 w-auto object-contain sm:h-10 lg:h-11"
        }
      />
    </span>
  );
}
