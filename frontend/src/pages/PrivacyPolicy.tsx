const sections = [
  {
    title: "1. Who We Are",
    body: [
      "BACT IT (Business Application & Communication Technology) is a technology solutions company headquartered in Dhaka, Bangladesh, with offices in Sydney, Australia and New York, USA. This Privacy Policy explains how we collect, use and protect your information when you use our website www.bactit.com or contact us through our website, email, Facebook Messenger, Instagram, WhatsApp or Telegram.",
    ],
  },
  {
    title: "2. Information We Collect",
    body: [
      "When you contact us or chat with our assistant, we may collect your name, email address, phone number, company name, the service or training you are interested in, and the content of your messages.",
      "When you visit our website, we may automatically collect basic technical information such as your browser type, device, pages visited and approximate location, to help us improve the website.",
    ],
  },
  {
    title: "3. How We Use Your Information",
    body: [
      "We use your information to respond to your enquiries, provide quotes and information about our services and training, follow up on your requests, improve our services, and keep records of customer communication.",
      "We do not sell your personal information to anyone.",
    ],
  },
  {
    title: "4. Messaging Channels and AI Assistant",
    body: [
      "We use an automated AI assistant to reply to messages on channels such as WhatsApp, Facebook Messenger, Instagram and Telegram. Messages you send may be processed by the assistant to understand your request and reply to you.",
      "Contact details you share in these conversations may be saved in our lead records so that our team can contact you.",
    ],
  },
  {
    title: "5. Third-Party Services",
    body: [
      "To operate our services we use trusted third-party providers, including Meta (WhatsApp, Facebook Messenger and Instagram), Telegram, Google (Gmail, Google Sheets and Google Gemini AI) and our website hosting provider. These providers process data only as needed to deliver their services and under their own privacy policies.",
    ],
  },
  {
    title: "6. Data Storage and Security",
    body: [
      "We take reasonable technical and organizational measures to protect your information from unauthorized access, loss or misuse. We keep your information only as long as needed for the purposes described in this policy or as required by law.",
    ],
  },
  {
    title: "7. Your Rights and Data Deletion",
    body: [
      "You can ask us to access, correct or delete the personal information we hold about you at any time.",
      "To request deletion of your data, including data shared through WhatsApp, Facebook Messenger, Instagram or Telegram, email us at info@bactit.com with the subject \"Data Deletion Request\" and include the name, email or phone number you used. We will delete your data within 30 days and confirm by email.",
    ],
  },
  {
    title: "8. Children's Privacy",
    body: [
      "Our services are not directed to children under 13, and we do not knowingly collect personal information from them.",
    ],
  },
  {
    title: "9. Changes to This Policy",
    body: [
      "We may update this Privacy Policy from time to time. The latest version will always be available on this page with the updated date.",
    ],
  },
  {
    title: "10. Contact Us",
    body: [
      "If you have any questions about this Privacy Policy, please contact us at info@bactit.com or +880 1990-937354, or visit www.bactit.com/contact.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-16">
      <h1 className="mb-2 text-4xl font-bold">Privacy Policy</h1>
      <p className="mb-10 text-sm opacity-70">Last updated: November 29, 2026</p>
      {sections.map((section) => (
        <section key={section.title} className="mb-8">
          <h2 className="mb-3 text-2xl font-semibold">{section.title}</h2>
          {section.body.map((text, i) => (
            <p key={i} className="mb-3 leading-relaxed">
              {text}
            </p>
          ))}
        </section>
      ))}
    </main>
  );
}