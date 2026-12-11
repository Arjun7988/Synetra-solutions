import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { EmailLink, Labelled, LegalBody, LegalContact, LegalHeading, LegalList, P } from '@/components/Legal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${site.name} collects, uses, stores and safeguards your personal information, including messaging data, and how to opt out.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero title="Privacy Policy" crumbs={[{ label: 'Privacy Policy' }]} />
      <LegalBody>
        <P className="mt-6">
          At {site.name}, we respect your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, store, and safeguard the information you provide when you visit our website, contact us, or participate in our communications and programs.
        </P>

        <LegalHeading>Information We Collect</LegalHeading>
        <P>We may collect the following types of information:</P>
        <LegalList
          items={[
            <Labelled key="c" label="Contact Information">such as your name, phone number, email address, and mailing address.</Labelled>,
            <Labelled key="m" label="Messaging Data">such as your mobile phone number, message content, and messaging preferences.</Labelled>,
            <Labelled key="p" label="Program Data">information related to your participation in our events, outreach, or other programs.</Labelled>,
            <Labelled key="w" label="Website Usage Data">such as IP address, browser type, and pages visited, collected through cookies or similar technologies.</Labelled>,
          ]}
        />

        <LegalHeading>How We Use Your Information</LegalHeading>
        <P>We use the information we collect to:</P>
        <LegalList
          items={[
            'Manage and track participation in our programs and communications',
            'Send service updates, alerts, and promotional communications',
            'Conduct analytics to improve our services and website',
            'Respond to inquiries and customer service requests',
            'Comply with applicable legal and regulatory requirements',
          ]}
        />

        <LegalHeading>How We Share Your Information</LegalHeading>
        <P>We may share your information with:</P>
        <LegalList
          items={[
            'Authorized service providers and carriers, solely for registration and operational purposes.',
            'Law enforcement or government authorities, when required by law or to protect our rights and comply with legal obligations.',
          ]}
        />

        <P className="mt-8 font-semibold text-synetra-navy">Important:</P>
        {/* 10DLC-ORIGINAL: Mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties. */}
        <P className="mt-2">
          Mobile information will not be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
        </P>

        <LegalHeading>Your Choices and Opting Out</LegalHeading>
        <LegalList
          items={[
            // 10DLC: new first bullet (added; nothing removed)
            'If you wish to be removed from receiving future communications, you can opt out by texting STOP or QUIT.',
            'You may opt out of receiving communications from us at any time.',
            'To stop receiving text messages, reply STOP or QUIT to any message.',
            <>For other communications, email us at <EmailLink /> or use the contact form on our website to update your preferences or request removal from our database.</>,
          ]}
        />

        <LegalHeading>Data Security</LegalHeading>
        <P>
          We use industry-standard security measures to protect your information against unauthorized access, disclosure, alteration, or destruction. However, no method of transmission over the Internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.
        </P>

        <LegalHeading>Changes to This Policy</LegalHeading>
        <LegalList
          items={[
            'We may update this Privacy Policy from time to time. Any changes will be posted on this page.',
            'We encourage you to review this page periodically for any changes.',
          ]}
        />

        <LegalHeading>Contact Us</LegalHeading>
        <P>If you have any questions about this Privacy Policy or your personal information, please contact us:</P>
        <LegalContact />
      </LegalBody>
    </>
  );
}
