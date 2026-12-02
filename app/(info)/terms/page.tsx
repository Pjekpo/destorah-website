import type { Metadata } from "next";
import Link from "next/link";
import { SITE, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms for ordering from Destorah Foods, including prices, delivery, returns and refunds.",
  alternates: { canonical: "/terms" },
};

const LAST_UPDATED = "2 December 2026";

export default function TermsPage() {
  return (
    <>
      <h1>Terms and Conditions</h1>
      <p>Last updated: {LAST_UPDATED}</p>
      <p>
        These terms apply when you order from {SITE.name}, {fullAddress}
        {SITE.rcNumber && <> (RC {SITE.rcNumber})</>}. By placing an order you
        agree to them. Nothing in these terms limits your rights under the
        Federal Competition and Consumer Protection Act 2018.
      </p>

      <h2>Orders</h2>
      <p>
        When you check out, your order is sent to us for confirmation. A contract
        is formed only when we confirm your order, the total price and the
        delivery details with you. We may decline an order, for example if an
        item is out of stock.
      </p>

      <h2>Prices and payment</h2>
      <p>
        Prices are shown in Nigerian Naira (₦). Delivery charges are confirmed
        with you before you pay. We will tell you how to pay when we confirm
        your order.
      </p>

      <h2>Delivery</h2>
      <p>
        We deliver to the address you give us. Delivery times depend on your
        location and are confirmed with your order. Please check your order when
        it arrives.
      </p>

      <h2>Returns and refunds</h2>
      <p>
        Our products are food items, so we cannot accept returns of opened or
        used products unless they are faulty. If your order arrives damaged,
        incorrect or not fit for consumption, <Link href="/contact">contact us</Link>{" "}
        promptly with your order details and a photo. We will replace the item
        or refund you.
      </p>

      <h2>Product information</h2>
      <p>
        We describe our products as accurately as we can. Natural products may
        vary slightly in colour and texture from the photos.
      </p>

      <h2>Liability</h2>
      <p>
        We are responsible for losses that are a foreseeable result of our
        breaking these terms. We are not responsible for losses that were not
        foreseeable or that are caused by events outside our control.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the Federal Republic of Nigeria.
        Disputes will be handled by the courts of Rivers State, unless the law
        gives you the right to bring a claim elsewhere.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? <Link href="/contact">Contact us</Link>.
      </p>
    </>
  );
}
