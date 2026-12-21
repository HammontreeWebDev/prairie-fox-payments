import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms of Use",
  description: `The terms that apply when you use the ${siteConfig.name} website.`,
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      label="Legal"
      title="Terms of Use"
      updated="December 21, 2026"
      intro="The ground rules for using this website."
    >
      <p>
        These Terms of Use apply to your use of prairiefoxpayments.com (the
        &ldquo;Site&rdquo;), operated by {siteConfig.name} (&ldquo;Prairie
        Fox,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;). By using the Site, you
        agree to these terms. If you don&apos;t agree, please don&apos;t use
        the Site.
      </p>

      <h2>Information only</h2>
      <p>
        Content on the Site is general information about payment processing,
        point-of-sale technology, pricing models, and related business
        services. It is not financial, legal, tax, or accounting advice, and
        it is not a quote or a promise of any particular rate, savings, or
        result. Your actual terms depend on your business and on the
        agreements you sign with the providers involved.
      </p>

      <h2>Funding is not an offer of credit</h2>
      <p>
        Nothing on the Site is an offer or commitment to lend or to provide
        funding. Prairie Fox is not a lender and does not make credit
        decisions. Merchant cash advances, term loans, SBA loans, lines of
        credit, and similar products are provided by third-party financial partners and are
        subject to eligibility, underwriting, and approval by those partners.
        A merchant cash advance is not a loan. Costs, terms, and repayment are
        set by the provider in its own agreement.
      </p>

      <h2>Pricing programs</h2>
      <p>
        Traditional, Cash Discount / Dual Pricing, and Compliant Surcharge
        programs are subject to card-brand rules, processor requirements, and
        applicable federal and state law. Any rates, effective-rate figures,
        or average-savings figures on the Site are examples, not guarantees, and should be confirmed with
        your processor. You are responsible for following the rules that apply
        to the program you choose, including required signage and
        disclosures.
      </p>

      <h2>Third-party products and trademarks</h2>
      <p>
        The Site may mention products, platforms, and hardware made by other
        companies. Those names and marks belong to their owners. Mentioning
        them does not mean those companies sponsor or endorse Prairie Fox.
        Third-party products and services are governed by the provider&apos;s
        own terms.
      </p>

      <h2>Contacting us</h2>
      <p>
        Sending us a message through the Site does not create a client,
        advisory, or other business relationship. Please don&apos;t send full
        card numbers, bank account numbers, or other highly sensitive data
        through the contact form. See our{" "}
        <Link href="/privacy">Privacy Policy</Link> for how we handle what you
        send.
      </p>

      <h2>Our content</h2>
      <p>
        The Site&apos;s text, design, logos, and images belong to Prairie Fox
        or are used with permission. You may view and share pages for personal
        or internal business use. Please don&apos;t copy, republish, or use
        them commercially without written permission.
      </p>

      <h2>Using the Site</h2>
      <p>
        Please don&apos;t misuse the Site, including by trying to disrupt it,
        access it without authorization, submit false information, or send
        spam through the contact form.
      </p>

      <h2>Disclaimer</h2>
      <p>
        We work to keep the Site accurate and available, but it is provided
        &ldquo;as is&rdquo; and &ldquo;as available,&rdquo; without warranties
        of any kind, to the fullest extent permitted by law.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Prairie Fox is not liable for
        indirect, incidental, or consequential damages arising from your use
        of the Site or reliance on its content.
      </p>

      <h2>Governing law</h2>
      <p>
        These terms are governed by the laws of the State of Texas, without
        regard to conflict-of-law rules.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The &ldquo;Last
        updated&rdquo; date above shows when they last changed.
      </p>

      <h2>Contact us</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call{" "}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
      </p>
    </LegalPage>
  );
}
