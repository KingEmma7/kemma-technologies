import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Kemma Technologies home">
      <span className="brand-mark">
        <Image src="/design/kemma-original.png" width={581} height={467} alt="" sizes="80px" />
      </span>
      <span className="brand-name">
        Kemma
        <span>Technologies</span>
      </span>
    </Link>
  );
}
