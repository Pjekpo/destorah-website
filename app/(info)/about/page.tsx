import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Destorah Foods produces authentic Nigerian palm oil, cassava flour and fufu from our farm in Elelenwo, Port Harcourt.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <h1>About Destorah Foods</h1>
      <p>
        Destorah Foods brings authentic Nigerian food products straight from our
        farm in Elelenwo, Port Harcourt, to your table. We process our palm oil,
        cassava flour and cassava paste (fufu) fresh, with no additives or
        preservatives.
      </p>
      <h2>What we sell</h2>
      <ul>
        <li>Red palm oil, freshly processed</li>
        <li>Cassava flour, sifted for a smooth texture</li>
        <li>Cassava paste (fufu)</li>
      </ul>
      <h2>Why customers choose us</h2>
      <ul>
        <li>Farm to table: we grow and process our own produce.</li>
        <li>Traditional taste, prepared the way it has always been made at home.</li>
        <li>Delivery to your door, wherever you are.</li>
      </ul>
      <p>
        <Link href="/#shop">Browse our products</Link> or{" "}
        <Link href="/contact">get in touch</Link> to place an order.
      </p>
    </>
  );
}
