// import { categories } from "@/app/Data/categories";

// // Find service using its slug
// export function findService(serviceId: string) {
//   for (const category of categories) {
//     if (category.slug === serviceId) {
//       return category;
//     }
//   }

//   return null;
// }

// // Convert price into subunits (x100)
// export function priceToSubunit(price: unknown): number | null {
//   if (price === null || price === undefined || price === "") {
//     return null;
//   }

//   const amount = Number(
//     String(price).replace(/[^0-9.]/g, "")
//   );

//   if (!Number.isFinite(amount) || amount <= 0) {
//     return null;
//   }

//   return Math.round(amount * 100);
// }

import { categories } from "@/app/Data/categories";
import { services } from "@/app/Data/services";

// Find service using its slug
export function findService(serviceId: string) {
  // 1) Pehle categories mein dhoondein (purana tareeqa)
  for (const category of categories) {
    if (category.slug === serviceId) {
      return category;
    }
  }

  // 2) Agar wahan na mile to services mein dhoondein
  //    (recommendation-letters, rfe-noid, evaluations, etc.)
  for (const service of services) {
    if (service.slug === serviceId) {
      return service;
    }
  }

  return null;
}

// Convert price into subunits (x100)
export function priceToSubunit(price: unknown): number | null {
  if (price === null || price === undefined || price === "") {
    return null;
  }

  const amount = Number(
    String(price).replace(/[^0-9.]/g, "")
  );

  if (!Number.isFinite(amount) || amount <= 0) {
    return null;
  }

  return Math.round(amount * 100);
}