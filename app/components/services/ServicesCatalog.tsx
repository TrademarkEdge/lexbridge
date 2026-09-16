import ServiceCard from "./ServiceCard";
import { services, serviceCategories } from "@/app/Data/services";
import styles from "./ServicesCatalog.module.css";

export default function ServicesCatalog() {
  return (
    <div className={styles.catalog}>
      {serviceCategories.map((category) => {
        const categoryServices = services.filter(
          (service) => service.category === category
        );

        return (
          <section
            key={category}
            className={styles.category}
            id={category.toLowerCase().replaceAll(" ", "-")}
          >
            <div className={styles.categoryHeader}>
              <h2 className={styles.categoryTitle}>
                {category}
              </h2>

              <div className={styles.categoryAccent} />
            </div>

            <div className={styles.serviceGrid}>
              {categoryServices.map((service) => (
                <ServiceCard
                  key={service.slug}
                  service={service}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}