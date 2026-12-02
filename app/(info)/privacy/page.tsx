import type { Metadata } from "next";
import Link from "next/link";
import { SITE, fullAddress } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Destorah Foods collects, uses and protects your personal data under the Nigeria Data Protection Act 2023.",
  alternates: { canonical: "/privacy" },
};

const LAST_UPDATED = "2 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy Policy</h1>
      <p>Last updated: {LAST_UPDATED}</p>
      <p>
        {SITE.name} (&quot;we&quot;, &quot;us&quot;) respects your privacy. This policy explains
        how we handle your personal data in line with the Nigeria Data
        Protection Act 2023 (NDPA) and the regulations of the Nigeria Data
        Protection Commission (NDPC).
      </p>

      <h2>Who we are</h2>
      <p>
        {SITE.name}, {fullAddress}.
        {SITE.rcNumber && <> CAC registration number RC {SITE.rcNumber}.</>}{" "}
        Contact us about privacy through our <Link href="/contact">contact page</Link>
        {SITE.email && (
          <>
            {" "}or at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </>
        )}
        .
      </p>

      <h2>What data we collect</h2>
      <ul>
        <li>Order details you send us: products, quantities, name, phone number and delivery address.</li>
        <li>Messages you send us by WhatsApp, phone or email.</li>
        <li>
          Anonymous usage statistics (pages visited, device type, country). We use
          Vercel Web Analytics, which does not use cookies or identify you personally.
        </li>
      </ul>
      <p>
        Your cart is stored only in your own browser (local storage) until you
        send us your order.
      </p>

      <h2>Why we use it</h2>
      <ul>
        <li>To process, deliver and support your order (performance of a contract).</li>
        <li>To reply to your enquiries (legitimate interest).</li>
        <li>To improve our website (legitimate interest, using anonymous data only).</li>
        <li>To meet our legal and tax obligations (legal obligation).</li>
      </ul>
      <p>We do not sell your personal data.</p>

      <h2>Who we share it with</h2>
      <p>
        Only with service providers who help us run the business, such as
        delivery partners, our website host (Vercel) and messaging services
        (WhatsApp). Some of these providers may process data outside Nigeria;
        where they do, we rely on the safeguards permitted under the NDPA.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep order records for as long as needed to fulfil the order and to
        meet accounting and tax requirements, then delete them.
      </p>

      <h2>Your rights</h2>
      <p>Under the NDPA you have the right to:</p>
      <ul>
        <li>access the personal data we hold about you;</li>
        <li>ask us to correct or delete it;</li>
        <li>object to or restrict how we use it;</li>
        <li>withdraw consent at any time where we rely on consent;</li>
        <li>receive your data in a portable format.</li>
      </ul>
      <p>
        To use any of these rights, <Link href="/contact">contact us</Link>. If you
        are not satisfied with our response, you may complain to the Nigeria
        Data Protection Commission (ndpc.gov.ng).
      </p>

      <h2>Changes</h2>
      <p>We may update this policy. The date at the top shows when it last changed.</p>
    </>
  );
}
