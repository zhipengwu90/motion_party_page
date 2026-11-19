import { site } from "./site";

export const metadata = { title: { absolute: "Motion Party Support" } };

const setup = [
  ["Stand back about 2 meters", "The camera needs to see your whole body, from head to feet."],
  ["Stand the device up", "Lean the iPhone or iPad against something steady, with the front camera facing you."],
  ["Use good light", "A bright room with the light in front of you works best. Avoid a bright window behind you."],
  ["Clear some space", "Move toys and furniture out of the way. Games involve jumping, reaching and running on the spot."],
];

const faqs = [
  [
    "The game doesn't see me. What can I do?",
    "Step back until your whole body is on screen, make the room brighter, and make sure nothing is blocking the front camera. If the game still can't see you, check that camera access is on in Settings › Motion Party › Camera.",
  ],
  [
    "Can we play without a camera?",
    "Most games, like Number Bubbles, Fruit Slash and Brick Breaker, can also be played by touching the screen. A few, such as Bear Says and Freeze Dance, need the camera, and the game tells you when it does.",
  ],
  [
    "How do two players play together?",
    "On iPad, choose 2 Players and turn the iPad sideways. Each player stands on their own side of the screen.",
  ],
  [
    "What's free, and what does the Full Version add?",
    "The first two Adventure worlds and their games are free. The Full Version is a one-time purchase that unlocks all 41 games and every Adventure world. No ads, no subscription.",
  ],
  [
    "I bought the Full Version. How do I get it on another device?",
    "Sign in with the same Apple Account, open Settings in the app, and tap Restore Purchase. With Family Sharing turned on, everyone in your family group can unlock it this way too.",
  ],
  [
    "Why does the app ask a math question before buying?",
    "That's the parental gate. It keeps purchases and sharing in grown-up hands. Answer the multiplication question to continue.",
  ],
  [
    "How do round videos work?",
    "Turn on Record this round before a game. Afterwards you can watch the video, and a grown-up can share it or save it to Photos. Videos are never uploaded by the app.",
  ],
  [
    "How do I start the Adventure over?",
    "Open Settings and tap Start the Adventure Over. Free Play best scores are kept.",
  ],
  [
    "Which languages are available?",
    "English, Simplified and Traditional Chinese, Japanese, Korean, Spanish, French, German, Italian, Portuguese, Russian, Thai, Vietnamese and Indonesian. The app follows your device language, or you can pick one in Settings.",
  ],
];

export default function Support() {
  return (
    <>
      <section className="hero">
        <img src="/icon.png" alt="Motion Party app icon" width="112" height="112" />
        <h1>{site.app}</h1>
        <p>Active camera games for kids ages 4–8. Jump, reach, dance and learn, with no controller.</p>
      </section>

      <section>
        <h2>Getting set up</h2>
        <ol className="steps">
          {setup.map(([title, text]) => (
            <li key={title}>
              <strong>{title}</strong>
              <span>{text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <h2>Questions</h2>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </section>

      <section className="contact">
        <h2>Still need help?</h2>
        <p>
          Email us at <a href={`mailto:${site.email}`}>{site.email}</a>. Tell us your device model and which game
          you were playing, and we'll get back to you within a few days.
        </p>
      </section>
    </>
  );
}
