import type { Metadata } from "next";
import { metaFor } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProduct } from "@/content/products";
import { ProductPageTemplate } from "@/components/shared/ProductPageTemplate";

const product = getProduct("sarkari-quest");

export const metadata: Metadata = metaFor("/products/sarkari-quest");

export default function Page() {
  if (!product) notFound();
  return <ProductPageTemplate product={product} />;
}
