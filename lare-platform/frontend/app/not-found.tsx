import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404 — Not found"
      title="This page doesn't exist."
      intro={
        <>
          It may have moved, or the link may be wrong. The search dialog
          (&#8984;K) covers everything on the site, or start from one of these.
        </>
      }
      actions={
        <>
          <Link href="/" className="btn-primary">
            Home
          </Link>
          <Link href="/cloud-solutions/services" className="btn-secondary">
            Services
          </Link>
          <Link href="/products" className="btn-secondary">
            Products
          </Link>
          <Link href="/contact" className="btn-secondary">
            Contact
          </Link>
        </>
      }
    />
  );
}
