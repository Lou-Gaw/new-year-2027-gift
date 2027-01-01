// ============================================================================
// 💜 NEW YEAR 2027 DIGITAL GIFT CONFIGURATION
// Edit anything below (texts, photos, flower notes, and your song!)
// ============================================================================

window.GIFT_CONFIG = {
  // 1. INTRO ENVELOPE SCREEN
  intro: {
    showEmojiGarland: true,
    heading: "happy new year, love!",
    prompt: "Tap to open!"
  },

  // 2. MAIN 2027 GIFT HUB
  hub: {
    eyebrow: "WELCOMING 2027 WITH YOU",
    heading: "Happy New Year, baby!",
    year: "2027",
    prompt: "Click one to open ♡",
    tabs: {
      letter: "My Letter",
      memories: "Memories",
      flower: "Flower",
      song: "Our Song"
    }
  },

  // 3. TAB 1 — MY LETTER (3-step envelope -> peeking paper -> full vintage letter)
  letter: {
    pageTitle: "A letter for you",
    closedPrompt: "Tap the envelope to open it",
    openPrompt: "A little message, from my heart ♡",
    salutation: "Happy New Year, my love!",
    paragraphs: [
      "Thank you for being part of my year and for making ordinary days feel special. Every memory we made means so much to me, and I'm grateful for all the little things we shared.",
      "Here's to 2027: more laughter, more memories, and more moments together. I hope you always remember how appreciated and loved you are."
    ],
    signOff: "With all my love, ♡"
  },

  // 4. TAB 2 — MEMORIES (Auto-playing Polaroid slideshow -> 10-Polaroid gallery wall)
  memories: {
    pageTitle: "Our little memories",
    subtitle: "Ten moments to carry into the new year",
    slideDurationMs: 2200, // Time per photo during the intro slideshow
    items: [
      { src: "photos/memory-1.jpg", caption: "Memory no. 1" },
      { src: "photos/memory-2.jpg", caption: "Memory no. 2" },
      { src: "photos/memory-3.jpg", caption: "Memory no. 3" },
      { src: "photos/memory-4.jpg", caption: "Memory no. 4" },
      { src: "photos/memory-5.jpg", caption: "Memory no. 5" },
      { src: "photos/memory-6.jpg", caption: "Memory no. 6" },
      { src: "photos/memory-7.jpg", caption: "Memory no. 7" },
      { src: "photos/memory-8.jpg", caption: "Memory no. 8" },
      { src: "photos/memory-9.jpg", caption: "Memory no. 9" },
      { src: "photos/memory-10.jpg", caption: "Memory no. 10" }
    ]
  },

  // 5. TAB 3 — PURPLE FLOWERS & 6 SWEET NOTES
  flower: {
    pageTitle: "New year flowers for you",
    bouquetImage: "assets/purple-bouquet.png",
    leftNotes: [
      "Kahit pagod ang araw ko, napapangiti mo pa rin ako.",
      "Anuman ang dala ng bagong taon, sana tayo pa rin ang piliin natin.",
      "Dahil sa'yo, mas makulay ang buhay ko."
    ],
    rightNotes: [
      "Gusto kitang alagaan habang tumatagal.",
      "Pati maliliit na sandali kasama ka, mahalaga sa akin.",
      "Marinig lang kita, gumagaan na ang lahat."
    ]
    /* English alternative notes (uncomment or replace above if preferred):
    leftNotes: [
      "Even on my most exhausting days, you still make me smile.",
      "Whatever the new year brings, I hope we keep choosing each other.",
      "Because of you, my world feels so much brighter."
    ],
    rightNotes: [
      "I want to keep taking care of you as the years go by.",
      "Even the quietest little moments with you mean everything to me.",
      "Just hearing your voice makes everything feel lighter."
    ]
    */
  },

  // 6. TAB 4 — OUR SONG & COUPLE SLIDESHOW
  song: {
    pageTitle: "Our song for the new year",
    cardHeading: "Our special song",
    cardSubheading: "MADE JUST FOR YOU ♡",
    songTitle: "fallingforyou",
    artist: "The 1975",
    albumCover: "assets/fallingforyou-cover.jpg",
    // Optional local MP3 (e.g. "audio/fallingforyou.mp3"). If empty, streams youtubeEmbedId automatically when hosted!
    audioFile: "",
    // 30-second official preview (used if the full song can't stream from YouTube)
    previewAudioFile: "audio/fallingforyou-preview.m4a",
    mvUrl: "https://www.youtube.com/watch?v=W3JJxS0gNkE",
    youtubeEmbedId: "W3JJxS0gNkE",
    youtubeStartSeconds: 0,
    slideshowIntervalMs: 3000,
    slideshowPhotos: [
      "photos/memory-2.jpg",
      "photos/memory-8.jpg",
      "photos/memory-3.jpg",
      "photos/memory-5.jpg",
      "photos/memory-7.jpg",
      "photos/memory-1.jpg",
      "photos/memory-6.jpg",
      "photos/memory-4.jpg",
      "photos/memory-9.jpg",
      "photos/memory-10.jpg"
    ],
    footerNote: "This one is for us. ♡"
  }
};
