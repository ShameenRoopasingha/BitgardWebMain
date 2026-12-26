import React from "react";
import { getActiveProducts, parsePricingTiers, parseStringList } from "@/lib/db";
import {
  ProductsOverviewClient,
  type ProductViewItem,
} from "./ProductsOverviewClient";

export const revalidate = 60;

export default async function ProductsOverviewPage() {
  const dbProducts = await getActiveProducts();

  const products: ProductViewItem[] = dbProducts.map((product) => ({
    id: product.id,
    name: product.name,
    slug: product.slug,
    tagline: product.tagline,
    description: product.description,
    features: parseStringList(product.features),
    icon: product.icon,
    image: product.image,
    demoUrl: product.demoUrl,
    pricingTiers: parsePricingTiers(product.pricingTiers),
  }));

  return <ProductsOverviewClient products={products} />;
}
