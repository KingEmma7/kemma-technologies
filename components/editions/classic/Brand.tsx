import Image from "next/image";
import Link from "next/link";
import { getEdition } from "@/lib/editions";
import styles from "./classic.module.css";

export function Brand() {
  return (
    <Link href={getEdition("classic").href} className={styles.brand} aria-label="Kemma Technologies Classic home">
      <span className={styles.brandLockup} aria-hidden="true">
        <Image
          src="/design/kemma-original.png"
          width={581}
          height={467}
          alt=""
          sizes="108px"
        />
        <Image
          className={styles.brandLightWordmark}
          src="/design/kemma-graphite.png"
          width={581}
          height={467}
          alt=""
          sizes="108px"
        />
      </span>
    </Link>
  );
}
