import Image from "next/image";
import Link from "next/link";

export function BrandLogo({
  priority = false,
  onNavigate,
}: {
  priority?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link
      href="/"
      className="brand-logo"
      aria-label="Adapta Prime — página inicial"
      onClick={onNavigate}
    >
      <Image
        src="/brand/adapta-prime-symbol-mobile.png"
        alt=""
        width={46}
        height={46}
        priority={priority}
        unoptimized
      />
      <span>ADAPTA<b>PRIME</b></span>
    </Link>
  );
}
