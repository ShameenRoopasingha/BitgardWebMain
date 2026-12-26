import React from "react";
import { getActiveProducts, getActiveServices, parseStringList } from "@/lib/db";
import {
  SolutionsClient,
  type SolutionProductItem,
  type SolutionServiceItem,
} from "./SolutionsClient";

export const revalidate = 60;

export default async function SolutionsPage() {
  const [dbServices, dbProducts] = await Promise.all([
    getActiveServices(),
    getActiveProducts(),
  ]);

  const services: SolutionServiceItem[] = dbServices.map((s) => ({
    id: s.id,
    name: s.name,
    slug: s.slug,
    description: s.description,
    features: parseStringList(s.features),
    icon: s.icon,
  }));

  const products: SolutionProductItem[] = dbProducts.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    tagline: p.tagline,
    description: p.description,
    features: parseStringList(p.features),
  }));

  return <SolutionsClient services={services} products={products} />;
}
