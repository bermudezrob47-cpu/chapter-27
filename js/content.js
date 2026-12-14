/* =====================================================================
   THE MULTIVERSE OF YOU · CHAPTER 27
   Every word on the site lives in this file. Edit freely.

   Quick personal settings first:
   ===================================================================== */
window.MOY = {
  herName: "Andrea",        // her name: opening credits, ticket, dossier, end credits
  nickname: "Mor",          // what you call her: the letter greeting and the finale use this
  fromName: "Roberto",      // how the letter is signed
  youtubeId: "XNCQZ0wxphY",  // the theme that plays when the show opens (YouTube video id). "" turns it off.
  youtubeStart: 0,           // start the song this many seconds in
  youtubeTitle: "The Avengers · Alan Silvestri",
  soundtrackFile: "",       // optional instead of YouTube: an mp3 you own in assets/audio/, e.g. "assets/audio/our-song.mp3"
                            // to play a real song instead of the built-in score (it loops).
  includeShirtTeaser: true, // post-credit thrift-shirt joke ("Girlfriend / Fiancée / Wife"). It reads as a hint. false hides it.

  /* ---------------------------------------------------------------
     Photos. fx/fy = where the face is (0..1 from left/top), used to
     frame every crop. "hot" = tap-to-reveal speech bubbles.
     --------------------------------------------------------------- */
  photos: {
    "thrift":       { alt: "Holding up a T-shirt in a thrift store that reads Girlfriend, Fiancee, Wife, with Wife checked", fx: .62, fy: .45,
                      hot: [{ x: .42, y: .33, text: "Found in the MENS section. We have questions." }] },
    "toad":         { alt: "Selfie together at the movies in front of a giant Toad poster", fx: .52, fy: .56,
                      hot: [{ x: .36, y: .22, text: "Toad approves." }] },
    "night-laugh":  { alt: "Laughing with eyes closed in a bucket hat on a street at night", fx: .41, fy: .5 },
    "dance":        { alt: "On a dance floor in pom-pom flower crowns, one arm in the air", fx: .6, fy: .45 },
    "ashes":        { alt: "Ash Wednesday selfie with a peace sign and The Pucker", fx: .5, fy: .4 },
    "jersey":       { alt: "As a kid in a white headband and a number 33 basketball jersey", fx: .5, fy: .25 },
    "baby":         { alt: "Baby photo: big dark eyes and a very serious face", fx: .5, fy: .45,
                      hot: [{ x: .5, y: .2, text: "Unimpressed since day one." }] },
    "hospital":     { alt: "Smiling and throwing a peace sign from a hospital bed, the clock reads 23:58", fx: .47, fy: .45,
                      hot: [{ x: .79, y: .09, text: "Two minutes to midnight, and still the brightest thing in the room." }] },
    "train":        { alt: "Asleep on a train with headphones on while he points at her", fx: .55, fy: .38,
                      hot: [{ x: .74, y: .36, text: "zzz" }, { x: .2, y: .27, text: "Exhibit A." }] },
    "sideeye":      { alt: "Plane selfie with a suspicious side-eye", fx: .53, fy: .58,
                      hot: [{ x: .6, y: .45, text: "I saw that." }] },
    "trattoria":    { alt: "Laughing and looking at each other at a restaurant", fx: .5, fy: .42 },
    "golden":       { alt: "Smiling at a restaurant table in golden evening light", fx: .51, fy: .37 },
    "rio":          { alt: "Together in a wooden boat on the Río Misterioso water ride, the sea and a sunset behind them", fx: .42, fy: .5 },
    "party-selfie": { alt: "Party selfie in a red top, doing The Pucker", fx: .62, fy: .58 },
    "ornament":     { alt: "A popsicle-stick Christmas ornament she made in 2011, framing her school photo, with a star on top", fx: .48, fy: .52 },
    "poncho":       { alt: "Thumbs up in a rain poncho on a grey day", fx: .44, fy: .47 },
    "church-hug":   { alt: "Hugging Roberto's mom inside a church, two big smiles", fx: .5, fy: .42 },
    "flex":         { alt: "Gym mirror selfie, flexing", fx: .52, fy: .42 },
    "kart":         { alt: "Selfie together in front of a kart-racing backdrop and balloons", fx: .55, fy: .7 },
    "garden":       { alt: "Portrait together in a garden full of flowers", fx: .5, fy: .36 },
    "rollers":      { alt: "Big smile with hair in rollers, getting ready", fx: .45, fy: .44 },
    "cheers":       { alt: "Cheers at night, her in a backwards cap, a quote written on the glass behind", fx: .62, fy: .62 },
    "aunt":         { alt: "Pointing at the camera with a little one, both making faces", fx: .45, fy: .52 },
    "barbie":       { alt: "Standing in a life-size doll box", fx: .58, fy: .55 },
    "sweaters":     { alt: "Together in matching ski Christmas sweaters", fx: .6, fy: .42 },
    "chapel":       { alt: "Kneeling side by side in a small chapel", fx: .6, fy: .5 },
    "sister":       { alt: "Selfie at a restaurant table with her sister and one of her brothers", fx: .5, fy: .45,
                      hot: [{ x: .47, y: .36, text: "Siblings present: 2 of 5. Roll call continues." }] },
    "focus":        { alt: "Listening closely at a conference, lanyard on, notebook open", fx: .57, fy: .36 },
    "mom":          { alt: "Selfie with her mom, her doing The Pucker", fx: .45, fy: .42,
                      hot: [{ x: .27, y: .56, text: "The Pucker, deployed right next to her mom. Fearless." }] },
    "aura":         { alt: "Thumbs up from behind a glowing pink LED face mask", fx: .55, fy: .62,
                      hot: [{ x: .56, y: .5, text: "That's aura." }] },
    "procession":   { alt: "Together at a church procession, him carrying a crucifix, her leaning on his shoulder", fx: .46, fy: .52 },
    "nephews":      { alt: "Holding her two nephews in matching checked shirts", fx: .6, fy: .4 },
    "liftoff":      { alt: "Lifting her baby nephew high into the air", fx: .56, fy: .4 },
    "cookies":      { alt: "Smiling and holding up a tray of fresh cookies", fx: .53, fy: .42 },
    "book":         { alt: "The book on the train table: The Joy of the In-Between", fx: .5, fy: .5 }
  },

  /* ---------------------------------------------------------------- */
  gate: {
    preshow: "The feature presentation is about to begin.",
    admit: "Admit One",
    film: "The Multiverse of You",
    rows: [["Screen", "27"], ["Seat", "Next to me"], ["Runtime", "27 years & counting"], ["Snacks", "Already handled"]],
    tear: "Tear to begin",
    sound: "With soundtrack",
    note: "Best with the sound on and no one reading over your shoulder.",
    booth: "Projection booth",
    tapPlay: "Your phone wants one more tap. Press play on the screen and the show begins.",
    noMusic: "Continue without music"
  },

  opening: {
    lines: ["A very special production", "27 years in the making", "Starring", "someone who makes the world a little better just by being in it"],
    flipbook: ["garden", "toad", "night-laugh", "jersey", "rio", "aunt", "flex", "aura", "ashes", "kart", "golden", "cookies", "poncho", "barbie", "baby", "trattoria", "rollers", "sideeye", "dance", "sweaters", "ornament", "focus", "cheers", "train"],
    title: "The Multiverse of You",
    chapter: "Chapter 27",
    tagline: "The best is yet to come.",
    begin: "Begin the Adventure",
    skip: "Skip intro"
  },

  chapters: [
    { id: "ch1", num: "I", title: "The Many Universes of You" },
    { id: "ch2", num: "II", title: "Official Superhero Profile" },
    { id: "ch3", num: "III", title: "The Cinematic Universe of Us" },
    { id: "ch4", num: "IV", title: "A World Worth Exploring" },
    { id: "intermission", num: "·", title: "Intermission" },
    { id: "ch5", num: "V", title: "A Love Story Served With Extra Sides" },
    { id: "ch6", num: "VI", title: "Learning to Love You Better" },
    { id: "ch7", num: "VII", title: "27 Reasons to Celebrate You" },
    { id: "ch8", num: "VIII", title: "The Next Chapter" }
  ],

  /* ---------------------------------------------------------------- */
  ch1: {
    lede: "The theory goes that there are infinite universes. I can't prove that. What I can tell you is that in every one I've checked, somebody's life is better because you're in it. Pick a door.",
    universes: [
      {
        id: "aunt", code: "Earth-A", name: "The Aunt Universe", tagline: "Co-star in chaos",
        photos: [["liftoff", "Cleared for takeoff."], ["nephews", "Two nephews, one hug."], ["aunt", "Pointing: synchronized."]],
        body: [
          "Some people get to be loved by you before they can even say your name.",
          "In this universe you're the aunt: the one whose arrival is an event, whose arms are the best seat in the house, and who takes being silly exactly as seriously as being there.",
          "There are some very small people out there who think you're the coolest human alive. For the record, they're right."
        ],
        chips: ["Silly faces: on demand", "Liftoff: cleared", "Love: unconditional"]
      },
      {
        id: "daughter", code: "Earth-D", name: "The Daughter Universe", tagline: "The original story",
        photo: "mom", caption: "The original. (Yes, that's The Pucker.)",
        body: [
          "Before you were anyone's girlfriend or anyone's aunt, you were somebody's daughter. You still are, every single day.",
          "I've watched the way you love your mom and the people who raised you: how you show up, how you care, how much of them lives in you. You're the best evidence of everything they did right.",
          "I hope they know that. I hope you know it too."
        ],
        chips: ["Raised: with love", "Gives it back: daily", "Proof: you"]
      },
      {
        id: "sister", code: "Earth-S", name: "The Sister Universe", tagline: "Player 4 of 6",
        emblem: true,   // shows the six-player badge above the photo
        photo: "sister", caption: "Getting all six of you in one photo: harder than assembling the Avengers.",
        body: [
          "In this universe you're a sister, five times over: two older brothers, one older sister, two younger brothers, and you, Player 4 of 6, right in the middle of the lineup.",
          "Which means you got both versions of the job: the little sister with three people ahead of her to learn from, and the big sister two younger brothers grew up with.",
          "Siblings get a version of you nobody else does: inside jokes older than me, loyalty that never needs explaining, a whole team on your side before you finish the sentence. Five people got you as a sister. That's five very lucky people."
        ],
        chips: ["Little sister: to three", "Big sister: to two", "Squad size: six"]
      },
      {
        id: "girlfriend", code: "Earth-616", name: "The Girlfriend Universe", tagline: "The one I get to live in",
        photo: "trattoria", caption: "Exhibit A: the way we look at each other at dinner.",
        body: [
          "And then there's this one: the universe where I get to be the guy next to you.",
          "Where I get the camera faces and the real laugh. The things you say out loud, and the things you don't, which I'm learning to hear. The way you make an ordinary Tuesday feel like it was worth remembering.",
          "I didn't do anything to deserve this universe. I'm just very grateful I ended up in it."
        ],
        chips: ["Luckiest guy: confirmed", "Dinner company: elite", "Status: very in love"]
      }
    ],
    prime: {
      id: "prime", code: "Earth-27", name: "You. Just You.", tagline: "The universe that's only yours",
      photos: [["night-laugh", "The laugh."], ["ashes", "The faith (once a year, right on the forehead)."]],
      body: [
        "This one isn't about who you are to anyone else. It's about you.",
        "The woman who laughs with her whole face. Who keeps her faith close, and once a year wears it right on her forehead. Who shows up at the gym, shows up for her people, and still finds the time to make a ridiculous face at any camera pointed her way.",
        "If nobody in the world needed you for anything, you would still be someone worth celebrating.",
        "This is that universe. Everything else is a bonus."
      ],
      chips: ["Laugh: whole face", "Faith: close", "Range: ridiculous to breathtaking"]
    },
    visitedHint: "universes visited",
    unlockFifth: "Four universes, one person. And a fifth door just opened.",
    converge: "You play so many important roles in so many people's lives. And somehow, in every universe, you manage to make someone's world a little brighter. I'm just incredibly lucky that, in this one, I get to call you mine.",
    back: "Return to the multiverse"
  },

  /* ---------------------------------------------------------------- */
  ch2: {
    lede: "After careful review of the evidence (34 photos, several of them deeply unserious), the Department has completed its file.",
    dept: "Department of Extraordinary People",
    file: "File No. 27",
    clearance: "Clearance: Boyfriend",
    heroPhoto: "flex",
    heroStamp: "Strength: verified",
    codenameLabel: "Codename",
    codenames: ["Infinite Aura", "Agent Pucker", "Captain Peace Sign", "The Side-Eye", "The Unbothered", "Sleeping Beauty (Rail Division)"],
    reroll: "Reroll",
    nameFallback: "[Redacted. She knows who she is.]",
    fields: [
      ["Age", "27. Power level: still rising."],
      ["Base of operations", "Wherever the good food is"],
      ["Affiliations", "Her family, her friends, her faith, one very lucky boyfriend"],
      ["Catchphrase on file", "\"That's aura.\" (Usually correct.)"],
      ["Standard-issue gear", "One mustard-yellow backpack (Exhibits: the train, the gym)"]
    ],
    weaknessLabel: "Known weaknesses",
    weaknessReveal: "None found. Investigation ongoing.",
    statsTitle: "Power Levels",
    stats: [
      { label: "Being an amazing aunt", value: 100, display: "100 / 100" },
      { label: "Being an incredible girlfriend", value: 100, display: "Beyond measurable limits", overflow: true },
      { label: "Looking beautiful without even trying", value: 100, display: "Unfair advantage", note: "Balance review requested" },
      { label: "Aura", value: 100, display: "That's aura", note: "Measuring equipment broke", overflow: true },
      { label: "Making ordinary moments special", value: 97, display: "Legendary" },
      { label: "Finding something delicious to eat", value: 95, display: "Elite" },
      { label: "Napping on moving transportation", value: 92, display: "Elite (see: the train)" },
      { label: "Making me fall in love with her", value: 100, display: "Extremely overpowered", note: "Patch notes: no fix planned", overflow: true }
    ],
    abilitiesTitle: "Special Abilities",
    abilitiesHint: "Tap a card to see the evidence",
    abilities: [
      { id: "pucker", icon: "lips", name: "The Pucker", kicker: "Signature move",
        back: "Deployed in 7 of the 34 photos on file. Effective range: any camera, any occasion. Including Ash Wednesday. Including next to her mom.",
        fan: [["thrift", .83, .34, 2.6], ["toad", .29, .57, 1.5], ["ashes", .5, .4, 1.25], ["mom", .27, .5, 2], ["party-selfie", .82, .67, 1.5], ["kart", .62, .88, 1.3], ["aunt", .35, .46, 1.9]] },
      { id: "aura", icon: "aura", name: "That's Aura", kicker: "Passive ability",
        back: "Glows in the dark. Literally (evidence attached). Also figuratively, which is harder to photograph. Verdict: that's aura.", photo: "aura" },
      { id: "durable", icon: "shield", name: "Durability: Unbreakable", kicker: "Defense",
        back: "11:58 p.m. Hospital gown, wires everywhere. Still smiling. Still throwing up a peace sign. Blood pressure: 114/66. Spirit: unbreakable.", photo: "hospital" },
      { id: "peace", icon: "peace", name: "Peace, Anywhere", kicker: "Diplomacy",
        back: "Will throw up a peace sign at work, with ashes on her forehead, without a second thought.", photo: "ashes" },
      { id: "weather", icon: "drop", name: "Weatherproof", kicker: "Resistance",
        back: "Forecast: rain. Response: thumbs up.", photo: "poncho" },
      { id: "sideeye", icon: "eye", name: "The Side-Eye", kicker: "Psychic",
        back: "One look. Zero words. Says everything. Handle with care.", photo: "sideeye" },
      { id: "sleep", icon: "moon", name: "Deep Sleep Protocol", kicker: "Stealth",
        back: "Can reach full REM on a moving train, headphones on, while someone points at her for the camera.", photo: "train" },
      { id: "laugh", icon: "spark", name: "The Laugh", kicker: "Area effect",
        back: "Whole face, eyes closed, can't breathe. Highly contagious. No known cure. Evidence: see Earth-27, and the postcard from the night walk." }
    ],
    originTitle: "Origin Story",
    originSub: "Every hero has early phases.",
    origin: [
      { phase: "Phase One", name: "First Appearance", photo: "baby", text: "Big eyes. Serious face. Already deciding whether you were funny." },
      { phase: "Phase Two", name: "The Jersey Era", photo: "jersey", text: "White headband, #33 jersey, total confidence. Basketball skills: unconfirmed. Smile: confirmed." },
      { phase: "Phase Three", name: "Handmade, 2011", photo: "ornament", text: "School photo, popsicle-stick frame, glitter star, all made by hand in 2011. Still around fifteen years later. Of course it is." },
      { phase: "Phase Four", name: "Now Showing", photo: "golden", text: "Twenty-seven. Same big eyes. Even bigger heart. Still doing The Pucker." }
    ]
  },

  /* ---------------------------------------------------------------- */
  ch3: {
    lede: "We love the movies, so naturally we've been making one. Several, actually. Here is the full catalogue. Tap any poster.",
    featured: {
      id: "us", photo: "garden", title: "The Adventures of Us", kicker: "Featured presentation",
      tagline: "Two leads. No stunt doubles. Unlimited sequels.",
      meta: ["PG-27", "Runtime: ongoing", "Romance · Comedy · Adventure · Food"],
      synopsis: "A woman who makes the world better just by being in it. A guy who can't quite believe his luck. Together they travel, eat very well, see a lot of movies, and keep finding new reasons to stay.",
      reviews: [["★★★★★", "\"I cried.\" Me."], ["👍", "\"Two thumbs up.\" Her, in a rain poncho."]],
      note: "My favorite movie is the one where I get to stand next to you."
    },
    saga: {
      title: "The Backwards Cap Saga",
      sub: "4-film collection · A cap. A pucker. Four films. One plot twist.",
      films: [
        { id: "cap1", photo: "toad", part: "Part I", title: "Toad Is Watching",
          tagline: "A night at the movies. Toad, enormous, is right behind them.",
          meta: ["PG", "Starring: The Pucker", "Introducing: the cap"],
          synopsis: "Our heroes attend a screening. Toad looms behind them, larger than life. She deploys The Pucker. He deploys the backwards white cap. A franchise is born.",
          note: "Every movie is better from the seat next to yours." },
        { id: "cap2", photo: "kart", part: "Part II", title: "The Race Is On",
          tagline: "Same cap. Same pucker. Bigger plumber.",
          meta: ["PG", "Balloons: red & green", "Returning cast: everyone"],
          synopsis: "The sequel nobody asked for and everyone needed. The white cap returns. The Pucker returns. The franchise expands to include balloons.",
          note: "Some people grow out of things like this. I hope we never do." },
        { id: "cap3", photo: "train", part: "Part III", title: "Far From Home, Together",
          tagline: "The cap goes black. She goes to sleep.",
          meta: ["G", "Runtime: one nap", "Filmed on a moving train"],
          synopsis: "A high-stakes rail journey in which nothing happens, because she is asleep and he is pointing at her. On the table: a book, a game console, and no plans to wake her up.",
          note: "Sleep through any trip you want. I'll keep watch. (And take pictures.)" },
        { id: "cap4", photo: "cheers", part: "Part IV", title: "The Heist",
          tagline: "After three films, the cap changes hands.",
          meta: ["PG-13", "Plot twist: yes", "Drinks: two"],
          synopsis: "Nobody saw it coming. One night, two glasses, and the backwards cap has a new owner. He seems fine with it. He is, in fact, more than fine with it.",
          note: "Keep the cap. Keep anything you want, honestly." }
      ]
    },
    alsoTitle: "Also Showing",
    also: [
      { id: "holiday", photo: "sweaters", title: "The Holiday Special", kicker: "Seasonal release",
        tagline: "Matching sweaters. Non-negotiable.",
        meta: ["G", "Knitwear: coordinated", "Commitment: total"],
        synopsis: "Two people, one ski-sweater pattern, zero hesitation. A heartwarming tale of matching on purpose.",
        note: "I'll wear any ridiculous sweater, as long as it matches yours." },
      { id: "dance", photo: "dance", title: "The Dance Floor Variant", kicker: "Rated E for Euphoria",
        tagline: "Arms up. Crowns on. Dignity optional.",
        meta: ["PG", "Pom-pom crowns: mandatory", "Song: the right one"],
        synopsis: "Somewhere, a DJ played exactly the right song. Arms went up. Flower crowns went on. The dance floor will never be the same.",
        note: "If you ever lose me at a party, I'm the one watching you have the time of your life." },
      { id: "crossover", photo: "barbie", title: "Crossover Event", kicker: "Special guest appearance",
        tagline: "She briefly joined another franchise. We got her back.",
        meta: ["PG", "Box: life-size", "Pose: nailed"],
        synopsis: "In another universe, she's a doll in a box. In this one she's... honestly, also a doll. But she got out of the box, and we're keeping her.",
        note: "Every franchise would want you. I'm just glad you picked ours." },
      { id: "soon", photo: "", title: "Classified", kicker: "Coming soon", soon: true,
        tagline: "Release date: TBA.",
        meta: ["Not yet rated", "Runtime: unknown", "Cast: you & me"],
        synopsis: "Details are being kept under wraps. Rumor has it the best part hasn't been filmed yet. Stay after the credits.",
        note: "" }
    ],
    noteLabel: "Director's note",
    noteTap: "Tap to read the director's note"
  },

  /* ---------------------------------------------------------------- */
  ch4: {
    lede: "Every trip with you turns into a story. Here are a few of the souvenirs.",
    quote: {
      lead: "Written backwards on the glass behind us one night:",
      es: "El mundo es un buen lugar por el que vale la pena luchar.",
      en: "The world is a good place, and worth fighting for.",
      after: "Hemingway said it first. I'd only add one thing: it's also worth exploring. Preferably with you.",
      photo: "cheers"
    },
    passport: {
      cover: "Passport", series: "The Multiverse of You", tap: "Tap to open",
      fields: [["Holder", "The Main Character"], ["Travel companion", "Me (permanently)"], ["Valid in", "Every universe"], ["Issued", "Chapter 27"]],
      stamps: [
        { t: "Boat Ride", s: "Río Misterioso", c: "#d4575b" },
        { t: "Rail Pass", s: "Destination: nap", c: "#4f7fe0" },
        { t: "Rain Date", s: "Damp edition", c: "#9a6ae0" },
        { t: "Night Walks", s: "Laughing allowed", c: "#d39a35" },
        { t: "Gate 27", s: "Seat: next to me", c: "#36a986" }
      ]
    },
    postcardsHint: "Tap a postcard to flip it",
    postcards: [
      { photo: "rio", front: "Greetings from the Basque Coast", stamp: "Boat Ride",
        back: "The sign on the wall says Río Misterioso: the Mysterious River. Mystery level: low. View level: unreal. Company: the best there is." },
      { photo: "night-laugh", front: "Greetings from a Night Walk", stamp: "Night Walks",
        back: "Whatever the joke was, it won. Hat on, eyes closed, laughing in the middle of the street. Favorite souvenir so far." },
      { photo: "poncho", front: "Greetings from the Rain", stamp: "Damp Edition",
        back: "The forecast said rain. The poncho said 'ready.' The thumb said everything else." }
    ],
    boarding: {
      photo: "sideeye", airline: "Multiverse Air", flight: "MOY 27",
      rows: [["Passenger", "The Main Character"], ["From", "Here"], ["To", "Anywhere with you"], ["Seat", "Next to me"], ["Gate", "27"], ["Boarding", "When you're ready"], ["Class", "First (obviously)"]],
      caption: "Pre-flight face check: suspicious, but cute."
    },
    message: "I love discovering new places with you. But somewhere along the way, I realized that the best part of traveling isn't necessarily where we're going. It's knowing that you're the person beside me.",
    board: {
      title: "Future Adventures", sub: "Departures",
      cols: ["Time", "Destination", "Gate", "Status"],
      rows: [
        ["27:00", "SOMEWHERE NEW", "A1", "BOARDING SOON"],
        ["27:15", "OUR SOMEDAY PLACE", "B7", "SCHEDULED"],
        ["27:30", "A TABLE WE HAVEN'T TRIED", "C3", "ON TIME"],
        ["27:45", "BACK TO A FAVORITE", "D2", "ANY DAY NOW"],
        ["28:00", "WHEREVER YOU WANT", "E5", "NOW BOARDING"],
        ["--:--", "CLASSIFIED", "??", "SEE POST-CREDITS"]
      ],
      note: "All destinations to be decided together."
    }
  },

  /* ---------------------------------------------------------------- */
  intermission: {
    title: "Intermission",
    lede: "A short quiz, brought to you by the concession stand. No pressure. (Some pressure.)",
    start: "Start the quiz",
    questions: [
      { q: "Your signature move, as documented in your official file, appears in how many photos?",
        a: ["3", "5", "7", "I don't have a signature move"], correct: 2,
        quips: ["Too low. Way too low.", "Close, but the evidence says otherwise.", "", "The evidence strongly disagrees."] },
      { q: "In The Backwards Cap Saga, who ends up with the cap?",
        a: ["Him, obviously", "You", "Toad", "It was lost on a train"], correct: 1,
        quips: ["Not after Part IV.", "", "Toad had no involvement. Toad is innocent.", "It survived the train. It did not survive you."] },
      { q: "What number is on the jersey in Phase Two of your origin story?",
        a: ["3", "23", "33", "27"], correct: 2,
        quips: ["Add a 3.", "Wrong legend.", "", "Nice try. Not everything is about 27. (Most things are.)"] },
      { q: "What was on the train table while you slept?",
        a: ["A book and a game console", "A charcuterie board", "Your passport", "My dignity"], correct: 0,
        quips: ["", "I wish.", "Hopefully it was somewhere safer.", "Funny. Also no."] },
      { q: "What was written on the glass behind us the night of The Heist?",
        a: ["Live, laugh, love", "El mundo es un buen lugar por el que vale la pena luchar", "No outside drinks", "Happy hour 5 to 7"], correct: 1,
        quips: ["Absolutely not.", "", "Rude, but no.", "Tempting, but no."] },
      { q: "Why did I make this?",
        a: ["Because you deserve it", "Because I love you", "Because 27 deserved a premiere", "All of the above"], correct: -1,
        quips: [] }
    ],
    allRight: "Trick question. It's all of them.",
    right: "Correct.",
    results: [
      [6, "Perfect score. Certified expert in your own universe."],
      [4, "Strong showing. The side-eye is still watching, though."],
      [0, "Rewatch recommended. No pressure. I'd happily watch it all again with you."]
    ],
    retry: "Take it again"
  },

  /* ---------------------------------------------------------------- */
  ch5: {
    lede: "We love good food. And honestly? Some of my favorite conversations of my life happened at a table with you.",
    name: "Extra Sides",
    est: "Est. Us · Table for two, always",
    hint: "Order anything. It's on me.",
    sections: [
      { title: "Starters", items: [
        { id: "debate", name: "The Great Debate", price: "20 min",
          desc: "Where should we eat? A lively back-and-forth, served in several rounds. Pairs well with \"I don't mind, you pick.\"" } ] },
      { title: "Drinks", items: [
        { id: "round", name: "One More Round", price: "My treat", photo: "cheers",
          desc: "Something cold, two glasses to clink, and a very good night. Cap optional. (See: The Heist.)" } ] },
      { title: "Mains", items: [
        { id: "craving", name: "Whatever We're Craving Today", price: "On me",
          desc: "Chef's choice, the chef being whoever is hungrier. Changes daily. Somehow always correct." },
        { id: "golden", name: "The Golden Hour", price: "Worth the wait", photo: "golden",
          desc: "An empty plate, chopsticks ready, warm light, and the most beautiful person in the restaurant." } ] },
      { title: "Sides", items: [
        { id: "bite", name: "A Bite of Yours", price: "Free (for me)",
          desc: "Not stolen. Borrowed. Indefinitely." } ] },
      { title: "Dessert", items: [
        { id: "dessert", name: "Obviously, We're Getting Dessert", price: "Non-negotiable", photo: "cookies",
          desc: "Not a question. The dessert menu is a formality. Today's special: whatever is on that tray." } ] },
      { title: "House Special", special: true, items: [
        { id: "special", name: "Good Food, Better Company", price: "Every time",
          desc: "Our signature dish. It's not about the food. It's never been about the food. (The food is also great.)" } ] }
    ],
    order: "Order", ordered: "Ordered",
    check: "Ask for the check",
    receipt: {
      head: "Extra Sides · Table 27",
      server: "Server: me", guests: "Guests: 2 (always)",
      empty: "Nothing ordered. Bold. We'll start you with dessert.",
      lines: [["Subtotal", "A lifetime of dinners"], ["Tip", "27%"], ["Total", "Paid in full, forever"]],
      foot: ["Thank you for dining with us.", "Your birthday dinner: already planned.", "Consider this menu the appetizer."]
    },
    message: "The truth is, I don't really care where we eat. Somewhere fancy, somewhere we found by accident, somewhere with paper napkins. What makes it special is the person across the table. Even something as simple as dinner turns into one of the best parts of my day, because you're there."
  },

  /* ---------------------------------------------------------------- */
  ch6: {
    slow: "Let's slow down for a second.",
    photo: "chapel",
    photoCaption: "Some of my favorite moments with you don't make for great photos. This is one of them anyway.",
    p1: "One of the greatest blessings of loving you has been getting to know you beyond the surface. Learning how you think, how you feel, what makes you happy, and how to understand you a little better every day.",
    book: "There's a book on the table in one of our photos. <em>The Joy of the In-Between.</em> I keep coming back to that title. So much of what I love about us lives in the in-between: not only the trips and the big nights, but the ordinary hours around them, where I keep finding out who you are.",
    holdLabel: "Press and hold",
    holdSub: "Some things are worth slowing down for.",
    hidden: "I love that we are still discovering new things about each other. That even after everything we've shared, there are still conversations we haven't had, places we haven't visited, and versions of ourselves we haven't met.",
    multiverse: "Somewhere out there are infinite versions of us. I don't need to see them. I'd rather keep meeting the new ones, right here.",
    p2: "Love, I'm learning, isn't only finding someone you connect with. It's continuing to learn them: their heart, their quiet days, the things they don't say out loud. It's appreciating the ways we're different instead of trying to sand them down. It's choosing, again and again, to grow in the same direction.",
    p3: "I don't just love the memories we've created. I love the people we're becoming together.",
    last: "And I hope I never stop learning how to love you better."
  },

  /* ---------------------------------------------------------------- */
  ch7: {
    lede: "Twenty-seven years, twenty-seven stars. Tap each one. Together they spell something.",
    counter: "discovered",
    lockedLast: "Not yet. Save this one for last.",
    complete: "Twenty-seven reasons. I had to stop somewhere.",
    reasons: [
      { t: "You laugh with your whole face. Eyes closed, head back, gone. It's my favorite thing to cause.", photo: "night-laugh" },
      { t: "You're the kind of aunt kids remember when they grow up.", photo: "liftoff" },
      { t: "You're a daughter who still makes her parents proud, at 27 and counting.", photo: "mom" },
      { t: "Little sister to three, big sister to two. Right in the middle of the lineup, and right at the heart of it.", photo: "sister" },
      { t: "You smiled and threw up a peace sign in a hospital bed at 11:58 p.m. Who does that? You do.", photo: "hospital" },
      { t: "You have perfected The Pucker. Seven photos. Zero hesitation.", photo: "kart" },
      { t: "You keep your faith close, and it shows in how you treat people.", photo: "procession" },
      { t: "You can fall asleep on a moving train like it's your job. Honestly, inspiring.", photo: "train" },
      { t: "You'll stand in the rain in a plastic poncho and still give it a thumbs up.", photo: "poncho" },
      { t: "You have aura. Sometimes literally (see: the glowing mask). That's aura.", photo: "aura" },
      { t: "You're strong. Gym strong, yes (we've all seen the flex), but the other kind too.", photo: "flex" },
      { t: "You've been confidently pulling off a look since the white headband and the #33 jersey.", photo: "jersey" },
      { t: "You made a popsicle-stick ornament in 2011, and it's still around fifteen years later. The best things you make tend to last. Ask anyone who knows you.", photo: "ornament" },
      { t: "You're my favorite person to sit next to in a dark theater.", photo: "toad" },
      { t: "You turn \"let's grab something to eat\" into one of the best parts of my day.", photo: "golden" },
      { t: "You're the best travel partner I know, even when you sleep through the scenery." },
      { t: "Your side-eye is a complete sentence.", photo: "sideeye" },
      { t: "You'll wear the matching sweater. Fully committed. No notes.", photo: "sweaters" },
      { t: "You stepped into a life-size doll box like you were born for it.", photo: "barbie" },
      { t: "You dance like it's your own party, even when it's somebody else's.", photo: "dance" },
      { t: "You're the same person in a hospital bed, in a church, on a dance floor, and in a thrift store: completely yourself." },
      { t: "You let me learn you slowly, and you're patient with me while I do." },
      { t: "You make me want to be a better man without ever asking me to be." },
      { t: "You hold up a tray of cookies like you just won an award. Honestly? Deserved.", photo: "cookies" },
      { t: "You make ordinary days feel like an occasion.", photo: "trattoria" },
      { t: "There are still so many versions of you left to meet, and I can't wait to meet every single one." },
      { t: "Because you're you. Not the aunt, the daughter, the sister, or the girlfriend, though you're extraordinary at all of them. Just you. If I had every universe to choose from, I would still pick this one, because you're in it.", photo: "garden", final: true }
    ]
  },

  /* ---------------------------------------------------------------- */
  cake: {
    title: "Make a wish",
    sub: "Twenty-seven candles. Tap them, swipe across them, or blow.",
    mic: "Blow (uses the mic)",
    micNo: "No mic? Tapping works just as well.",
    listening: "Listening… now blow!",
    left: "candles left",
    done: "Wish received. Contents: classified. That's the rule."
  },

  ch8: {
    lede: "One more scene before the credits.",
    envelope: "For you",
    sealHint: "Tap the seal",
    greeting: "Mor,",               // used when no nickname is set at the top of this file
    letter: [
      "Happy birthday.",
      "I wanted to give you something that couldn't have been made for anyone else. So I went through our photos (the pretty ones, the ridiculous ones, and the ones you'll pretend you don't remember taking) and I kept noticing the same thing: in every single one, you are completely yourself. In a thrift store, in a hospital bed, on a dance floor, in a church, asleep on a train. Same heart. Same you.",
      "I admire you more than I say out loud. The way you love your family. The way you show up for the people who need you. The way your faith steadies you. The way you can be the funniest person in the room and the kindest one at the same time.",
      "Thank you for letting me be part of your story. For your patience while I learn you, and for learning me back. Some of the best moments of my life happened beside you, and the strange part is, I don't think we've even gotten to the best ones yet.",
      "So here is what I wish for you this year: more of the laughter that closes your eyes. More places neither of us has seen. More tables worth lingering at. Growth that feels like yours, success that feels deserved, peace on the hard days, and everything your heart has been quietly hoping for.",
      "I'm not only celebrating your birthday today. I'm celebrating who you are, and who you're becoming. I can't wait to meet her.",
      "Chapter 27 starts now. I'll be right here for all of it."
    ],
    signoff: "Yours, in every universe,",
    finaleTitle: "Happy 27th Birthday, Mor.",
    finaleLine: "Of all the universes, I'm grateful I found you in this one.",
    rollCredits: "Roll the credits"
  },

  /* ---------------------------------------------------------------- */
  credits: {
    title: "The Multiverse of You",
    sub: "Chapter 27",
    roles: [
      ["Main Character", "Andrea"],
      ["Biggest Fan", "Me"],
      ["Executive Producer", "Love"],
      ["Supporting Cast", "The people lucky enough to know you"],
      ["Ensemble Cast", "Five siblings (assembling all six: still in progress)"],
      ["Youngest Co-Stars", "The little ones (one of them pointing at the camera)"],
      ["Special Guest Star", "My mom"],
      ["Catering Department", "Every restaurant we've ever wanted to try"],
      ["Hair & Makeup", "Still in progress (see behind the scenes)"],
      ["Wardrobe", "One Santorini sweatshirt · two matching ski sweaters · one glowing face mask"],
      ["Pastry Department", "One tray of cookies"],
      ["Signature Move Consultant", "The Pucker"],
      ["Props", "One popsicle-stick ornament (2011) · one #33 jersey · one backwards cap"],
      ["Stunt Coordinator", "The Río Misterioso boat ride"],
      ["Weather", "Rain (defeated)"],
      ["Transportation", "One very comfortable train seat"],
      ["Visual Effects", "That laugh"],
      ["Larger-than-Life Cameo", "Toad"],
      ["Main Theme", "Alan Silvestri · The Avengers"],
      ["Additional Score", "Composed live in your browser"],
      ["Location Scouting", "Wherever we go next"],
      ["Filmed on Location in", "This universe"],
      ["Upcoming Productions", "Classified"]
    ],
    disclaimer: "No aura was lost in the making of this film.",
    dedication: "For you. Every year. Every version.",
    stay: "Stay in your seat.",
    behind: [["rollers", "Hair & makeup, mid-process"], ["focus", "Script supervisor, taking notes"], ["church-hug", "Special guest star: my mom"], ["dance", "The dance floor, unrehearsed"], ["kart", "Same cap, again"], ["baby", "Early casting photo"]],
    speed: "Hold to fast-forward"
  },

  post: {
    wait: "Wait... you didn't think it was over, did you?",
    sequel: "Every great story deserves a sequel.",
    teaser: ["This year", "New places", "New tables for two", "At least one more movie", "More of that laugh", "And one more thing..."],
    shirt: {
      label: "Evidence recovered from the MENS section",
      lines: ["Item: one T-shirt.", "Notes: subject held it up and did The Pucker.", "Status: noted.", "File: classified."]
    },
    letterLabel: "For the one who stayed",
    letter: [
      "You stayed until the very end. Of course you did. Every Marvel fan knows to stay.",
      "So here's the secret I saved for last: I didn't make this because it's your birthday. Your birthday was just a good excuse. I made it because I wanted you to see yourself, for a few minutes, the way I see you every single day.",
      "I love you. In this universe and every other one.",
      "P.S. See you at dinner. This was just the opening act."
    ],
    end: "Our story will continue...",
    replay: "Replay from the beginning",
    scenes: "Scene selection"
  },

  /* ---------------------------------------------------------------- */
  stones: [
    { id: "power",   name: "Power Stone",   color: "#a46bff", where: "Chapter I",   hint: "Your own universe holds your power." },
    { id: "mind",    name: "Mind Stone",    color: "#ffd44f", where: "Chapter II",  hint: "Some files are redacted for a reason. Tap anyway." },
    { id: "reality", name: "Reality Stone", color: "#ff3b55", where: "Chapter III", hint: "Not every movie has been released yet." },
    { id: "space",   name: "Space Stone",   color: "#3fb0ff", where: "Chapter IV",  hint: "Every passport has an emblem worth touching." },
    { id: "soul",    name: "Soul Stone",    color: "#ff8f3d", where: "Chapter VI",  hint: "Some things only appear if you slow down." },
    { id: "time",    name: "Time Stone",    color: "#3ee08f", where: "Chapter VII", hint: "Twenty-seven stars. Look closer: one of them doesn't belong." }
  ],
  gauntlet: {
    title: "Infinity Stones",
    sub: "Six are hidden across the story. Find them all.",
    allTitle: "All six.",
    allBody: "With these, you could rewrite any universe. Change anything. Undo anything. I wouldn't change a single thing about this one.",
    snap: "Snap your fingers",
    after: "Nothing disappeared. Everything you love is still here. That's the only kind of snap we do around here.",
    rewardsTitle: "Unlocked: three tickets, redeemable in real life",
    rewards: [
      ["Admit Two", "One movie, your pick. No complaints from me."],
      ["Table for Two", "Your birthday dinner is already on the calendar. This ticket is for the next one, anywhere you choose."],
      ["Boarding Pass", "One adventure. Destination: we pick it together."]
    ]
  },

  ui: {
    explored: "of your universe explored",
    scenes: "Scene selection",
    soundOn: "Soundtrack on", soundOff: "Soundtrack off",
    soundtrack: "Soundtrack",
    nowPlaying: "Now playing",
    hidePlayer: "Hide player", showPlayer: "Show player",
    effects: "Sound effects",
    calm: "Calm mode (less motion)",
    replay: "Replay the opening",
    reset: "Start over (clears progress)",
    resetConfirm: "Start over from scratch? Found stones and opened stars will be cleared.",
    close: "Close",
    stoneFound: "found",
    titleTap: "27 looks good on you.",
    konami: "Cheat code accepted: unlimited love. (It was already unlimited.)",
    endTitle: "The End?",
    endSub: "Every Marvel fan knows what to do now."
  }
};
