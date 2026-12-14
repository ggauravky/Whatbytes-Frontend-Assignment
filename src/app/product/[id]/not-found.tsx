import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-100 bg-white p-8 text-center shadow-sm">
      <h1 className="text-xl font-bold text-[#1C4166]">Product not found</h1>
      <p className="mt-2 text-sm text-slate-500">
        The product you are looking for does not exist or may have been removed.
      </p>
      <Link
        href="/"
        className="mt-5 inline-block rounded-lg bg-[#0758A8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#054A8F]"
      >
        Back to Products
      </Link>
    </div>
  );
}
