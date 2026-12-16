import Image from "next/image";

export function MPLogo({ className = "size-10" }: { className?: string }) {
  return (
    <Image src="/icon.svg" alt="" width={96} height={96} unoptimized
      className={className} />
  );
}

export function MPLandscapeLogo() {
  return (
    <span role="img" aria-label="Mayank Pandey" className="landscape-logo block w-[min(53vw,195px)] sm:w-[225px] max-w-full">
      <Image src="/mayank-pandey.svg" alt="" width={456} height={68} unoptimized loading="eager" className="h-auto w-full" />
      <Image src="/mayank-pandey-dark.svg" alt="" width={456} height={68} unoptimized loading="eager" className="h-auto w-full" />
    </span>
  );
}
