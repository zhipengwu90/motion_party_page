import { site } from "../site";

export const metadata = { title: "Privacy Policy" };

export default function Privacy() {
  return (
    <article className="policy">
      <h1>Privacy Policy</h1>
      <p className="muted">Last updated {site.updated}</p>

      <p className="lead">
        {site.app} is made for children and their families. We don't collect, store or sell any personal
        information. There are no accounts, no ads, no analytics and no third-party tracking.
      </p>

      <h2>The camera</h2>
      <p>
        Motion games use the front camera to see how players move. The camera image is analyzed on the device, in
        real time, and is never saved, uploaded or sent anywhere by the app. If you don't allow camera access, games
        that support touch can still be played with a finger.
      </p>

      <h2>Round videos</h2>
      <p>
        If you turn on <em>Record this round</em>, iOS records the screen during that round. Because the game shows
        the camera view, the video can include the players. The microphone is not recorded. The video stays on your
        device: a grown-up can choose to share it or save it to Photos, and the app deletes the previous video when a
        new one is recorded. We never receive these videos.
      </p>

      <h2>Game progress and settings</h2>
      <p>
        Stars, best scores, Adventure progress and settings (such as language and sound) are stored only on your
        device. Deleting the app deletes them.
      </p>

      <h2>Game Center</h2>
      <p>
        If you're signed in to Game Center, best scores are sent to Apple's Game Center leaderboards. Game Center is
        provided by Apple and covered by{" "}
        <a href="https://www.apple.com/legal/privacy/">Apple's Privacy Policy</a>. You can sign out in Settings ›
        Game Center at any time.
      </p>

      <h2>Purchases</h2>
      <p>
        The Full Version is bought through the App Store. Apple handles payment, and we never see your payment
        details or Apple Account. A parental gate keeps purchases and sharing in grown-up hands.
      </p>

      <h2>Children's privacy</h2>
      <p>
        Because we don't collect personal information from anyone, we don't collect it from children under 13 (or
        the equivalent age in your country). The app is designed to meet the requirements of the App Store Kids
        category, COPPA and the GDPR.
      </p>

      <h2>Changes</h2>
      <p>
        If this policy changes, we'll update this page and the date above. If the app ever starts collecting data,
        we'll update the policy before that version is released.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy? Email <a href={`mailto:${site.email}`}>{site.email}</a>.
      </p>
    </article>
  );
}
