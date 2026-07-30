import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct } from "@/content/products";
import { ProductPageTemplate } from "@/components/shared/ProductPageTemplate";

const product = getProduct("vidya-verse");

export const metadata: Metadata = {
  title: product?.name,
  description: product?.intro,
  alternates: { canonical: "/products/vidya-verse" },
};

export default function Page() {
  if (!product) notFound();
  return <ProductPageTemplate product={product} />;
}
