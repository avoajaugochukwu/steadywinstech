import type { Metadata } from "next";
import { EmailLink } from "@/components/email-link";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = {
  title: "Terms — Steady Wins Technologies",
  description: "The terms for using steadywinstech.com, the website of Steady Wins Technologies Corporation in Toronto, Canada.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <LegalPage title="Terms">
      <h2>About these terms</h2>
      <p>These terms cover this website, steadywinstech.com. It is run by Steady Wins Technologies Corporation, Toronto, Ontario, Canada. By using the site, you agree to them.</p>
      <h2>Our apps</h2>
      <p>You get our apps from the App Store. Apple’s standard license agreement covers your use of an app, unless the app’s store page shows different terms.</p>
      <h2>Using the site</h2>
      <p>Use the site lawfully. Do not try to break it, overload it or get around its security.</p>
      <h2>Our content</h2>
      <p>The words, design, names and logos on this site belong to Steady Wins Technologies Corporation. You are welcome to link to us. Ask before you copy more than a short quote.</p>
      <h2>Links</h2>
      <p>The site links to the App Store. Apple runs it under its own terms and privacy policy.</p>
      <h2>Our responsibility</h2>
      <p>We provide this website as is, with no warranty. To the extent the law allows, we are not liable for loss or indirect damage from using the site.</p>
      <h2>Law</h2>
      <p>These terms are governed by the laws of the Province of Ontario and the federal laws of Canada that apply there. Disputes go to the courts of Ontario. This does not take away any consumer rights the law where you live gives you.</p>
      <h2>Changes</h2>
      <p>When these terms change, we update the date at the top.</p>
      <h2>Contact</h2>
      <p><EmailLink className="underline underline-offset-4 hover:text-cobalt" /></p>
    </LegalPage>
  );
}
