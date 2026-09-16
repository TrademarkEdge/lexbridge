import Link from "next/link";
import type { Service } from "@/app/Data/services";
import styles from "./ServiceCard.module.css";

type Props = {
  service: Service;
};

export default function ServiceCard({ service }: Props) {
  return (
    <article className={styles.card}>
      <div>
        <span className={styles.category}>
          {service.category}
        </span>
      </div>

      <h3 className={styles.title}>
        {service.title}
      </h3>

      <p className={styles.subtitle}>
        {service.subtitle}
      </p>

      <div className={styles.priceWrapper}>
        <p className={styles.priceLabel}>
          Starting price
        </p>

        <p className={styles.price}>
          {service.price}
        </p>
      </div>

      <p className={styles.description}>
        {service.description}
      </p>

      <div className={styles.actions}>
        <Link
          href={`/services/detail/${service.slug}`}
          className={styles.primaryButton}
        >
          Learn More →
        </Link>
      </div>
    </article>
  );
}