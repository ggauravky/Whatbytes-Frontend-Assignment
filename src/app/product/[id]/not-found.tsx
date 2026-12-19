import Link from "next/link";

export default function ProductNotFound() {
  return (
    <div className="mx-auto max-w-md rounded-lg bg-[#F4F5F7] p-10 text-center">
      <h1 className="text-xl font-semibold text-[#14171A]">
        Product not found
      </h1>
      <p className="mt-2 text-sm text-[#5B6470]">
        This item is unavailable or the link may be out of date.
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-md bg-[#14171A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#272C32]"
      >
        Back to shop
      </Link>
    </div>
  );
}
