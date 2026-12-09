import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" lede="Last updated November 26, 2024." />
      <article className="band prose">
      <p>
        Aquatron Irrigation is committed to safeguarding the privacy of our customers. We want to assure you that we do not share your personal information with third parties. This privacy policy outlines how we collect, use, and protect the information you provide to us.
      </p>
      <h2>Information Collection:</h2>
      <p>
        We collect only the information necessary to provide and improve our services. This may include name, email address, etc. We do not sell, rent, or share this information with any third parties.
      </p>
      <h2>How We Use Your Information:</h2>
      <p>
        The information collected is used solely for communicating with the intended party. We do not share your information with external parties for marketing or any other purposes.
      </p>
      <h2>Your Choices:</h2>
      <p>
        You have the right to access, correct, or delete your information. If you have any concerns or questions about your data, please contact us at 770-664-0763.
      </p>
      <h2>Policy Changes:</h2>
      <p>
        We may update our privacy policy from time to time. Any changes will be communicated to you, and your continued use of our services implies your acceptance of the updated policy. By using our services, you agree to the terms outlined in this privacy policy.
      </p>
      <p>
        No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.
      </p>
      </article>
    </>
  );
}
