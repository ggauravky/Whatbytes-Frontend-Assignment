import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";

export function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <Image
            src="/logo.svg"
            alt="Whatbytes logo"
            width={32}
            height={32}
            priority
          />
          <span className="text-lg font-semibold tracking-tight">
            Whatbytes
          </span>
        </Link>

        <nav aria-label="Main navigation">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-lg border border-border px-3.5 py-2 text-sm font-medium transition-colors hover:bg-muted"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span>Cart</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
