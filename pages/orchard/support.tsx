import Link from "next/link";
import { DocLayout, Mail } from "@/components/orchard/DocLayout";

export default function OrchardSupport() {
  return (
    <DocLayout
      title="Orchard support"
      description="Help and contact for Orchard, a calm daily puzzle for iPhone and iPad."
      path="/orchard/support"
    >
      <h1>Orchard support</h1>
      <p>Orchard is a calm daily puzzle: place one fruit in every row, column and region.</p>

      <h2>Contact</h2>
      <p>
        Email <Mail address="charlestenib@gmail.com" />, or use Settings › Contact in the app.
      </p>

      <h2>Questions</h2>

      <h3>Restore purchases</h3>
      <p>
        Open Settings › About › Restore purchase, or tap Restore purchase on the Pro screen. Use the same Apple Account you
        bought Pro with.
      </p>

      <h3>Lost progress</h3>
      <p>
        Signed in to iCloud, your progress syncs between your iPhone and iPad through your own private iCloud
        account, and comes back if you reinstall Orchard. Without iCloud it is stored on this device only, and
        deleting the app deletes it.
      </p>

      <h3>Reminders</h3>
      <p>
        Turn on Settings › Daily reminder and pick a time. If the switch turns itself off, allow notifications for
        Orchard in the iOS Settings app.
      </p>

      <h3>Sound and music</h3>
      <p>
        Use the Sounds and Music switches in Settings. Silent mode on your iPhone mutes both. Music stays quiet
        while another app plays audio.
      </p>

      <h2>Privacy</h2>
      <p>
        Read the <Link href="/orchard/privacy">Orchard privacy policy</Link>.
      </p>
    </DocLayout>
  );
}
