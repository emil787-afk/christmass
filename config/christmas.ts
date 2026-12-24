export interface WishCard {
  id: string;
  title: string;
  message: string;
  theme: "gold" | "crimson" | "evergreen";
  tag: string;
}

export interface MusicTrack {
  id: string;
  title: string;
  subtitle: string;
  src: string[];
}

export interface ChristmasConfig {
  siteTitle: string;
  siteDescription: string;
  recipientName: string;
  senderName: string;
  colors: {
    midnightBlue: string;
    christmasRed: string;
    forestGreen: string;
    warmGold: string;
    snowWhite: string;
    softCream: string;
  };
  hero: {
    heading: string;
    subheading: string;
    ctaLabel: string;
    badgeText: string;
  };
  giftBox: {
    promptTitle: string;
    promptSubtitle: string;
    revealedHeading: string;
    revealedMessage: string;
    revealedSignOff: string;
  };
  wishes: {
    heading: string;
    subheading: string;
    cards: WishCard[];
  };
  village: {
    heading: string;
    subheading: string;
  };
  countdown: {
    heading: string;
    subheading: string;
    christmasDayTitle: string;
    christmasDayMessage: string;
  };
  secretLetter: {
    heading: string;
    subheading: string;
    envelopeLabel: string;
    paragraphs: string[];
    signature: string;
  };
  finalSurprise: {
    heading: string;
    subheading: string;
    buttonLabel: string;
  };
  audio: {
    bellEffect: string[];
    tracks: MusicTrack[];
  };
}

export const christmasConfig: ChristmasConfig = {
  siteTitle: "A Little Christmas Magic",
  siteDescription:
    "An interactive Christmas wonderland filled with warm wishes, festive music, and holiday surprises.",
  recipientName: "Friend",
  senderName: "Someone Who Cares",
  colors: {
    midnightBlue: "#071526",
    christmasRed: "#B42332",
    forestGreen: "#124B36",
    warmGold: "#E7C778",
    snowWhite: "#FFFFFF",
    softCream: "#FFF4DE",
  },
  hero: {
    badgeText: "Season's Greetings • Winter Wonderland",
    heading: "A Little Christmas Magic",
    subheading:
      "Because the best gifts in life are the people we share our memories with.",
    ctaLabel: "Open Your Christmas Surprise 🎁",
  },
  giftBox: {
    promptTitle: "Something special is waiting for you!",
    promptSubtitle: "Click the gift to discover your surprise.",
    revealedHeading: "A Golden Wish Just for You",
    revealedMessage:
      "May this festive season wrap your heart in peace, fill your home with laughter, and light up every path you walk in the coming year.",
    revealedSignOff: "With warmest holiday cheer",
  },
  wishes: {
    heading: "Warm Wishes, Just for You ❤️",
    subheading:
      "Every card holds a quiet wish for your joy, warmth, and brightest days ahead.",
    cards: [
      {
        id: "wish-1",
        title: "Joy & Timeless Memories",
        message:
          "May your Christmas be filled with happiness, love, and endless beautiful memories.",
        theme: "gold",
        tag: "Holiday Cheer",
      },
      {
        id: "wish-2",
        title: "Brightest Little Moments",
        message:
          "May every little moment bring you joy and every dream bring you closer to happiness.",
        theme: "crimson",
        tag: "Warmest Blessing",
      },
      {
        id: "wish-3",
        title: "Grateful for Your Light",
        message:
          "Thank you for being part of my journey. Wishing you a wonderful Christmas and an amazing New Year.",
        theme: "evergreen",
        tag: "From the Heart",
      },
    ],
  },
  village: {
    heading: "Moonlit Christmas Village",
    subheading:
      "Pause beneath the drifting snow and watch the warm lights glow across the winter valley. Tap any cottage to brighten its hearth.",
  },
  countdown: {
    heading: "Counting Down to Christmas",
    subheading: "Every second brings us closer to the magic of Christmas morning.",
    christmasDayTitle: "Merry Christmas! The Magic Is Here ✨",
    christmasDayMessage:
      "May today sparkle with love, cozy moments, and the warmth of everyone dear to your heart.",
  },
  secretLetter: {
    heading: "A Little Note for You",
    subheading: "Break the wax seal to read your personal holiday letter.",
    envelopeLabel: "Tap to Open Your Secret Letter",
    paragraphs: [
      "Dear {name},",
      "Christmas is not just about gifts, decorations, or celebrations. It's about the beautiful people who make our lives special.",
      "I'm grateful to have you as part of my journey. May your days be filled with happiness, your heart with peace, and your life with countless beautiful moments.",
      "Merry Christmas and Happy New Year! ❤️",
    ],
    signature: "Forever wishing you magic & warmth",
  },
  finalSurprise: {
    heading: "Merry Christmas & Happy New Year!",
    subheading:
      "May the magic of Christmas stay with you throughout the year.",
    buttonLabel: "Experience the Magic Again",
  },
  audio: {
    bellEffect: ["/audio/christmas-bells.wav"],
    tracks: [
      {
        id: "jingle-bells",
        title: "Jingle Bells",
        subtitle: "Santa's Christmas Eve Journey",
        src: [
          `/audio/${encodeURIComponent(
            "Jingle Bells Jingle Bells 🎅 Santa’s Christmas Eve Journey _ Kids Christmas Song [hUFdLwOIx9E].mp3"
          )}`,
        ],
      },
    ],
  },
};
