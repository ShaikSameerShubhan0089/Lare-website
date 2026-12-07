import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-grid flex min-h-[70vh] flex-col justify-center py-24">
      <p className="section-index mb-6">404 — Not found</p>
      <h1 className="text-display-2 max-w-headline">
        This page doesn&apos;t exist.
      </h1>
      <p className="lead mt-6">
        It may have moved, or the link may be wrong. The search dialog
        (&#8984;K) covers everything on the site, or start from one of these.
      </p>

      <div className="mt-10 flex flex-wrap gap-3">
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
      </div>
    </div>
  );
}
