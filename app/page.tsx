import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/chars.svg"
          alt="All characters logo"
          width={600}
          height={400}
          priority
        />
        <div className={styles.ctas}>
          <Link href="/people" className={styles.primary}>
            Explore Characters
          </Link>
        </div>
      </main>
    </div>
  );
}
