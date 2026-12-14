import Link from "next/link";

export default function HomePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Storefront</h1>
      <p className="text-sm text-gray-600">
        Project initialized. Product listing and filtering features will be
        implemented here.
      </p>
      <div className="flex gap-4 text-sm">
        <Link
          href="/product/1"
          className="text-primary underline-offset-4 hover:underline"
        >
          Sample Product Route
        </Link>
        <Link
          href="/cart"
          className="text-primary underline-offset-4 hover:underline"
        >
          Cart Route
        </Link>
      </div>
    </section>
  );
}
