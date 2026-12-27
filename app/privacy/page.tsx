import type { Metadata } from "next";
import { EmailLink } from "@/components/email-link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Privacy — Steady Wins Technologies",
  description: "What steadywinstech.com collects when you visit or write to us, why, how long we keep it, and how to ask us to delete it.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <LegalPage title="Privacy">
      <h2>Who we are</h2>
      <p>This website, steadywinstech.com, is run by Steady Wins Technologies Corporation, Toronto, Ontario, Canada. Questions about privacy: <EmailLink className="underline underline-offset-4 hover:text-cobalt" />.</p>
      <h2>What this site collects</h2>
      <p>There are no accounts, forms, ads or cookies on this site. Two things happen when you visit:</p>
      <ul>
        <li><strong>Page requests.</strong> Our host, Cloudflare, handles your IP address, browser details and the page you asked for. This delivers the site, blocks attacks and lets us fix errors. Cloudflare keeps request logs for a limited time under its own privacy policy.</li>
        <li><strong>Visit counts.</strong> Cloudflare Web Analytics tells us how many people visit, which pages they open, which site they came from, their country, and their browser and device type. It uses no cookies and does not follow you to other sites.</li>
      </ul>
      <h2>If you email us</h2>
      <p>We get your email address and what you write. We use it to answer you. We keep it as long as we need to help you and to keep a record of what we said. Ask and we will delete it.</p>
      <h2>Our apps</h2>
      <p>This page covers this website. The privacy details for each app are on its App Store page. Egg Timer collects no data.</p>
      <h2>Who handles data for us</h2>
      <p>Cloudflare runs the site and passes on our email. Google hosts our inbox. They may process data outside Canada, including in the United States. We do not sell your data. We share it with others only when the law requires it.</p>
      <h2>Your choices</h2>
      <p>Ask us what we hold about you, ask us to correct it, or ask us to delete it. Write to <EmailLink className="underline underline-offset-4 hover:text-cobalt" />. We reply within 30 days. If you are not happy with our answer, you can complain to the Office of the Privacy Commissioner of Canada or the privacy regulator where you live.</p>
      <h2>Changes</h2>
      <p>When this page changes, we update the date at the top.</p>
    </LegalPage>
  );
}
