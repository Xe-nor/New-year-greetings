/* ==========================================================================
   NEW YEAR LETTER — CONTENT
   --------------------------------------------------------------------------
   Everything you read on the site lives here. Edit this file, save, refresh.

   • Text inside [square brackets] is highlighted as a placeholder.
     Replace it and remove the brackets when you're happy with it.
   • Add photos to  assets/photos/   and videos to  assets/video/
   • Keep the commas, quotes and brackets exactly where they are.
   ========================================================================== */

window.NY_CONTENT = {

  meta: {
    year: "2027",
    pageTitle: "A Little New Year's Letter",
    brand: "Amarenra & Prapti · 2027",   // shown in the top bar
    sealMonogram: "A",                  // one letter stamped on the wax seal
  },

  herName: "Prapti Patra",

  /* 01 — COVER ------------------------------------------------------------ */
  cover: {
    eyebrow: "New Year · 2027",
    titleTop: "A little something for",
    subtitle: "A little film, a few memories, and one wish for the year ahead.",
    hint: "Tap the seal to open",
    openingHint: "Opening…",
  },

  /* 02 — STARS (tap all three stars to continue) --------------------------- */
  stars: {
    eyebrow: "Chapter One · The Beginning",
    title: "Before we begin,",
    titleAccent: "make a little light.",
    intro: "I made this little corner of the internet just for you, Prapti. A few of my favourite memories, a tiny film, and the things I don't say out loud enough. Start by lighting the sky.",
    countLabel: "of 3 little lights",
    tapHint: "Tap a star to set a wish free.",
    completeLine: "There. Now the sky feels ready.",
    items: [
      { text: "For every ordinary day you turned into a favourite memory." },
      { text: "For a next year full of more concerts, more cafés, and more mirrors for our selfies." },
      { text: "For every new year after this one — I want to be right beside you for all of them." },
    ],
    button: "Where the memories live",
  },

  /* 03 — MEMORIES (a wall of polaroids; tap one to look closer) ------------ */
  memories: {
    eyebrow: "Chapter Two · Memories",
    title: "Little moments",
    titleAccent: "I keep coming back to.",
    intro: "A wall of my favourite days with you, in the order they happened. Tap any polaroid to look closer.",
    closeLabel: "Close memory",
    button: "One more thing",
    items: [
      {
        image: "assets/photos/memory-01-before-i-knew-you.jpg",
        alt: "Prapti as a little girl with pigtails and a blue checkered shirt",
        date: "Once upon a time",
        title: "Before I knew you",
        caption: "I wasn't around for this chapter, but I wish I had been. Look at those pigtails — you were already adorable.",
        note: "where your story started ♡",
      },
      {
        image: "assets/photos/memory-02-just-being-you.gif",
        alt: "Animated photo of Prapti in a green T-shirt playing with her hair at a café",
        date: "September 30, 2024",
        title: "Just you, being you",
        caption: "The first of many cafés. You played with your hair, looked around, and I remember thinking I could watch this on loop forever. So I do.",
        note: "on loop, always",
        wide: true,
      },
      {
        image: "assets/photos/memory-03-that-little-pout.jpg",
        alt: "Prapti pouting and pointing at her cheek while Amarenra smiles behind her",
        date: "October 4, 2024",
        title: "That little pout",
        caption: "You pointed at your cheek and pouted until I laughed. I still can't look at this one without smiling.",
        note: "caught you being cute",
        wide: true,
      },
      {
        image: "assets/photos/memory-04-dandiya-night.jpg",
        alt: "Prapti and Amarenra in traditional outfits holding dandiya sticks at a night event",
        date: "October 8, 2024",
        title: "Dandiya night",
        caption: "You in blue, me in maroon, dandiya sticks in hand and absolutely no clue what we were doing. We still looked good.",
        note: "garba season",
      },
      {
        image: "assets/photos/memory-05-red-light-you-and-me.jpg",
        alt: "Prapti and Amarenra in a mirror room lit completely red",
        date: "Late 2024",
        title: "Red light, you and me",
        caption: "Some random mirror room that turned into one of my favourite photos of us. You crouched, I posed, the lights did the rest.",
        note: "that red glow",
      },
      {
        image: "assets/photos/memory-06-thumbs-up-peace-sign.jpg",
        alt: "Prapti giving a thumbs-up and Amarenra a peace sign in a shopping hall",
        date: "November 19, 2024",
        title: "Thumbs-up, peace sign",
        caption: "A shopping day, a bag each, and a selfie we took in the middle of the hall. We really did nothing and it was everything.",
        note: "out and about",
        wide: true,
      },
      {
        image: "assets/photos/memory-07-under-the-red-dupatta.jpg",
        alt: "A close-up of Prapti smiling under a red patterned dupatta with Amarenra peeking from above",
        date: "Winter 2024",
        title: "Under the red dupatta",
        caption: "You smiled under the dupatta and my whole world went soft. Also, that's my one eye photobombing from above.",
        note: "my favourite close-up",
      },
      {
        image: "assets/photos/memory-08-black-on-black.jpg",
        alt: "Mirror selfie of Amarenra in a leather jacket and Prapti in a black sweater",
        date: "January 24, 2025",
        title: "Black on black",
        caption: "Leather jacket, little mirror, and you stealing the whole frame without even trying.",
        note: "my favourite view",
      },
      {
        image: "assets/photos/memory-09-claw-machine-champion.jpg",
        alt: "Prapti holding a white plush toy in front of brightly lit claw machines",
        date: "February 3, 2025",
        title: "Claw-machine champion",
        caption: "You won the white teddy and held it up like a trophy. The whole arcade was glowing, but you glowed more.",
        note: "she wins, always",
      },
      {
        image: "assets/photos/memory-10-your-shoulder-my-pillow.jpg",
        alt: "Prapti giving a thumbs-up with her eyes closed while Amarenra leans on her shoulder",
        date: "February 23, 2025",
        title: "Your shoulder, my pillow",
        caption: "You gave the camera a thumbs-up with your eyes closed, and I used your shoulder as a pillow. Peak us.",
        note: "shoulder = my spot",
      },
      {
        image: "assets/photos/memory-11-blue-lights-crossed-arms.jpg",
        alt: "Prapti and Amarenra posing with crossed arms at a blue-lit concert",
        date: "March 15, 2025",
        title: "Blue lights, crossed arms",
        caption: "The whole night turned blue, the bass was ridiculous, and I still kept looking at you instead of the stage.",
        note: "blue everything",
      },
      {
        image: "assets/photos/memory-12-waterfall-day.jpg",
        alt: "Prapti and Amarenra sitting together in front of a waterfall at night",
        date: "A little adventure",
        title: "Waterfall day",
        caption: "You in your FIGHT tee, me in my favourite jacket, a waterfall roaring behind us. I'd go anywhere with you, even without a plan.",
        note: "somewhere by the water",
      },
      {
        image: "assets/photos/memory-13-dinner-date-mirror.jpg",
        alt: "Mirror selfie of Prapti and Amarenra smiling in a restaurant",
        date: "August 10, 2025",
        title: "Dinner-date mirror",
        caption: "Full, happy, and matching smiles in the mirror of a little restaurant. These are the nights I hold on to.",
        note: "date night",
      },
      {
        image: "assets/photos/memory-14-rooftop-city-lights.jpg",
        alt: "Prapti and Amarenra standing by a rooftop pool with lit city buildings behind them",
        date: "August 23, 2026",
        title: "Rooftop, city lights",
        caption: "The whole city was lit up behind us, and still, you were the brightest thing on that rooftop.",
        note: "skyline & you",
      },
      {
        image: "assets/photos/memory-15-pink-lights.jpg",
        alt: "Prapti and Amarenra at a night concert with a pink-lit screen behind them",
        date: "December 21, 2026",
        title: "Pink lights to close the year",
        caption: "A concert, a pink screen, a crowd — and you beside me. My favourite way to end the year, and every year after.",
        note: "last big night of the year",
      },
    ],
  },

  /* 04 — VIDEO ------------------------------------------------------------- */
  video: {
    src: "assets/video/our-little-reel.mp4",
    poster: "assets/photos/video-poster.jpg",
    eyebrow: "Chapter Three · In Motion",
    title: "Some moments",
    titleAccent: "are better in motion.",
    caption: "Fifteen seconds from days I keep replaying — us in a café mirror, you on a lazy afternoon, and you with two very fluffy dogs.",
    note: "I could watch you smile on repeat. In fact, I do.",
    label: "Our little reel · 0:15",
    playLabel: "Play the moment",
    playingLabel: "Now playing",
    replayLabel: "Play again",
    button: "A few words for you",
    placeholderBadge: "Video placeholder · 0:15",
    placeholderDevNote: "Draft preview — this plays a short simulation. Add your clip in <code>content.js</code> → <code>video.src</code>.",
    errorNote: "This clip couldn't load — check the file path or format in <code>content.js</code>. You can still continue.",
  },

  /* 05 — LETTER ------------------------------------------------------------ */
  letter: {
    eyebrow: "Chapter Four · The Last Page",
    title: "A little promise",
    titleAccent: "for the year ahead.",
    salutation: "My dearest Prapti,",
    paragraphs: [
      "I don't know how to fit a whole year with you into a few lines, but I'll try. You came into my life as the most unexpected gift from God, and somewhere between the concerts, the cafés, the dandiya nights and the drives with no plan, you became my favourite part of every single day.",
      "This year, I'm not wishing for anything big. Just more ordinary days with you — more silly mirror selfies, more songs sung at the top of our lungs, more late-night talks we promise will be short, and more of that smile you give me when you think I'm not looking.",
      "So here is my promise for the year ahead: I'll keep choosing you, on the loud days and the quiet ones. I'll make you laugh even when you're pretending to be mad, and I'll be right beside you for every chapter still unwritten.",
    ],
    closing: "Always yours,",
    signature: "Amarenra Dash",
    ps: "P.S. The claw-machine champion stays undefeated — and yes, I'm still not asking for a rematch.",
  },

  /* FINALE — revealed when she taps “Make a wish” -------------------------- */
  finale: {
    prompt: "The letter is done. There's just one thing left to do.",
    wishButton: "Make a wish",
    eyebrow: "And so, a new year begins",
    title: "Happy New Year,",
    name: "Prapti Patra",
    subtitle: "You were the most unexpected gift from God this year. Here's to a lifetime of chapters with you.",
    signature: "— Amarenra Dash",
    replay: "Read it again",
  },

};
