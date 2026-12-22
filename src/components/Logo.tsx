import Link from "next/link";
import { siteTagline } from "@/data/site";
import BrandMark from "./BrandMark";
import styles from "./Logo.module.scss";

export default function Logo() {
  return (
    <Link href="/" className={styles.logo}>
      <BrandMark className={styles.mark} />
      <span className={styles.text}>
        <span className={styles.name}>
          Golden<span className={styles.accent}>Rails</span>
        </span>
        <span className={styles.tagline}>{siteTagline}</span>
      </span>
    </Link>
  );
}
