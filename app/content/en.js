import { site } from "../site";

export const en = {
  lang: "en",
  home: "/",
  privacyPath: "/privacy",
  switchLabel: "中文",
  app: site.app,
  nav: { support: "Support", privacy: "Privacy" },
  footerPrivacy: "Privacy Policy",
  supportTitle: "Motion Party Support",
  description: "Help, answers and privacy information for Motion Party, active camera games for kids.",

  support: {
    iconAlt: "Motion Party app icon",
    tagline: "Active camera games for kids ages 4–8. Jump, reach, dance and learn, with no controller.",
    setupTitle: "Getting set up",
    setup: [
      ["Stand back about 2 meters", "The camera needs to see your whole body, from head to feet."],
      ["Stand the device up", "Lean the iPhone or iPad against something steady, with the front camera facing you."],
      ["Use good light", "A bright room with the light in front of you works best. Avoid a bright window behind you."],
      ["Clear some space", "Move toys and furniture out of the way. Games involve jumping, reaching and running on the spot."],
    ],
    faqTitle: "Questions",
    faqs: [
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
    ],
    helpTitle: "Still need help?",
    help: (email) => (
      <>
        Email us at {email}. Tell us your device model and which game you were playing, and we'll get back to you
        within a few days.
      </>
    ),
  },

  privacy: {
    title: "Privacy Policy",
    updated: `Last updated ${site.updated}`,
    lead: `${site.app} is made for children and their families. We don't collect, store or sell any personal information. There are no accounts, no ads, no analytics and no third-party tracking.`,
    sections: [
      [
        "The camera",
        "Motion games use the front camera to see how players move. The camera image is analyzed on the device, in real time, and is never saved, uploaded or sent anywhere by the app. If you don't allow camera access, games that support touch can still be played with a finger.",
      ],
      [
        "Round videos",
        "If you turn on Record this round, iOS records the screen during that round. Because the game shows the camera view, the video can include the players. The microphone is not recorded. The video stays on your device: a grown-up can choose to share it or save it to Photos, and the app deletes the previous video when a new one is recorded. We never receive these videos.",
      ],
      [
        "Game progress and settings",
        "Stars, best scores, Adventure progress and settings (such as language and sound) are stored only on your device. Deleting the app deletes them.",
      ],
      [
        "Game Center",
        (apple) => (
          <>
            If you're signed in to Game Center, best scores are sent to Apple's Game Center leaderboards. Game Center
            is provided by Apple and covered by {apple("Apple's Privacy Policy")}. You can sign out in Settings › Game
            Center at any time.
          </>
        ),
      ],
      [
        "Purchases",
        "The Full Version is bought through the App Store. Apple handles payment, and we never see your payment details or Apple Account. A parental gate keeps purchases and sharing in grown-up hands.",
      ],
      [
        "Children's privacy",
        "Because we don't collect personal information from anyone, we don't collect it from children under 13 (or the equivalent age in your country). The app is designed to meet the requirements of the App Store Kids category, COPPA and the GDPR.",
      ],
      [
        "Changes",
        "If this policy changes, we'll update this page and the date above. If the app ever starts collecting data, we'll update the policy before that version is released.",
      ],
      ["Contact", (_, email) => <>Questions about privacy? Email {email}.</>],
    ],
  },
};
