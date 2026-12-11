import type { Metadata } from 'next';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import { EmailLink, Labelled, LegalBody, LegalContact, LegalHeading, LegalList, P, PhoneLink, linkClass } from '@/components/Legal';
import { site } from '@/data/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `The terms that govern your use of the ${site.name} website and services, including SMS/text messaging terms.`,
};

const PrivacyLink = () => <Link href="/privacy-policy/" className={linkClass}>Privacy Policy</Link>;

export default function TermsOfServicePage() {
  return (
    <>
      <PageHero title="Terms of Service" crumbs={[{ label: 'Terms of Service' }]} />
      <LegalBody>
        <LegalHeading>1. Use of Website and Services</LegalHeading>
        <P>By accessing or using this website, you agree to:</P>
        <LegalList
          items={[
            'Use the website and our services only for lawful purposes.',
            'Provide accurate and complete information when requested.',
            'Comply with all applicable laws and regulations and respect the rights of third parties.',
          ]}
        />
        <P className="mt-6">You agree not to:</P>
        <LegalList
          items={[
            'Engage in any unlawful, fraudulent, or malicious activity.',
            'Attempt to interfere with the security, integrity, or functionality of the website.',
            'Use the website to send spam or distribute viruses or other harmful content.',
            'Copy, modify, or distribute any part of the website without our prior written permission.',
          ]}
        />
        <P className="mt-6">We reserve the right to suspend or restrict your access to the website if you violate these Terms.</P>

        <LegalHeading>2. Intellectual Property</LegalHeading>
        <P>
          All content on this website, including text, images, logos, and graphics, is the property of {site.name} or its licensors and is protected by U.S. and international intellectual property laws. Any unauthorized use is strictly prohibited.
        </P>

        <LegalHeading>3. Limitation of Liability</LegalHeading>
        <P>To the fullest extent permitted by law, {site.name} is not liable for:</P>
        <LegalList
          items={[
            'Any direct, indirect, incidental, or consequential damages arising from your use of our website or services.',
            'Errors, omissions, or delays in the operation or transmission of information.',
            'Unauthorized access to or alteration of your transmissions or data.',
          ]}
        />
        <P className="mt-6">Your use of the website is at your sole risk.</P>

        <LegalHeading>4. SMS/Text Messaging Terms</LegalHeading>
        {/* 10DLC: new paragraph (added; nothing removed) */}
        <P>By providing your phone number, you agree to receive a text message from {site.name}. Message and data rates may apply. Message frequency varies. To stop receiving messages, reply 'STOP' at any time. For more information, reply 'HELP'.</P>
        <P>By providing your mobile phone number, you agree to receive text messages from {site.name}.</P>
        <LegalList
          items={[
            <Labelled key="t" label="Message Types">Messages may include service updates, alerts, event reminders, and promotional offers.</Labelled>,
            <Labelled key="f" label="Message Frequency">Message frequency varies based on your interactions with us and our program activity.</Labelled>,
            <Labelled key="r" label="Message and Data Rates">Message and data rates may apply depending on your mobile carrier and plan.</Labelled>,
            <Labelled key="o" label="Opting Out">You can opt out of text messages at any time by replying STOP.</Labelled>,
            <Labelled key="h" label="Help">For help, reply HELP or contact us at <EmailLink /> or <PhoneLink />.</Labelled>,
            <Labelled key="p" label="Privacy">Your mobile information will not be shared with third parties or affiliates for marketing or promotional purposes. For more details, please review our <PrivacyLink />.</Labelled>,
          ]}
        />

        <LegalHeading>5. Privacy Policy</LegalHeading>
        <P>
          Your use of this website is also governed by our <PrivacyLink />, which explains how we collect, use, and protect your information.
        </P>

        <LegalHeading>6. Changes to These Terms</LegalHeading>
        <P>
          We may modify these Terms at any time. Updates will be posted on this page, and your continued use of the website after any changes constitutes your acceptance of the revised Terms.
        </P>

        <LegalHeading>Contact Us</LegalHeading>
        <LegalContact />
      </LegalBody>
    </>
  );
}
