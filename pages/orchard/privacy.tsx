import { DocLayout, Mail } from "@/components/orchard/DocLayout";

const EMAIL = "charlestenib@gmail.com";

// Text is docs/legal/privacy-policy.md in the Orchard repo, verbatim. Update both together.
export default function OrchardPrivacy() {
  return (
    <DocLayout
      title="Orchard privacy policy"
      description="Privacy policy for Orchard, the daily puzzle app for iPhone and iPad."
      path="/orchard/privacy"
    >
      <h1>Privacy policy</h1>
      <p>Last updated: December 7, 2026</p>
      <p>
        This privacy policy applies to the Orchard app for iPhone and iPad (the &quot;App&quot;), made by Charles
        Binet (the &quot;Developer&quot;). It explains what the App sends, why, and your choices.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>The App has no accounts. It never asks for your name, email address or phone number.</li>
        <li>
          Your boards, results, streak and settings are saved on your device and in your own private iCloud
          account, so they follow you to your other iPhone or iPad. The Developer can&apos;t see them.
        </li>
        <li>
          The App sends anonymous usage statistics to Google Firebase Analytics to help improve the game. They are
          not linked to you and are not used for advertising or to track you across other apps.
        </li>
        <li>Purchases are handled by Apple. The Developer receives no payment details.</li>
      </ul>

      <h2>What the App sends</h2>
      <p>
        <strong>Usage statistics.</strong> The App uses Google Firebase Analytics to count how the game is used:
        for example the app being opened, a board started or finished (difficulty, time, whether it was Perfect,
        clashes and hints used), the tutorial, streaks, and the purchase screen being shown or a purchase made.
        Firebase also records the app version, the operating system, your device model, a random app-instance ID
        created by Firebase, and an approximate region (country or city level) derived from your IP address. The
        App does not use the advertising identifier, does not ask to track you, and does not collect your precise
        location. This data is not linked to your identity and is not used for advertising.
      </p>
      <p>
        <strong>Progress sync.</strong> If you are signed in to iCloud, the App saves your progress (results,
        boards in play, streak, achievements and game settings) in your own private iCloud account, so it is the
        same on your iPhone and iPad. It is stored by Apple in your iCloud account and counts toward your iCloud
        storage. The Developer can&apos;t see it. You can turn it off for Orchard in iCloud settings on your device
        (Settings &gt; your name &gt; iCloud), and delete it there under Manage Storage. With it off, your progress
        stays on your device.
      </p>
      <p>
        <strong>Purchases.</strong> Pro is bought through the App Store. Apple handles the payment; the Developer
        sees only that a purchase was made, never your payment details or Apple Account.
      </p>
      <p>
        <strong>Game Center.</strong> If you are signed in to Game Center on your device, the App reports the
        achievements you earn to Apple&apos;s Game Center, so they appear there. Game Center is run by Apple under
        Apple&apos;s privacy policy (<a href="https://www.apple.com/legal/privacy/">https://www.apple.com/legal/privacy/</a>).
        The Developer does not receive your Game Center name or player ID, and the App sends nothing to Game Center
        if you are not signed in.
      </p>
      <p>
        <strong>Contact.</strong> If you send a message from the App&apos;s Contact screen, the App sends your
        message, the app version, your device model and its iOS version to the Developer through a messaging
        service (Telegram). Nothing is sent until you tap Send. The App adds no name, email address or other
        contact details, and the message is not linked to your identity. If you would like a reply, include a way
        to reach you in your message.
      </p>
      <p>
        <strong>Reminders.</strong> If you allow notifications, the daily reminder is scheduled on your device. No
        notification data leaves your device.
      </p>

      <h2>Third parties</h2>
      <p>
        The App uses two third-party services: Google Firebase Analytics (Google LLC), which processes the usage
        statistics above on the Developer&apos;s behalf, and Telegram, which carries Contact messages to the
        Developer. See Google&apos;s privacy policy at{" "}
        <a href="https://policies.google.com/privacy">https://policies.google.com/privacy</a> and Telegram&apos;s at{" "}
        <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>. Progress sync uses your own iCloud
        account with Apple, not a service of the Developer&apos;s; see Apple&apos;s privacy policy at{" "}
        <a href="https://www.apple.com/legal/privacy/">https://www.apple.com/legal/privacy/</a>.
      </p>
      <p>
        The Developer may disclose information if required by law, or when needed to protect their rights or your
        safety.
      </p>

      <h2>Your choices</h2>
      <p>
        You can stop all collection by uninstalling the App. You can turn off progress sync in iCloud settings. To
        ask for a message you sent from the App or by email to be deleted, write to <Mail address={EMAIL} />.
      </p>

      <h2>Data retention</h2>
      <p>
        Usage statistics are kept in Firebase for 2 months and then deleted. Messages you send from the App or by
        email are kept only as long as needed to read and act on them.
      </p>

      <h2>Children</h2>
      <p>
        The App is not directed at children under 13 and does not knowingly collect personal information from
        them. If you believe a child has sent personal information to the Developer, please write to{" "}
        <Mail address={EMAIL} /> and it will be deleted.
      </p>

      <h2>Security</h2>
      <p>The Developer takes reasonable care to protect the information the App processes.</p>

      <h2>Changes</h2>
      <p>This policy may change. The new version will be posted on this page with a new date.</p>
      <p>This policy is effective as of December 7, 2026.</p>

      <h2>Contact</h2>
      <p>
        Questions about privacy in the App: <Mail address={EMAIL} />.
      </p>
    </DocLayout>
  );
}
