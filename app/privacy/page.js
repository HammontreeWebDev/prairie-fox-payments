import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { siteConfig } from "@/lib/site-data";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses, and protects the information you share through this website.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      label="Legal"
      title="Privacy Policy"
      updated="December 21, 2026"
      intro="Plain English, and only what this website actually does with your information."
    >
      <p>
        This Privacy Policy explains how {siteConfig.name} (&ldquo;Prairie
        Fox,&rdquo; &ldquo;we,&rdquo; &ldquo;us&rdquo;) handles information
        collected through prairiefoxpayments.com (the &ldquo;Site&rdquo;) and
        when you contact us directly.
      </p>

      <h2>Information we collect</h2>
      <h3>Information you give us</h3>
      <p>
        When you use the <Link href="/contact">contact form</Link>, we collect
        the details you enter:
      </p>
      <ul>
        <li>Your name</li>
        <li>Business name (optional)</li>
        <li>Email address</li>
        <li>Phone number (optional)</li>
        <li>Your message and anything you choose to include in it</li>
      </ul>
      <p>
        If you call, text, or email us, or send us a processing statement or
        other documents, we receive whatever information you choose to share
        that way.
      </p>
      <h3>Information collected automatically</h3>
      <p>
        Like most websites, our hosting provider records basic technical
        information when pages are requested, such as IP address, browser
        type, device type, the page requested, and the date and time. These
        logs are used to keep the Site secure and running.
      </p>
      <p>
        The Site does not currently use analytics, advertising, or tracking
        cookies. If that changes, we will update this policy.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your message and answer your questions</li>
        <li>
          To evaluate your current payment setup, pricing, or statements when
          you ask us to
        </li>
        <li>
          To recommend, set up, and support solutions you decide to move
          forward with
        </li>
        <li>To keep the Site secure and prevent spam or abuse</li>
        <li>To meet legal, regulatory, and recordkeeping obligations</li>
      </ul>

      <h2>How contact-form submissions are handled</h2>
      <p>
        When you submit the contact form, your information is emailed to{" "}
        {siteConfig.founder} at {siteConfig.email} so he can reply to you
        personally. A copy may also be kept in the customer-management system
        or other service providers we use to receive and organize messages.
        The form only shows a success message after your submission has been
        received. To limit spam, the Site briefly keeps a count of recent
        submissions from each network address.
      </p>

      <h2>How we share information</h2>
      <p>
        <strong>We do not sell your personal information</strong>, and we do
        not share it for advertising. We share information only:
      </p>
      <ul>
        <li>
          With service providers that help us operate the Site and our
          business, such as website hosting, email, and form-delivery
          services, who may use it only to provide those services to us
        </li>
        <li>
          With payment processors, point-of-sale and software providers, or
          funding partners, but only when you ask us to explore or set up a
          solution with them
        </li>
        <li>
          When required by law, or to protect the rights, property, or safety
          of Prairie Fox, our clients, or others
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        We keep your information for as long as needed to respond to you,
        support an ongoing business relationship, and meet legal or
        recordkeeping requirements. You can ask us to delete it at any time,
        subject to those requirements.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us what information we have about you, ask us to correct
        or delete it, or ask us to stop contacting you. Email{" "}
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a> or call{" "}
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>.
      </p>

      <h2>Security</h2>
      <p>
        We use reasonable measures to protect the information you share with
        us. No website or method of transmission is completely secure, so
        please avoid sending full card numbers, bank account numbers, or other
        highly sensitive data through the contact form.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        The Site is intended for business owners and is not directed to
        children under 13. We do not knowingly collect information from
        children.
      </p>

      <h2>Links to other websites</h2>
      <p>
        The Site may link to websites run by others. Their privacy practices
        are governed by their own policies.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If we change this policy, we will post the updated version here and
        change the &ldquo;Last updated&rdquo; date above.
      </p>

      <h2>Contact us</h2>
      <p>
        {siteConfig.name}
        <br />
        {siteConfig.location}
        <br />
        <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
        <br />
        <a href={siteConfig.phoneHref}>{siteConfig.phone}</a>
      </p>
    </LegalPage>
  );
}
