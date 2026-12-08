import type { Metadata } from "next";
import { pageMeta } from "@/lib/metadata";
import { notFound } from "next/navigation";
import { getProduct } from "@/content/products";
import { ProductPageTemplate } from "@/components/shared/ProductPageTemplate";

const product = getProduct("sarkari-quest");

export const metadata: Metadata = pageMeta({
  title: product?.name,
  description:
    product?.intro,
  path: "/products/sarkari-quest",
});

export default function Page() {
  if (!product) notFound();
  return <ProductPageTemplate product={product} />;
}
