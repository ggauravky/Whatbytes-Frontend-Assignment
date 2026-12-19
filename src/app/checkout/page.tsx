import type { Metadata } from "next";
import { CheckoutContent } from "@/components/CheckoutContent";

export const metadata: Metadata = {
  title: "Checkout",
};

export default function CheckoutPage() {
  return <CheckoutContent />;
}
