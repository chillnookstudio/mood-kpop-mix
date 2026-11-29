/* ============================================================
   songs.js — ALL the data for Mood K-Pop Mix
   (Logic lives in mix.js. Page behavior lives in app.js.)

   Sections:
     1. MOODS        — the mood tags, their color family + emoji
     2. SONGS        — the song library
     3. SYNONYMS     — words people type → mood tags
     4. MESSAGES     — personal messages for one mood / two moods
     5. SAFETY       — support resources + words that show them
   ============================================================ */

// ──────────────────────────────────────────────
//  1. MOODS
//  Every tag a song can have. Each one belongs to a COLOR family,
//  which colors the dots, chips and the downloadable playlist card.
//  Add a new tag here before using it on a song.
// ──────────────────────────────────────────────
const COLORS = {
  sunny:  { light: "#ffcf5c", dark: "#ffd77a" },  // happy, fun, upbeat
  rain:   { light: "#7fa8f5", dark: "#9dbcff" },  // sad, emotional
  mint:   { light: "#6fd1ae", dark: "#8fe3c5" },  // chill, soft, smooth
  coral:  { light: "#ff8a7a", dark: "#ffa395" },  // hype, energetic, powerful
  blush:  { light: "#f38fb6", dark: "#ffa9cb" },  // romantic, warm
  peach:  { light: "#ffab73", dark: "#ffbf93" },  // cute
  lilac:  { light: "#a98cf0", dark: "#c2abff" },  // cool, confident
  berry:  { light: "#e0569a", dark: "#f27ab3" },  // fierce, intense
  plum:   { light: "#7b58b0", dark: "#a585d9" },  // dark, mystical
  sky:    { light: "#8fc4f0", dark: "#acd6fa" },  // dreamy, nostalgic, beautiful, artistic
  aqua:   { light: "#4fc4d4", dark: "#77dbe8" }   // futuristic
};

const MOODS = {
  happy:      { color: "sunny", emoji: "☀️" },
  fun:        { color: "sunny", emoji: "🎉" },
  upbeat:     { color: "sunny", emoji: "🎈" },
  sad:        { color: "rain",  emoji: "🌧️" },
  emotional:  { color: "rain",  emoji: "💧" },
  chill:      { color: "mint",  emoji: "🌙" },
  soft:       { color: "mint",  emoji: "🤍" },
  smooth:     { color: "mint",  emoji: "🌊" },
  hype:       { color: "coral", emoji: "🔥" },
  energetic:  { color: "coral", emoji: "⚡" },
  powerful:   { color: "coral", emoji: "🎶" },
  romantic:   { color: "blush", emoji: "🌸" },
  warm:       { color: "blush", emoji: "🧡" },
  cute:       { color: "peach", emoji: "🍬" },
  cool:       { color: "lilac", emoji: "🖤" },
  confident:  { color: "lilac", emoji: "💅" },
  fierce:     { color: "berry", emoji: "💜" },
  intense:    { color: "berry", emoji: "💥" },
  dark:       { color: "plum",  emoji: "🌑" },
  mystical:   { color: "plum",  emoji: "🔮" },
  dreamy:     { color: "sky",   emoji: "🌫️" },
  nostalgic:  { color: "sky",   emoji: "🎞️" },
  beautiful:  { color: "sky",   emoji: "💐" },
  artistic:   { color: "sky",   emoji: "🎨" },
  futuristic: { color: "aqua",  emoji: "🛸" }
};

// Neighbor moods: if a mood doesn't have enough songs (especially with the
// Girl/Boy filter on), the mix fills up with these close moods. Exact matches
// always rank first. Add a line if a mood ever gives a short mix.
const NEIGHBORS = {
  happy: ["fun", "upbeat", "warm"], fun: ["happy", "upbeat", "energetic"], upbeat: ["happy", "fun", "energetic"],
  sad: ["emotional", "soft", "nostalgic"], emotional: ["sad", "beautiful", "soft"],
  chill: ["smooth", "soft", "dreamy"], soft: ["chill", "warm", "dreamy"], smooth: ["chill", "cool", "romantic"],
  hype: ["energetic", "powerful", "fierce"], energetic: ["hype", "upbeat", "fun"], powerful: ["intense", "hype", "confident"],
  romantic: ["warm", "soft", "dreamy"], warm: ["soft", "romantic", "happy"], cute: ["happy", "fun", "romantic", "soft"],
  cool: ["confident", "smooth", "fierce"], confident: ["cool", "fierce", "powerful"],
  fierce: ["intense", "confident", "powerful"], intense: ["fierce", "powerful", "dark"],
  dark: ["mystical", "intense", "cool"], mystical: ["dark", "dreamy", "artistic"],
  dreamy: ["soft", "beautiful", "mystical"], nostalgic: ["emotional", "warm", "soft"],
  beautiful: ["dreamy", "emotional", "soft"], artistic: ["dreamy", "emotional", "mystical", "beautiful"],
  futuristic: ["cool", "mystical", "hype", "intense"]
};

// The clickable "Try:" chips on the page, in order.
const HINT_MOODS = ["happy", "sad", "chill", "hype", "romantic", "cool", "fierce", "dark", "cute", "dreamy", "nostalgic", "confident"];


// ──────────────────────────────────────────────
//  2. SONGS
//  { t: title, a: artist, y: year, tags: [...], yt: "optional YouTube video id" }
//  · Credit the artist name the song was RELEASED under
//    (e.g. NewJeans, (G)I-DLE), not a later group name.
//  · "yt" is optional. Without it, the MV button opens a YouTube
//    search for "<artist> <title> MV", where the official MV is the
//    top result. Only add a yt id after checking it plays the right MV.
//  · Song facts checked by Nagi (research) on 2026-11-29.
// ──────────────────────────────────────────────
const SONGS = [
  // ── BTS + members ──
  { t: "Dynamite", a: "BTS", y: 2020, tags: ["happy", "fun", "upbeat", "nostalgic"] },
  { t: "Butter", a: "BTS", y: 2021, tags: ["smooth", "fun", "confident", "upbeat"] },
  { t: "Spring Day", a: "BTS", y: 2017, tags: ["sad", "emotional", "nostalgic", "beautiful"] },
  { t: "Fire", a: "BTS", y: 2016, tags: ["hype", "energetic", "fun", "powerful"] },
  { t: "Black Swan", a: "BTS", y: 2020, tags: ["dark", "emotional", "intense", "artistic"] },
  { t: "Boy With Luv (feat. Halsey)", a: "BTS", y: 2019, tags: ["happy", "cute", "romantic", "upbeat"] },
  { t: "DNA", a: "BTS", y: 2017, tags: ["upbeat", "romantic", "energetic", "fun"] },
  { t: "Blood Sweat & Tears", a: "BTS", y: 2016, tags: ["dark", "mystical", "intense", "artistic"] },
  { t: "Life Goes On", a: "BTS", y: 2020, tags: ["chill", "soft", "warm", "emotional"] },
  { t: "Permission to Dance", a: "BTS", y: 2021, tags: ["happy", "fun", "warm", "upbeat"] },
  { t: "Euphoria", a: "Jungkook (BTS)", y: 2018, tags: ["dreamy", "happy", "beautiful", "warm"] },
  { t: "Still With You", a: "Jungkook (BTS)", y: 2020, tags: ["chill", "romantic", "soft", "dreamy"] },
  { t: "Seven (feat. Latto)", a: "Jungkook", y: 2023, tags: ["romantic", "smooth", "upbeat", "fun"] },
  { t: "Standing Next to You", a: "Jungkook", y: 2023, tags: ["smooth", "cool", "energetic", "confident"] },
  { t: "Like Crazy", a: "Jimin", y: 2023, tags: ["emotional", "dreamy", "sad", "artistic"] },
  { t: "Who", a: "Jimin", y: 2024, tags: ["romantic", "chill", "emotional", "smooth"] },
  { t: "Love Me Again", a: "V", y: 2023, tags: ["smooth", "romantic", "chill", "soft"] },
  { t: "Slow Dancing", a: "V", y: 2023, tags: ["chill", "smooth", "romantic", "soft"] },
  { t: "The Astronaut", a: "Jin", y: 2022, tags: ["emotional", "warm", "dreamy", "beautiful"] },

  // ── BLACKPINK + members ──
  { t: "DDU-DU DDU-DU", a: "BLACKPINK", y: 2018, tags: ["cool", "fierce", "hype", "powerful"] },
  { t: "How You Like That", a: "BLACKPINK", y: 2020, tags: ["fierce", "hype", "cool", "powerful"] },
  { t: "Pink Venom", a: "BLACKPINK", y: 2022, tags: ["fierce", "cool", "confident", "intense"] },
  { t: "Shut Down", a: "BLACKPINK", y: 2022, tags: ["cool", "confident", "fierce", "artistic"] },
  { t: "JUMP", a: "BLACKPINK", y: 2025, tags: ["hype", "energetic", "intense", "fun"] },
  { t: "Whistle", a: "BLACKPINK", y: 2016, tags: ["cool", "chill", "confident", "nostalgic"] },
  { t: "Playing With Fire", a: "BLACKPINK", y: 2016, tags: ["romantic", "fun", "upbeat", "nostalgic"] },
  { t: "Stay", a: "BLACKPINK", y: 2016, tags: ["sad", "emotional", "soft"] },
  { t: "Lovesick Girls", a: "BLACKPINK", y: 2020, tags: ["sad", "romantic", "emotional", "energetic"] },
  { t: "On the Ground", a: "ROSÉ", y: 2021, tags: ["emotional", "intense", "dreamy", "nostalgic"] },
  { t: "Gone", a: "ROSÉ", y: 2021, tags: ["sad", "emotional", "soft"] },
  { t: "APT. (with Bruno Mars)", a: "ROSÉ", y: 2024, tags: ["fun", "hype", "happy", "upbeat"] },
  { t: "SOLO", a: "JENNIE", y: 2018, tags: ["confident", "cool", "fierce", "upbeat"] },
  { t: "like JENNIE", a: "JENNIE", y: 2025, tags: ["confident", "fierce", "hype", "cool"] },
  { t: "LALISA", a: "LISA", y: 2021, tags: ["confident", "fierce", "hype", "powerful"] },
  { t: "MONEY", a: "LISA", y: 2021, tags: ["confident", "hype", "cool", "fun"] },
  { t: "FLOWER", a: "JISOO", y: 2023, tags: ["beautiful", "cool", "soft", "artistic"] },

  // ── TWICE ──
  { t: "TT", a: "TWICE", y: 2016, tags: ["cute", "fun", "happy", "nostalgic"] },
  { t: "Cheer Up", a: "TWICE", y: 2016, tags: ["cute", "happy", "fun", "upbeat"] },
  { t: "LIKEY", a: "TWICE", y: 2017, tags: ["cute", "happy", "energetic", "upbeat"] },
  { t: "What is Love?", a: "TWICE", y: 2018, tags: ["cute", "romantic", "happy", "dreamy"] },
  { t: "FANCY", a: "TWICE", y: 2019, tags: ["cool", "fun", "upbeat", "confident"] },
  { t: "Feel Special", a: "TWICE", y: 2019, tags: ["emotional", "warm", "beautiful", "upbeat"] },
  { t: "The Feels", a: "TWICE", y: 2021, tags: ["happy", "romantic", "fun", "cute"] },
  { t: "Talk that Talk", a: "TWICE", y: 2022, tags: ["fun", "romantic", "upbeat", "confident"] },

  // ── IU ──
  { t: "Good Day", a: "IU", y: 2010, tags: ["happy", "romantic", "nostalgic", "powerful"] },
  { t: "Palette (feat. G-DRAGON)", a: "IU", y: 2017, tags: ["chill", "happy", "soft", "dreamy"] },
  { t: "Through the Night", a: "IU", y: 2017, tags: ["romantic", "soft", "chill", "nostalgic"] },
  { t: "Blueming", a: "IU", y: 2019, tags: ["happy", "romantic", "upbeat", "cute"] },
  { t: "eight (prod. & feat. SUGA)", a: "IU", y: 2020, tags: ["chill", "nostalgic", "dreamy", "emotional"] },
  { t: "LILAC", a: "IU", y: 2021, tags: ["happy", "nostalgic", "upbeat", "beautiful"] },
  { t: "Celebrity", a: "IU", y: 2021, tags: ["happy", "warm", "upbeat", "beautiful"] },
  { t: "Love wins all", a: "IU", y: 2024, tags: ["emotional", "sad", "beautiful", "romantic"] },

  // ── Red Velvet ──
  { t: "Russian Roulette", a: "Red Velvet", y: 2016, tags: ["cute", "fun", "upbeat"] },
  { t: "Red Flavor", a: "Red Velvet", y: 2017, tags: ["happy", "fun", "energetic", "upbeat"] },
  { t: "Bad Boy", a: "Red Velvet", y: 2018, tags: ["cool", "chill", "dark", "smooth"] },
  { t: "Psycho", a: "Red Velvet", y: 2019, tags: ["cool", "dark", "intense", "artistic"] },
  { t: "Feel My Rhythm", a: "Red Velvet", y: 2022, tags: ["dreamy", "beautiful", "artistic", "fun"] },

  // ── EXO + Baekhyun ──
  { t: "Growl", a: "EXO", y: 2013, tags: ["cool", "smooth", "romantic", "nostalgic"] },
  { t: "Miracles in December", a: "EXO", y: 2013, tags: ["sad", "emotional", "soft", "beautiful"] },
  { t: "Call Me Baby", a: "EXO", y: 2015, tags: ["cool", "fun", "energetic", "confident"] },
  { t: "Monster", a: "EXO", y: 2016, tags: ["dark", "powerful", "fierce", "intense"] },
  { t: "Ko Ko Bop", a: "EXO", y: 2017, tags: ["chill", "fun", "smooth", "cool"] },
  { t: "Love Shot", a: "EXO", y: 2018, tags: ["dark", "cool", "smooth", "intense"] },
  { t: "Don't Fight The Feeling", a: "EXO", y: 2021, tags: ["happy", "upbeat", "energetic", "warm"] },
  { t: "UN Village", a: "BAEKHYUN", y: 2019, tags: ["chill", "smooth", "romantic", "soft"] },

  // ── Girls' Generation + TAEYEON ──
  { t: "Into the New World", a: "Girls' Generation", y: 2007, tags: ["happy", "nostalgic", "warm", "powerful"] },
  { t: "Gee", a: "Girls' Generation", y: 2009, tags: ["cute", "happy", "fun", "nostalgic"] },
  { t: "I Got a Boy", a: "Girls' Generation", y: 2013, tags: ["fun", "energetic", "confident"] },
  { t: "Lion Heart", a: "Girls' Generation", y: 2015, tags: ["fun", "happy", "nostalgic", "cute"] },
  { t: "I (feat. Verbal Jint)", a: "TAEYEON", y: 2015, tags: ["emotional", "beautiful", "powerful", "warm"] },
  { t: "Fine", a: "TAEYEON", y: 2017, tags: ["sad", "emotional", "soft"] },
  { t: "INVU", a: "TAEYEON", y: 2022, tags: ["sad", "smooth", "emotional", "cool"] },

  // ── SHINee + TAEMIN ──
  { t: "Ring Ding Dong", a: "SHINee", y: 2009, tags: ["hype", "fun", "energetic", "nostalgic"] },
  { t: "Lucifer", a: "SHINee", y: 2010, tags: ["dark", "energetic", "intense", "nostalgic"] },
  { t: "View", a: "SHINee", y: 2015, tags: ["chill", "happy", "smooth", "dreamy"] },
  { t: "MOVE", a: "TAEMIN", y: 2017, tags: ["smooth", "cool", "artistic", "dark"] },

  // ── BIGBANG / 2NE1 / Wonder Girls ──
  { t: "HARU HARU", a: "BIGBANG", y: 2008, tags: ["sad", "emotional", "nostalgic", "intense"] },
  { t: "FANTASTIC BABY", a: "BIGBANG", y: 2012, tags: ["hype", "fun", "energetic", "nostalgic"] },
  { t: "BANG BANG BANG", a: "BIGBANG", y: 2015, tags: ["hype", "energetic", "powerful", "fun"] },
  { t: "I AM THE BEST", a: "2NE1", y: 2011, tags: ["confident", "fierce", "hype", "nostalgic"] },
  { t: "Nobody", a: "Wonder Girls", y: 2008, tags: ["fun", "nostalgic", "cute", "upbeat"] },

  // ── Stray Kids ──
  { t: "MIROH", a: "Stray Kids", y: 2019, tags: ["hype", "powerful", "fierce", "energetic"] },
  { t: "Side Effects", a: "Stray Kids", y: 2019, tags: ["dark", "intense", "emotional"] },
  { t: "God's Menu", a: "Stray Kids", y: 2020, tags: ["cool", "hype", "fierce", "intense"] },
  { t: "Thunderous", a: "Stray Kids", y: 2021, tags: ["hype", "fierce", "powerful", "confident"] },
  { t: "MANIAC", a: "Stray Kids", y: 2022, tags: ["intense", "hype", "dark", "fun"] },
  { t: "S-Class", a: "Stray Kids", y: 2023, tags: ["confident", "hype", "cool", "intense"] },
  { t: "Chk Chk Boom", a: "Stray Kids", y: 2024, tags: ["hype", "cool", "fun", "confident"] },

  // ── aespa ──
  { t: "Black Mamba", a: "aespa", y: 2020, tags: ["futuristic", "dark", "fierce", "mystical"] },
  { t: "Next Level", a: "aespa", y: 2021, tags: ["cool", "fierce", "hype", "futuristic"] },
  { t: "Savage", a: "aespa", y: 2021, tags: ["fierce", "intense", "futuristic", "hype"] },
  { t: "Dreams Come True", a: "aespa", y: 2021, tags: ["dreamy", "happy", "cute", "nostalgic"] },
  { t: "Spicy", a: "aespa", y: 2023, tags: ["confident", "fun", "fierce", "upbeat"] },
  { t: "Supernova", a: "aespa", y: 2024, tags: ["futuristic", "hype", "mystical", "energetic"] },
  { t: "Whiplash", a: "aespa", y: 2024, tags: ["cool", "confident", "futuristic", "smooth"] },

  // ── ITZY ──
  { t: "DALLA DALLA", a: "ITZY", y: 2019, tags: ["fierce", "confident", "hype", "fun"] },
  { t: "ICY", a: "ITZY", y: 2019, tags: ["happy", "energetic", "confident", "fun"] },
  { t: "WANNABE", a: "ITZY", y: 2020, tags: ["hype", "fierce", "fun", "confident"] },
  { t: "Not Shy", a: "ITZY", y: 2020, tags: ["confident", "romantic", "energetic"] },
  { t: "LOCO", a: "ITZY", y: 2021, tags: ["romantic", "intense", "hype"] },

  // ── NewJeans ──
  { t: "Attention", a: "NewJeans", y: 2022, tags: ["chill", "cool", "smooth", "nostalgic"] },
  { t: "Hype Boy", a: "NewJeans", y: 2022, tags: ["upbeat", "romantic", "fun", "nostalgic"] },
  { t: "Cookie", a: "NewJeans", y: 2022, tags: ["cute", "chill", "fun"] },
  { t: "Ditto", a: "NewJeans", y: 2022, tags: ["nostalgic", "dreamy", "soft", "sad"] },
  { t: "OMG", a: "NewJeans", y: 2023, tags: ["cute", "fun", "chill", "upbeat"] },
  { t: "Super Shy", a: "NewJeans", y: 2023, tags: ["cute", "upbeat", "fun", "dreamy"] },
  { t: "ETA", a: "NewJeans", y: 2023, tags: ["energetic", "fun", "upbeat", "cool"] },
  { t: "Bubble Gum", a: "NewJeans", y: 2024, tags: ["soft", "dreamy", "nostalgic", "happy"] },
  { t: "How Sweet", a: "NewJeans", y: 2024, tags: ["cool", "upbeat", "confident", "fun"] },
  { t: "Supernatural", a: "NewJeans", y: 2024, tags: ["smooth", "nostalgic", "romantic", "chill"] },

  // ── ILLIT ──
  { t: "Magnetic", a: "ILLIT", y: 2024, tags: ["cute", "fun", "dreamy", "upbeat"] },
  { t: "Lucky Girl Syndrome", a: "ILLIT", y: 2024, tags: ["cute", "happy", "upbeat"] },
  { t: "Cherish (My Love)", a: "ILLIT", y: 2024, tags: ["romantic", "warm", "cute", "soft"] },
  { t: "Tick-Tack", a: "ILLIT", y: 2024, tags: ["fun", "cute", "energetic"] },
  { t: "Billyeoon Goyangi (Do the Dance)", a: "ILLIT", y: 2025, tags: ["cute", "romantic", "dreamy", "fun"] },

  // ── LE SSERAFIM ──
  { t: "FEARLESS", a: "LE SSERAFIM", y: 2022, tags: ["confident", "cool", "fierce"] },
  { t: "ANTIFRAGILE", a: "LE SSERAFIM", y: 2022, tags: ["fierce", "confident", "powerful", "energetic"] },
  { t: "UNFORGIVEN (feat. Nile Rodgers)", a: "LE SSERAFIM", y: 2023, tags: ["fierce", "cool", "confident", "powerful"] },
  { t: "Perfect Night", a: "LE SSERAFIM", y: 2023, tags: ["fun", "happy", "upbeat", "chill"] },
  { t: "EASY", a: "LE SSERAFIM", y: 2024, tags: ["smooth", "cool", "confident", "chill"] },
  { t: "CRAZY", a: "LE SSERAFIM", y: 2024, tags: ["hype", "energetic", "fun", "intense"] },
  { t: "HOT", a: "LE SSERAFIM", y: 2025, tags: ["intense", "emotional", "powerful", "fierce"] },

  // ── IVE ──
  { t: "ELEVEN", a: "IVE", y: 2021, tags: ["romantic", "dreamy", "cute", "upbeat"] },
  { t: "LOVE DIVE", a: "IVE", y: 2022, tags: ["romantic", "confident", "mystical", "cool"] },
  { t: "After LIKE", a: "IVE", y: 2022, tags: ["happy", "upbeat", "confident", "fun"] },
  { t: "I AM", a: "IVE", y: 2023, tags: ["confident", "powerful", "upbeat", "happy"] },
  { t: "Kitsch", a: "IVE", y: 2023, tags: ["fun", "confident", "cool"] },
  { t: "Baddie", a: "IVE", y: 2023, tags: ["fierce", "cool", "confident", "dark"] },
  { t: "HEYA", a: "IVE", y: 2024, tags: ["mystical", "fierce", "artistic", "powerful"] },
  { t: "REBEL HEART", a: "IVE", y: 2025, tags: ["confident", "powerful", "upbeat", "emotional"] },

  // ── (G)I-DLE ──
  { t: "LATATA", a: "(G)I-DLE", y: 2018, tags: ["cool", "mystical", "dark", "confident"] },
  { t: "TOMBOY", a: "(G)I-DLE", y: 2022, tags: ["fierce", "confident", "cool", "intense"] },
  { t: "Nxde", a: "(G)I-DLE", y: 2022, tags: ["confident", "artistic", "fierce", "fun"] },
  { t: "Queencard", a: "(G)I-DLE", y: 2023, tags: ["confident", "fun", "happy", "upbeat"] },
  { t: "Super Lady", a: "(G)I-DLE", y: 2024, tags: ["powerful", "confident", "fierce", "hype"] },

  // ── BABYMONSTER ──
  { t: "BATTER UP", a: "BABYMONSTER", y: 2023, tags: ["hype", "fierce", "confident", "intense"] },
  { t: "SHEESH", a: "BABYMONSTER", y: 2024, tags: ["fierce", "intense", "powerful", "dark"] },
  { t: "FOREVER", a: "BABYMONSTER", y: 2024, tags: ["happy", "upbeat", "fun", "nostalgic"] },
  { t: "DRIP", a: "BABYMONSTER", y: 2024, tags: ["confident", "cool", "hype", "fierce"] },

  // ── SEVENTEEN ──
  { t: "Very Nice", a: "SEVENTEEN", y: 2016, tags: ["happy", "fun", "energetic", "hype"] },
  { t: "Don't Wanna Cry", a: "SEVENTEEN", y: 2017, tags: ["sad", "emotional", "smooth"] },
  { t: "Left & Right", a: "SEVENTEEN", y: 2020, tags: ["fun", "happy", "upbeat", "cute"] },
  { t: "HOT", a: "SEVENTEEN", y: 2022, tags: ["hype", "intense", "powerful", "cool"] },
  { t: "Super", a: "SEVENTEEN", y: 2023, tags: ["hype", "powerful", "energetic", "confident"] },
  { t: "God of Music", a: "SEVENTEEN", y: 2023, tags: ["happy", "fun", "warm", "upbeat"] },
  { t: "MAESTRO", a: "SEVENTEEN", y: 2024, tags: ["powerful", "intense", "artistic", "confident"] },

  // ── TOMORROW X TOGETHER ──
  { t: "CROWN", a: "TOMORROW X TOGETHER", y: 2019, tags: ["upbeat", "cute", "happy", "energetic"] },
  { t: "Blue Hour", a: "TOMORROW X TOGETHER", y: 2020, tags: ["dreamy", "nostalgic", "upbeat", "romantic"] },
  { t: "0X1=LOVESONG (I Know I Love You)", a: "TOMORROW X TOGETHER", y: 2021, tags: ["emotional", "intense", "romantic", "powerful"] },
  { t: "Good Boy Gone Bad", a: "TOMORROW X TOGETHER", y: 2022, tags: ["dark", "intense", "fierce", "emotional"] },
  { t: "Sugar Rush Ride", a: "TOMORROW X TOGETHER", y: 2023, tags: ["dreamy", "mystical", "fun", "smooth"] },
  { t: "Deja Vu", a: "TOMORROW X TOGETHER", y: 2024, tags: ["emotional", "romantic", "dreamy", "powerful"] },

  // ── ENHYPEN ──
  { t: "Drunk-Dazed", a: "ENHYPEN", y: 2021, tags: ["dark", "intense", "hype", "mystical"] },
  { t: "FEVER", a: "ENHYPEN", y: 2021, tags: ["dark", "romantic", "smooth", "mystical"] },
  { t: "Bite Me", a: "ENHYPEN", y: 2023, tags: ["dark", "romantic", "mystical", "cool"] },
  { t: "XO (Only If You Say Yes)", a: "ENHYPEN", y: 2024, tags: ["romantic", "warm", "upbeat", "happy"] },

  // ── NCT ──
  { t: "Cherry Bomb", a: "NCT 127", y: 2017, tags: ["hype", "intense", "cool", "energetic"] },
  { t: "Kick It", a: "NCT 127", y: 2020, tags: ["hype", "powerful", "fierce", "confident"] },
  { t: "2 Baddies", a: "NCT 127", y: 2022, tags: ["cool", "confident", "hype"] },
  { t: "Hello Future", a: "NCT DREAM", y: 2021, tags: ["happy", "warm", "upbeat", "fun"] },
  { t: "Hot Sauce", a: "NCT DREAM", y: 2021, tags: ["fun", "hype", "energetic", "cool"] },
  { t: "Candy", a: "NCT DREAM", y: 2022, tags: ["cute", "happy", "nostalgic", "fun"] },

  // ── ATEEZ ──
  { t: "WONDERLAND", a: "ATEEZ", y: 2019, tags: ["hype", "powerful", "intense", "fierce"] },
  { t: "Guerrilla", a: "ATEEZ", y: 2022, tags: ["fierce", "intense", "powerful", "hype"] },
  { t: "BOUNCY (K-HOT CHILLI PEPPERS)", a: "ATEEZ", y: 2023, tags: ["fun", "hype", "energetic"] },

  // ── MAMAMOO + HWASA ──
  { t: "Starry Night", a: "MAMAMOO", y: 2018, tags: ["romantic", "dreamy", "chill", "beautiful"] },
  { t: "HIP", a: "MAMAMOO", y: 2019, tags: ["confident", "fun", "hype", "cool"] },
  { t: "Maria", a: "HWASA", y: 2020, tags: ["fierce", "confident", "emotional", "powerful"] },

  // ── DAY6 ──
  { t: "You Were Beautiful", a: "DAY6", y: 2017, tags: ["sad", "emotional", "nostalgic", "beautiful"] },
  { t: "Time of Our Life", a: "DAY6", y: 2019, tags: ["happy", "nostalgic", "energetic", "warm"] },
  { t: "Welcome to the Show", a: "DAY6", y: 2024, tags: ["warm", "powerful", "emotional", "happy"] },

  // ── Newer groups ──
  { t: "In Bloom", a: "ZEROBASEONE", y: 2023, tags: ["dreamy", "romantic", "beautiful", "upbeat"] },
  { t: "Get A Guitar", a: "RIIZE", y: 2023, tags: ["chill", "smooth", "happy", "fun"] },
  { t: "Love 119", a: "RIIZE", y: 2024, tags: ["romantic", "upbeat", "nostalgic", "warm"] },
  { t: "O.O", a: "NMIXX", y: 2022, tags: ["intense", "fun", "artistic"] },
  { t: "DASH", a: "NMIXX", y: 2024, tags: ["energetic", "confident", "fun", "hype"] },
  { t: "ASAP", a: "STAYC", y: 2021, tags: ["cute", "happy", "fun", "upbeat"] },
  { t: "Teddy Bear", a: "STAYC", y: 2023, tags: ["cute", "warm", "happy", "soft"] },
  { t: "Midas Touch", a: "KISS OF LIFE", y: 2024, tags: ["smooth", "confident", "nostalgic", "cool"] },
  { t: "plot twist", a: "TWS", y: 2024, tags: ["happy", "upbeat", "fun", "warm"] },
  { t: "MEOW", a: "MEOVV", y: 2024, tags: ["fierce", "confident", "cool"] },
  { t: "The Chase", a: "Hearts2Hearts", y: 2025, tags: ["dreamy", "mystical", "soft", "beautiful"] },

  // ══ MORE GIRL GROUPS + SOLOISTS (added 2026-11-29, extra sad/soft picks) ══
  { t: "Ending Scene", a: "IU", y: 2017, tags: ["sad", "soft", "emotional", "nostalgic"] },
  { t: "Love poem", a: "IU", y: 2019, tags: ["emotional", "warm", "soft", "beautiful"] },
  { t: "strawberry moon", a: "IU", y: 2021, tags: ["dreamy", "romantic", "cute", "soft"] },
  { t: "Rain", a: "TAEYEON", y: 2016, tags: ["sad", "chill", "soft", "nostalgic"] },
  { t: "11:11", a: "TAEYEON", y: 2016, tags: ["sad", "soft", "nostalgic", "chill"] },
  { t: "Weekend", a: "TAEYEON", y: 2021, tags: ["happy", "chill", "smooth", "nostalgic"] },
  { t: "One Of These Nights", a: "Red Velvet", y: 2016, tags: ["sad", "soft", "emotional", "beautiful"] },
  { t: "Peek-A-Boo", a: "Red Velvet", y: 2017, tags: ["dark", "fun", "mystical", "cute"] },
  { t: "Cry for Me", a: "TWICE", y: 2020, tags: ["sad", "intense", "dark", "emotional"] },
  { t: "SCIENTIST", a: "TWICE", y: 2021, tags: ["fun", "romantic", "confident", "upbeat"] },
  { t: "HANN (Alone)", a: "(G)I-DLE", y: 2018, tags: ["sad", "intense", "emotional", "mystical"] },
  { t: "Oh my god", a: "(G)I-DLE", y: 2020, tags: ["dark", "mystical", "intense", "artistic"] },
  { t: "Hurt", a: "NewJeans", y: 2022, tags: ["sad", "chill", "soft", "smooth"] },
  { t: "Lonely", a: "2NE1", y: 2011, tags: ["sad", "soft", "emotional", "nostalgic"] },
  { t: "COME BACK HOME", a: "2NE1", y: 2014, tags: ["sad", "intense", "emotional", "dark"] },
  { t: "Why So Lonely", a: "Wonder Girls", y: 2016, tags: ["sad", "chill", "fun", "nostalgic"] },
  { t: "FOREVER 1", a: "Girls' Generation", y: 2022, tags: ["happy", "nostalgic", "warm", "energetic"] },
  { t: "Decalcomanie", a: "MAMAMOO", y: 2016, tags: ["romantic", "smooth", "confident", "fun"] },
  { t: "Wind Flower", a: "MAMAMOO", y: 2018, tags: ["sad", "emotional", "beautiful", "intense"] },
  { t: "Egotistic", a: "MAMAMOO", y: 2018, tags: ["fierce", "intense", "romantic", "confident"] },
  { t: "Rough", a: "GFRIEND", y: 2016, tags: ["emotional", "powerful", "nostalgic", "beautiful"] },
  { t: "Time for the Moon Night", a: "GFRIEND", y: 2018, tags: ["dreamy", "sad", "beautiful", "romantic"] },
  { t: "This Love", a: "Davichi", y: 2016, tags: ["sad", "romantic", "emotional", "beautiful"] },
  { t: "You, Clouds, Rain", a: "Heize", y: 2017, tags: ["sad", "chill", "soft", "smooth"] },
  { t: "Galaxy", a: "BOL4", y: 2016, tags: ["cute", "dreamy", "romantic", "happy"] },
  { t: "To My Youth", a: "BOL4", y: 2017, tags: ["sad", "emotional", "soft", "warm"] },
  { t: "BREATHE", a: "LEE HI", y: 2016, tags: ["sad", "soft", "emotional", "warm"] },
  { t: "Square (2017)", a: "Baek Yerin", y: 2019, tags: ["dreamy", "soft", "sad", "beautiful"] },
  { t: "Bam Yang Gang", a: "BIBI", y: 2024, tags: ["warm", "sad", "soft", "nostalgic"] },
  { t: "As You Wish", a: "WJSN", y: 2019, tags: ["dreamy", "beautiful", "warm", "upbeat"] },
  { t: "CLOSER", a: "OH MY GIRL", y: 2015, tags: ["dreamy", "mystical", "beautiful", "soft"] },
  { t: "Dun Dun Dance", a: "OH MY GIRL", y: 2021, tags: ["fun", "happy", "upbeat", "energetic"] },
  { t: "Butterfly", a: "LOONA", y: 2019, tags: ["artistic", "dreamy", "powerful", "beautiful"] },
  { t: "DUMB DUMB", a: "JEON SOMI", y: 2021, tags: ["fun", "cute", "upbeat", "confident"] },
  { t: "Sticky", a: "KISS OF LIFE", y: 2024, tags: ["fun", "happy", "upbeat", "smooth"] },

  // ══ MORE BOY GROUPS + SOLOISTS (added 2026-11-29) ══
  // ── BTS + members ──
  { t: "I NEED U", a: "BTS", y: 2015, tags: ["sad", "emotional", "intense", "nostalgic"] },
  { t: "Save ME", a: "BTS", y: 2016, tags: ["emotional", "energetic", "intense"] },
  { t: "MIC Drop", a: "BTS", y: 2017, tags: ["hype", "confident", "fierce", "powerful"] },
  { t: "FAKE LOVE", a: "BTS", y: 2018, tags: ["dark", "emotional", "intense", "sad"] },
  { t: "IDOL", a: "BTS", y: 2018, tags: ["hype", "fun", "confident", "energetic"] },
  { t: "Mikrokosmos", a: "BTS", y: 2019, tags: ["dreamy", "warm", "beautiful", "soft"] },
  { t: "ON", a: "BTS", y: 2020, tags: ["powerful", "intense", "hype", "fierce"] },
  { t: "Yet To Come", a: "BTS", y: 2022, tags: ["nostalgic", "warm", "chill", "beautiful"] },
  { t: "Daechwita", a: "Agust D (SUGA)", y: 2020, tags: ["fierce", "intense", "dark", "powerful"] },
  { t: "Wild Flower (with youjeen)", a: "RM", y: 2022, tags: ["emotional", "artistic", "powerful", "beautiful"] },
  { t: "Set Me Free Pt.2", a: "Jimin", y: 2023, tags: ["intense", "powerful", "dark", "fierce"] },
  { t: "3D (feat. Jack Harlow)", a: "Jungkook", y: 2023, tags: ["smooth", "romantic", "fun", "confident"] },
  { t: "Running Wild", a: "Jin", y: 2024, tags: ["nostalgic", "energetic", "warm", "upbeat"] },

  { t: "Adore U", a: "SEVENTEEN", y: 2015, tags: ["cute", "happy", "fun", "energetic"] },
  { t: "Cat & Dog", a: "TOMORROW X TOGETHER", y: 2019, tags: ["cute", "fun", "happy", "upbeat"] },
  { t: "Chewing Gum", a: "NCT DREAM", y: 2016, tags: ["cute", "fun", "happy", "nostalgic"] },

  // ── CORTIS ──
  { t: "What You Want", a: "CORTIS", y: 2025, tags: ["cool", "confident", "artistic", "hype"] },
  { t: "GO!", a: "CORTIS", y: 2025, tags: ["energetic", "hype", "fun"] },
  { t: "FaSHioN", a: "CORTIS", y: 2025, tags: ["confident", "cool", "fun"] },
  { t: "JoyRide", a: "CORTIS", y: 2025, tags: ["fun", "upbeat", "happy", "energetic"] },
  { t: "Lullaby", a: "CORTIS", y: 2025, tags: ["soft", "chill", "dreamy"] },

  // ── ENHYPEN ──
  { t: "Given-Taken", a: "ENHYPEN", y: 2020, tags: ["dark", "mystical", "emotional", "intense"] },
  { t: "Polaroid Love", a: "ENHYPEN", y: 2022, tags: ["romantic", "cute", "soft", "nostalgic"] },
  { t: "Future Perfect (Pass the MIC)", a: "ENHYPEN", y: 2022, tags: ["hype", "confident", "energetic", "fierce"] },
  { t: "Sweet Venom", a: "ENHYPEN", y: 2023, tags: ["dark", "romantic", "smooth", "fun"] },

  // ── SEVENTEEN ──
  { t: "CLAP", a: "SEVENTEEN", y: 2017, tags: ["fun", "hype", "energetic", "happy"] },
  { t: "Rock with you", a: "SEVENTEEN", y: 2021, tags: ["romantic", "warm", "powerful", "upbeat"] },
  { t: "_WORLD", a: "SEVENTEEN", y: 2022, tags: ["happy", "romantic", "upbeat", "smooth"] },
  { t: "Darl+ing", a: "SEVENTEEN", y: 2022, tags: ["romantic", "chill", "smooth", "warm"] },

  // ── Stray Kids ──
  { t: "Hellevator", a: "Stray Kids", y: 2017, tags: ["dark", "intense", "emotional", "powerful"] },
  { t: "Back Door", a: "Stray Kids", y: 2020, tags: ["fun", "cool", "hype", "mystical"] },
  { t: "CASE 143", a: "Stray Kids", y: 2022, tags: ["romantic", "fun", "hype", "cute"] },
  { t: "LALALALA", a: "Stray Kids", y: 2023, tags: ["hype", "energetic", "fun", "intense"] },
  { t: "Lose My Breath (feat. Charlie Puth)", a: "Stray Kids", y: 2024, tags: ["romantic", "smooth", "upbeat", "energetic"] },

  // ── TXT / ATEEZ ──
  { t: "Run Away", a: "TOMORROW X TOGETHER", y: 2019, tags: ["dreamy", "happy", "upbeat", "mystical"] },
  { t: "LO$ER=LO♡ER", a: "TOMORROW X TOGETHER", y: 2021, tags: ["emotional", "intense", "romantic", "energetic"] },
  { t: "Say My Name", a: "ATEEZ", y: 2019, tags: ["intense", "powerful", "romantic"] },
  { t: "Answer", a: "ATEEZ", y: 2020, tags: ["powerful", "warm", "energetic", "beautiful"] },
  { t: "Deja Vu", a: "ATEEZ", y: 2021, tags: ["dark", "intense", "smooth", "mystical"] },
  { t: "WORK", a: "ATEEZ", y: 2024, tags: ["fun", "confident", "hype", "energetic"] },

  // ── NCT ──
  { t: "Make A Wish (Birthday Song)", a: "NCT U", y: 2020, tags: ["cool", "smooth", "hype", "fun"] },
  { t: "Favorite (Vampire)", a: "NCT 127", y: 2021, tags: ["dark", "mystical", "romantic", "intense"] },
  { t: "Sticker", a: "NCT 127", y: 2021, tags: ["artistic", "intense", "cool", "fun"] },
  { t: "Fact Check", a: "NCT 127", y: 2023, tags: ["confident", "cool", "hype", "powerful"] },
  { t: "ISTJ", a: "NCT DREAM", y: 2023, tags: ["fun", "cool", "energetic", "confident"] },

  // ── EXO / SHINee / TAEMIN ──
  { t: "Overdose", a: "EXO", y: 2014, tags: ["intense", "dark", "powerful", "nostalgic"] },
  { t: "Lotto", a: "EXO", y: 2016, tags: ["hype", "cool", "confident", "fun"] },
  { t: "Tempo", a: "EXO", y: 2018, tags: ["romantic", "energetic", "powerful", "smooth"] },
  { t: "Replay", a: "SHINee", y: 2008, tags: ["cute", "romantic", "nostalgic", "soft"] },
  { t: "Sherlock", a: "SHINee", y: 2012, tags: ["energetic", "mystical", "cool", "intense"] },
  { t: "Don't Call Me", a: "SHINee", y: 2021, tags: ["dark", "intense", "fierce", "cool"] },
  { t: "Criminal", a: "TAEMIN", y: 2020, tags: ["dark", "artistic", "intense", "mystical"] },

  // ── BIGBANG + members ──
  { t: "LIES", a: "BIGBANG", y: 2007, tags: ["sad", "nostalgic", "emotional", "upbeat"] },
  { t: "BLUE", a: "BIGBANG", y: 2012, tags: ["sad", "chill", "nostalgic", "smooth"] },
  { t: "LOSER", a: "BIGBANG", y: 2015, tags: ["sad", "emotional", "chill"] },
  { t: "Still Life", a: "BIGBANG", y: 2022, tags: ["nostalgic", "soft", "emotional", "warm"] },
  { t: "Crooked", a: "G-DRAGON", y: 2013, tags: ["intense", "sad", "fierce", "emotional"] },
  { t: "HOME SWEET HOME (feat. TAEYANG & DAESUNG)", a: "G-DRAGON", y: 2024, tags: ["warm", "nostalgic", "happy", "upbeat"] },
  { t: "Eyes, Nose, Lips", a: "TAEYANG", y: 2014, tags: ["sad", "romantic", "emotional", "smooth"] },

  // ── 2nd + 3rd gen ──
  { t: "Sorry, Sorry", a: "SUPER JUNIOR", y: 2009, tags: ["hype", "fun", "nostalgic", "energetic"] },
  { t: "BONAMANA", a: "SUPER JUNIOR", y: 2010, tags: ["fun", "upbeat", "nostalgic"] },
  { t: "Again & Again", a: "2PM", y: 2009, tags: ["intense", "nostalgic", "energetic", "romantic"] },
  { t: "My House", a: "2PM", y: 2015, tags: ["fun", "smooth", "romantic", "upbeat"] },
  { t: "Missing You", a: "BTOB", y: 2017, tags: ["sad", "nostalgic", "soft", "emotional"] },
  { t: "DRAMARAMA", a: "MONSTA X", y: 2017, tags: ["dark", "intense", "hype", "mystical"] },
  { t: "REALLY REALLY", a: "WINNER", y: 2017, tags: ["chill", "romantic", "smooth", "fun"] },
  { t: "KILLING ME", a: "iKON", y: 2018, tags: ["intense", "romantic", "energetic", "emotional"] },
  { t: "Energetic", a: "Wanna One", y: 2017, tags: ["energetic", "upbeat", "nostalgic", "fun"] },
  { t: "Beautiful", a: "Wanna One", y: 2017, tags: ["sad", "emotional", "beautiful", "nostalgic"] },
  { t: "The Stealer", a: "THE BOYZ", y: 2020, tags: ["intense", "cool", "mystical", "fierce"] },
  { t: "MAVERICK", a: "THE BOYZ", y: 2021, tags: ["dark", "fierce", "intense", "powerful"] },
  { t: "JIKJIN", a: "TREASURE", y: 2022, tags: ["hype", "energetic", "confident", "powerful"] },
  { t: "BOY", a: "TREASURE", y: 2020, tags: ["upbeat", "energetic", "romantic", "fun"] },
  { t: "Zombie", a: "DAY6", y: 2020, tags: ["sad", "emotional", "chill", "soft"] },
  { t: "HAPPY", a: "DAY6", y: 2024, tags: ["happy", "warm", "emotional", "upbeat"] },

  // ── 4th + 5th gen ──
  { t: "Feel the POP", a: "ZEROBASEONE", y: 2024, tags: ["happy", "chill", "upbeat", "fun"] },
  { t: "Siren", a: "RIIZE", y: 2023, tags: ["dark", "intense", "cool", "energetic"] },
  { t: "Boom Boom Bass", a: "RIIZE", y: 2024, tags: ["fun", "smooth", "upbeat", "nostalgic"] },
  { t: "If I'm S, Can You Be My N?", a: "TWS", y: 2024, tags: ["happy", "fun", "cute", "romantic"] },
  { t: "Earth, Wind & Fire", a: "BOYNEXTDOOR", y: 2024, tags: ["fun", "romantic", "energetic", "upbeat"] },
  { t: "Nice Guy", a: "BOYNEXTDOOR", y: 2024, tags: ["confident", "fun", "upbeat", "smooth"] },

  // ══ STUDENT REQUEST BATCH (added 2026-11-29, newer songs checked by Nagi) ══
  // Tags on 2026 songs are best guesses from reviews; retag them once you've listened!
  // ── BTS ──
  { t: "Boy In Luv", a: "BTS", y: 2014, tags: ["intense", "romantic", "energetic", "nostalgic"] },
  { t: "DOPE", a: "BTS", y: 2015, tags: ["hype", "confident", "energetic", "fun"] },
  { t: "Silver Spoon (Baepsae)", a: "BTS", y: 2015, tags: ["hype", "fierce", "fun", "intense"] },
  { t: "Not Today", a: "BTS", y: 2017, tags: ["powerful", "fierce", "hype", "intense"] },
  { t: "Anpanman", a: "BTS", y: 2018, tags: ["fun", "happy", "warm", "upbeat"] },
  { t: "Magic Shop", a: "BTS", y: 2018, tags: ["warm", "soft", "emotional", "beautiful"] },
  { t: "Make It Right", a: "BTS", y: 2019, tags: ["romantic", "chill", "smooth", "warm"] },
  { t: "Dionysus", a: "BTS", y: 2019, tags: ["hype", "intense", "powerful", "mystical"] },
  { t: "My Universe (with Coldplay)", a: "BTS", y: 2021, tags: ["romantic", "dreamy", "beautiful", "upbeat"] },
  { t: "Run BTS", a: "BTS", y: 2022, tags: ["hype", "energetic", "nostalgic", "fun"] },
  { t: "Take Two", a: "BTS", y: 2023, tags: ["warm", "nostalgic", "emotional", "chill"] },
  { t: "SWIM", a: "BTS", y: 2026, tags: ["upbeat", "nostalgic", "warm", "emotional"] },
  // ── BTS solos ──
  { t: "Chicken Noodle Soup (feat. Becky G)", a: "j-hope", y: 2019, tags: ["fun", "hype", "upbeat", "nostalgic"] },
  { t: "MORE", a: "j-hope", y: 2022, tags: ["intense", "dark", "powerful", "fierce"] },
  { t: "Arson", a: "j-hope", y: 2022, tags: ["intense", "dark", "emotional", "powerful"] },
  { t: "Sweet Dreams (feat. Miguel)", a: "j-hope", y: 2025, tags: ["romantic", "smooth", "soft", "dreamy"] },
  { t: "MONA LISA", a: "j-hope", y: 2025, tags: ["romantic", "fun", "confident", "smooth"] },
  { t: "Super Tuna", a: "Jin", y: 2021, tags: ["fun", "cute", "happy"] },
  { t: "I'll Be There", a: "Jin", y: 2024, tags: ["upbeat", "nostalgic", "energetic", "happy"] },
  { t: "Don't Say You Love Me", a: "Jin", y: 2025, tags: ["sad", "emotional", "romantic", "soft"] },
  { t: "Haegeum", a: "Agust D (SUGA)", y: 2023, tags: ["fierce", "intense", "powerful", "artistic"] },
  { t: "People Pt.2 (feat. IU)", a: "Agust D (SUGA)", y: 2023, tags: ["chill", "emotional", "soft", "nostalgic"] },
  { t: "LOST!", a: "RM", y: 2024, tags: ["energetic", "emotional", "artistic", "upbeat"] },
  { t: "Come back to me", a: "RM", y: 2024, tags: ["chill", "dreamy", "soft", "artistic"] },
  { t: "Promise", a: "Jimin", y: 2018, tags: ["soft", "emotional", "warm", "chill"] },
  { t: "Filter", a: "Jimin", y: 2020, tags: ["smooth", "romantic", "confident", "fun"] },
  { t: "Rainy Days", a: "V", y: 2023, tags: ["chill", "soft", "sad", "smooth"] },
  { t: "Winter Ahead (with PARK HYO SHIN)", a: "V", y: 2024, tags: ["romantic", "soft", "warm", "beautiful"] },
  { t: "Stay Alive (Prod. SUGA)", a: "Jungkook", y: 2022, tags: ["emotional", "powerful", "intense", "beautiful"] },
  { t: "Dreamers", a: "Jungkook", y: 2022, tags: ["happy", "powerful", "upbeat", "warm"] },
  // ── D.O. / LNGSHOT ──
  { t: "Rose", a: "D.O.", y: 2021, tags: ["romantic", "soft", "warm", "chill"] },
  { t: "Popcorn", a: "D.O.", y: 2024, tags: ["happy", "cute", "romantic", "upbeat"] },
  { t: "Mars", a: "D.O.", y: 2024, tags: ["romantic", "dreamy", "soft", "warm"] },
  { t: "Sing Along", a: "D.O.", y: 2025, tags: ["happy", "fun", "upbeat", "chill"] },
  { t: "Moonwalkin'", a: "LNGSHOT", y: 2026, tags: ["cool", "confident", "smooth", "fun"] },
  { t: "Saucin'", a: "LNGSHOT", y: 2026, tags: ["confident", "hype", "cool"] },
  // ── TWS ──
  { t: "Last Festival", a: "TWS", y: 2024, tags: ["nostalgic", "emotional", "warm", "upbeat"] },
  { t: "Countdown!", a: "TWS", y: 2025, tags: ["energetic", "upbeat", "happy", "fun"] },
  { t: "OVERDRIVE", a: "TWS", y: 2025, tags: ["energetic", "hype", "romantic", "fun"] },
  { t: "You, You", a: "TWS", y: 2026, tags: ["romantic", "upbeat", "warm"] },
  // ── BLACKPINK solos ──
  { t: "You & Me", a: "JENNIE", y: 2023, tags: ["romantic", "dreamy", "soft", "smooth"] },
  { t: "Mantra", a: "JENNIE", y: 2024, tags: ["confident", "fun", "upbeat", "cool"] },
  { t: "ZEN", a: "JENNIE", y: 2025, tags: ["confident", "cool", "mystical", "intense"] },
  { t: "ExtraL (feat. Doechii)", a: "JENNIE", y: 2025, tags: ["confident", "fierce", "hype", "cool"] },
  { t: "Handlebars (feat. Dua Lipa)", a: "JENNIE", y: 2025, tags: ["fun", "upbeat", "romantic", "energetic"] },
  { t: "number one girl", a: "ROSÉ", y: 2024, tags: ["sad", "emotional", "soft", "beautiful"] },
  { t: "toxic till the end", a: "ROSÉ", y: 2024, tags: ["upbeat", "emotional", "fun", "nostalgic"] },
  { t: "ROCKSTAR", a: "LISA", y: 2024, tags: ["confident", "cool", "fierce", "hype"] },
  { t: "New Woman (feat. Rosalía)", a: "LISA", y: 2024, tags: ["confident", "upbeat", "fun", "powerful"] },
  { t: "Moonlit Floor", a: "LISA", y: 2024, tags: ["romantic", "smooth", "chill", "nostalgic"] },
  { t: "Born Again (feat. Doja Cat & RAYE)", a: "LISA", y: 2025, tags: ["confident", "fun", "nostalgic", "upbeat"] },
  { t: "All Eyes On Me", a: "JISOO", y: 2023, tags: ["confident", "energetic", "fun"] },
  { t: "earthquake", a: "JISOO", y: 2025, tags: ["romantic", "upbeat", "dreamy", "fun"] },
  // ── ILLIT ──
  { t: "Almond Chocolate", a: "ILLIT", y: 2025, tags: ["cute", "soft", "romantic", "dreamy"] },
  { t: "NOT CUTE ANYMORE", a: "ILLIT", y: 2025, tags: ["confident", "fun", "cool", "cute"] },
  { t: "It's Me", a: "ILLIT", y: 2026, tags: ["cute", "confident", "upbeat", "happy"] },
  // ── NewJeans ──
  { t: "Zero", a: "NewJeans", y: 2023, tags: ["fun", "upbeat", "happy", "cute"] },
  { t: "New Jeans", a: "NewJeans", y: 2023, tags: ["fun", "chill", "nostalgic", "cute"] },
  { t: "Cool With You", a: "NewJeans", y: 2023, tags: ["romantic", "dreamy", "chill", "soft"] },
  { t: "Get Up", a: "NewJeans", y: 2023, tags: ["dreamy", "soft", "chill"] },
  { t: "ASAP", a: "NewJeans", y: 2023, tags: ["chill", "smooth", "romantic", "nostalgic"] },
  { t: "Right Now", a: "NewJeans", y: 2024, tags: ["upbeat", "fun", "energetic", "nostalgic"] },
  // ── IVE ──
  { t: "Either Way", a: "IVE", y: 2023, tags: ["emotional", "soft", "confident", "beautiful"] },
  { t: "Off The Record", a: "IVE", y: 2023, tags: ["smooth", "romantic", "nostalgic", "chill"] },
  { t: "Accendio", a: "IVE", y: 2024, tags: ["mystical", "fierce", "intense", "powerful"] },
  { t: "ATTITUDE", a: "IVE", y: 2025, tags: ["confident", "cool", "chill", "upbeat"] },
  { t: "XOXZ", a: "IVE", y: 2025, tags: ["romantic", "cute", "upbeat", "fun"] },
  // ── KISS OF LIFE ──
  { t: "Shhh", a: "KISS OF LIFE", y: 2023, tags: ["confident", "cool", "smooth", "fierce"] },
  { t: "Bad News", a: "KISS OF LIFE", y: 2023, tags: ["confident", "smooth", "cool", "fun"] },
  { t: "Get Loud", a: "KISS OF LIFE", y: 2024, tags: ["hype", "confident", "energetic", "fierce"] },
  { t: "Lips Hips Kiss", a: "KISS OF LIFE", y: 2025, tags: ["confident", "smooth", "romantic", "fun"] },
  { t: "Who is she", a: "KISS OF LIFE", y: 2026, tags: ["confident", "cool", "mystical"] },
  { t: "SWEAT", a: "KISS OF LIFE", y: 2026, tags: ["hype", "energetic", "confident"] },
  // ── JEON SOMI ──
  { t: "BIRTHDAY", a: "JEON SOMI", y: 2019, tags: ["fun", "happy", "upbeat", "confident"] },
  { t: "What You Waiting For", a: "JEON SOMI", y: 2020, tags: ["confident", "upbeat", "romantic", "fun"] },
  { t: "XOXO", a: "JEON SOMI", y: 2021, tags: ["romantic", "fun", "cute", "upbeat"] },
  { t: "Fast Forward", a: "JEON SOMI", y: 2023, tags: ["upbeat", "romantic", "nostalgic", "fun"] },
  { t: "Ice Cream", a: "JEON SOMI", y: 2024, tags: ["cute", "fun", "happy", "upbeat"] },
  { t: "CLOSER", a: "JEON SOMI", y: 2025, tags: ["romantic", "confident", "smooth", "upbeat"] },
  // ── izna / A2O LITE ──
  { t: "IZNA", a: "izna", y: 2024, tags: ["confident", "fierce", "energetic"] },
  { t: "SIGN", a: "izna", y: 2025, tags: ["confident", "cool", "upbeat"] },
  { t: "Mamma Mia", a: "izna", y: 2025, tags: ["fun", "confident", "energetic", "upbeat"] },
  { t: "Metronome", a: "izna", y: 2026, tags: ["energetic", "confident", "fun"] },
  { t: "NEON", a: "A2O LITE", y: 2026, tags: ["energetic", "futuristic", "fun", "nostalgic"] },

  // ── Soloists, OSTs + more ──
  { t: "Beautiful", a: "Crush", y: 2017, tags: ["romantic", "soft", "beautiful", "warm"] },
  { t: "Any Song", a: "ZICO", y: 2020, tags: ["fun", "happy", "chill", "upbeat"] },
  { t: "SPOT! (feat. JENNIE)", a: "ZICO", y: 2024, tags: ["fun", "hype", "cool", "confident"] },
  { t: "How can I love the heartbreak, you're the one I love", a: "AKMU", y: 2019, tags: ["sad", "emotional", "soft", "beautiful"] },
  { t: "Love Lee", a: "AKMU", y: 2023, tags: ["happy", "cute", "romantic", "warm"] },
  { t: "Gashina", a: "SUNMI", y: 2017, tags: ["confident", "artistic", "cool", "emotional"] },
  { t: "Gotta Go", a: "CHUNG HA", y: 2019, tags: ["mystical", "sad", "artistic", "beautiful"] },
  { t: "LOVE SCENARIO", a: "iKON", y: 2018, tags: ["romantic", "happy", "nostalgic", "warm"] },
  { t: "Rollin'", a: "Brave Girls", y: 2017, tags: ["fun", "happy", "upbeat", "nostalgic"] }
];


// ──────────────────────────────────────────────
//  2b. GROUP TYPE for the "Girl groups / Boy groups" filter
//  Every artist in SONGS must be listed here (the test checks).
//  Soloists count with their side (Jungkook → boy, IU → girl).
//  "mixed" acts (like AKMU) only show up under "All".
//  Use the artist name without the "(BTS)" part.
// ──────────────────────────────────────────────
const GROUP_TYPES = {
  girl: [
    "BLACKPINK", "ROSÉ", "JENNIE", "LISA", "JISOO", "TWICE", "IU", "Red Velvet",
    "Girls' Generation", "TAEYEON", "2NE1", "Wonder Girls", "aespa", "ITZY", "NewJeans",
    "ILLIT", "LE SSERAFIM", "IVE", "(G)I-DLE", "BABYMONSTER", "MAMAMOO", "HWASA",
    "NMIXX", "STAYC", "KISS OF LIFE", "MEOVV", "Hearts2Hearts", "SUNMI", "CHUNG HA", "Brave Girls",
    "GFRIEND", "Davichi", "Heize", "BOL4", "LEE HI", "Baek Yerin", "BIBI", "WJSN", "OH MY GIRL", "LOONA", "JEON SOMI", "izna", "A2O LITE"
  ],
  boy: [
    "BTS", "Jungkook", "Jimin", "V", "Jin", "RM", "Agust D", "CORTIS", "EXO", "BAEKHYUN",
    "SHINee", "TAEMIN", "BIGBANG", "G-DRAGON", "TAEYANG", "Stray Kids", "SEVENTEEN",
    "TOMORROW X TOGETHER", "ENHYPEN", "NCT 127", "NCT DREAM", "NCT U", "ATEEZ", "DAY6",
    "ZEROBASEONE", "RIIZE", "TWS", "BOYNEXTDOOR", "SUPER JUNIOR", "2PM", "BTOB", "MONSTA X",
    "WINNER", "iKON", "Wanna One", "THE BOYZ", "TREASURE", "Crush", "ZICO",
    "j-hope", "D.O.", "LNGSHOT"
  ],
  mixed: ["AKMU"]
};


// ──────────────────────────────────────────────
//  3. SYNONYMS
//  Words people type → mood tags. The FIRST tag counts the most.
//  Phrases (two or more words) work too — they're checked before
//  single words. NEVER add self-harm words here (those go in SAFETY).
// ──────────────────────────────────────────────
const SYNONYMS = {
  // happy family
  happiness: ["happy", "upbeat"], joy: ["happy", "fun"], joyful: ["happy", "fun"],
  glad: ["happy", "warm"], cheerful: ["happy", "upbeat", "cute"], sunny: ["happy", "upbeat", "warm"],
  excited: ["upbeat", "energetic", "happy"], hyped: ["hype", "energetic"], pumped: ["hype", "energetic", "powerful"],
  silly: ["fun", "cute"], playful: ["fun", "cute", "upbeat"], bubbly: ["cute", "happy", "upbeat"],
  good: ["happy", "warm"], great: ["happy", "upbeat"], amazing: ["happy", "confident"],
  grateful: ["warm", "happy", "soft"], thankful: ["warm", "happy"], proud: ["confident", "powerful", "happy"],
  uplifting: ["happy", "upbeat", "warm"], hopeful: ["warm", "beautiful", "emotional"],
  vibrant: ["hype", "fun", "upbeat"], party: ["hype", "fun", "energetic"], dance: ["fun", "upbeat", "hype"],
  dancing: ["fun", "upbeat", "hype"], summer: ["happy", "fun", "upbeat"], sunshine: ["happy", "warm"],
  birthday: ["happy", "fun", "cute"], celebrate: ["happy", "fun", "hype"],

  // sad family
  sadness: ["sad", "emotional"], down: ["sad", "soft"], blue: ["sad", "chill"], upset: ["sad", "emotional"],
  crying: ["sad", "emotional"], cry: ["sad", "emotional"], tears: ["sad", "emotional"],
  heartbroken: ["sad", "romantic", "emotional"], heartbreak: ["sad", "romantic", "emotional"], breakup: ["sad", "romantic", "emotional"],
  "broken heart": ["sad", "romantic", "emotional"], "missing someone": ["nostalgic", "sad", "romantic"],
  "miss you": ["nostalgic", "sad", "romantic"], missing: ["nostalgic", "sad"],
  lonely: ["sad", "soft", "emotional"], alone: ["sad", "soft", "chill"], hurt: ["sad", "emotional"],
  melancholy: ["sad", "nostalgic", "emotional"], bittersweet: ["nostalgic", "sad", "beautiful"],
  homesick: ["nostalgic", "warm", "sad"], grieving: ["sad", "emotional", "soft"],
  disappointed: ["sad", "soft"], gloomy: ["sad", "dark"], rainy: ["sad", "chill", "soft"], rain: ["sad", "chill", "soft"],
  moody: ["emotional", "dark", "chill"], sensitive: ["emotional", "soft"], overwhelmed: ["soft", "chill", "emotional"],
  stressed: ["chill", "soft", "warm"], stress: ["chill", "soft", "warm"], anxious: ["soft", "chill", "warm"],
  anxiety: ["soft", "chill", "warm"], nervous: ["soft", "cute", "warm"], worried: ["soft", "warm", "chill"],
  tired: ["chill", "soft", "dreamy"], sleepy: ["soft", "dreamy", "chill"], exhausted: ["soft", "chill"],
  burnt: ["soft", "chill", "warm"], "burnt out": ["soft", "chill", "warm"], "burned out": ["soft", "chill", "warm"],
  bored: ["fun", "upbeat", "hype"], meh: ["chill", "fun"], numb: ["soft", "dreamy", "emotional"],

  // chill family
  calm: ["chill", "soft", "smooth"], relaxed: ["chill", "soft", "smooth"], relax: ["chill", "smooth", "soft"],
  relaxing: ["chill", "smooth", "soft"], peaceful: ["chill", "soft", "dreamy"], mellow: ["chill", "soft", "dreamy"],
  cozy: ["warm", "soft", "chill"], comfy: ["warm", "soft", "chill"], gentle: ["soft", "warm"],
  quiet: ["soft", "chill"], lazy: ["chill", "smooth"], study: ["chill", "soft", "smooth"],
  studying: ["chill", "soft", "smooth"], focus: ["chill", "smooth"], homework: ["chill", "smooth", "soft"],
  night: ["chill", "smooth", "dreamy"], "late night": ["chill", "smooth", "dreamy"], midnight: ["dreamy", "chill", "dark"],
  morning: ["happy", "warm", "soft"], "road trip": ["fun", "upbeat", "happy"], drive: ["smooth", "chill", "cool"],
  driving: ["smooth", "chill", "cool"], beach: ["chill", "fun", "happy"], vibes: ["chill", "cool"], vibing: ["chill", "cool", "smooth"],

  // hype family
  energy: ["energetic", "hype"], hyper: ["hype", "energetic", "fun"], gym: ["hype", "powerful", "energetic"],
  workout: ["hype", "powerful", "energetic"], running: ["energetic", "hype"], run: ["energetic", "hype"],
  motivated: ["powerful", "confident", "energetic"], motivation: ["powerful", "confident", "energetic"],
  strong: ["powerful", "confident", "fierce"], determined: ["powerful", "fierce", "confident"],
  epic: ["powerful", "intense", "hype"], loud: ["hype", "energetic", "intense"], wild: ["hype", "fun", "intense"],
  "main character": ["confident", "powerful", "cool"], boss: ["confident", "fierce", "cool"],
  slay: ["confident", "fierce", "cool"], slaying: ["confident", "fierce", "cool"], sassy: ["confident", "fierce", "fun"],
  savage: ["fierce", "confident", "intense"], bold: ["confident", "fierce"], brave: ["confident", "powerful"],

  // angry family
  angry: ["fierce", "intense", "dark"], mad: ["fierce", "intense"], furious: ["intense", "fierce", "dark"],
  annoyed: ["fierce", "cool"], frustrated: ["intense", "fierce"], rage: ["intense", "fierce", "dark"],
  revenge: ["fierce", "dark", "confident"], jealous: ["intense", "dark", "romantic"],

  // romantic family
  love: ["romantic", "warm"], "in love": ["romantic", "warm", "happy"], crush: ["romantic", "cute", "dreamy"],
  "falling for someone": ["romantic", "dreamy", "warm"], flirty: ["romantic", "fun", "confident"],
  sweet: ["cute", "romantic", "warm"], tender: ["soft", "romantic", "warm"], affectionate: ["warm", "romantic", "soft"],
  butterflies: ["romantic", "cute", "dreamy"], date: ["romantic", "cute", "warm"], kilig: ["romantic", "cute"],
  shy: ["cute", "soft", "romantic"], loved: ["warm", "romantic", "happy"],

  // cute / dreamy / nostalgic / dark / cool
  adorable: ["cute", "happy"], aesthetic: ["dreamy", "artistic", "beautiful"], artsy: ["artistic", "emotional", "dreamy"],
  pretty: ["beautiful", "soft"], magical: ["mystical", "dreamy"], fantasy: ["mystical", "dreamy"],
  spring: ["dreamy", "soft", "happy"], autumn: ["nostalgic", "chill", "soft"], fall: ["nostalgic", "chill", "soft"],
  winter: ["soft", "nostalgic", "warm"], snow: ["soft", "nostalgic", "beautiful"], christmas: ["warm", "happy", "soft"],
  floaty: ["dreamy", "soft"], daydreaming: ["dreamy", "soft"], dreaming: ["dreamy", "soft"],
  memories: ["nostalgic", "emotional"], throwback: ["nostalgic", "fun"], retro: ["nostalgic", "fun"], old: ["nostalgic"],
  childhood: ["nostalgic", "warm", "cute"], reminiscing: ["nostalgic", "emotional"],
  mysterious: ["mystical", "dark", "dreamy"], spooky: ["dark", "mystical"], halloween: ["dark", "mystical", "fun"],
  edgy: ["dark", "cool", "fierce"], villain: ["dark", "fierce", "intense"], "villain era": ["dark", "fierce", "confident"],
  chic: ["cool", "smooth", "confident"], sexy: ["confident", "smooth", "cool"], swag: ["cool", "confident"],
  unbothered: ["cool", "chill", "confident"], iconic: ["confident", "cool"], futuristic: ["futuristic", "cool"],
  space: ["futuristic", "dreamy", "mystical"], cyber: ["futuristic", "cool"], "sci fi": ["futuristic", "mystical"],
  deep: ["emotional", "artistic"], thoughtful: ["emotional", "soft", "artistic"], creative: ["artistic", "dreamy"],
  inspired: ["artistic", "powerful", "warm"], free: ["happy", "fun", "upbeat"], weird: ["fun", "artistic"],
  confused: ["dreamy", "emotional", "soft"], lost: ["dreamy", "sad", "emotional"]
};

// Words that join moods but aren't moods ("sad but hopeful" → sad, hopeful).
const CONNECTORS = [
  "but", "and", "yet", "with", "or", "so", "very", "really", "a", "an", "the", "i", "im", "i'm", "me", "my",
  "feel", "feeling", "feelings", "am", "is", "it", "kind", "kinda", "sort", "sorta", "of", "bit", "little",
  "pretty", "quite", "super", "lowkey", "highkey", "today", "rn", "now", "right", "just", "too", "also",
  "like", "mood", "moods", "vibe", "some", "something", "songs", "song", "music", "playlist", "mix", "for",
  "to", "in", "at", "about", "want", "need", "kpop", "k-pop", "+", "&", "/", "-", "ish", "lol", "omg", "ok", "okay"
];


// ──────────────────────────────────────────────
//  4. MESSAGES
// ──────────────────────────────────────────────
// One message per mood tag.
const MOOD_MESSAGES = {
  happy:      "Bright energy all the way. These songs will lift you right up. ✨",
  fun:        "Pure joy, no overthinking. Turn it up. 🎉",
  upbeat:     "A little bounce in every step. Let the beat carry you. 🎈",
  sad:        "For when you need music that truly understands. Let it all out. 🌧️",
  emotional:  "Big feelings, held gently. These songs know exactly what you mean. 💧",
  chill:      "Soft, easy, no pressure. Just you and a good song. 🌙",
  soft:       "Gentle and close, like something whispered just for you. 🤍",
  smooth:     "Effortless flow. Let it take you somewhere easy. 🌊",
  hype:       "You're ready. These songs will get you all the way there. 🔥",
  energetic:  "Battery at 100%. Move, jump, dance. Use it all. ⚡",
  powerful:   "These songs carry weight. Feel every note. 🎶",
  romantic:   "Tender and full of feeling, made for quiet, close moments. 🌸",
  warm:       "Like a hug in song form. Stay here a while. 🧡",
  cute:       "Sweet, bubbly, and full of charm. Impossible not to smile. 🍬",
  cool:       "Effortlessly you. These songs have that smooth, unshakeable energy. 🖤",
  confident:  "Main character energy. Walk like the music is following you. 💅",
  fierce:     "Unstoppable. Play these loud and don't look back. 💜",
  intense:    "No halfway. These songs go all in. 💥",
  dark:       "Deep, intense, and unapologetically complex. 🌑",
  mystical:   "A little magic, a little mystery. Step into another world. 🔮",
  dreamy:     "Soft focus, pastel skies, and a faraway feeling. 🌫️",
  nostalgic:  "A quiet ache for something you can't quite name. 🎞️",
  beautiful:  "Songs that make the ordinary feel like a movie scene. 💐",
  artistic:   "For the part of you that sees the world in colors. 🎨",
  futuristic: "Sleek, shiny, and a few years ahead of everyone. 🛸"
};

// Special messages for two moods together. Order doesn't matter:
// "sad+chill" also covers "chill sad". Use the mood TAG names.
const COMBO_MESSAGES = {
  "sad+warm":          "For when you're carrying something tender but still looking toward the light. 🌅",
  "chill+romantic":    "Soft and close, the kind of feeling you want to stay in forever. 🕯️",
  "beautiful+sad":     "There's something quietly stunning about music that hurts this beautifully. 💐",
  "cool+hype":         "Confident energy, no apologies. Turn it all the way up. 🔥",
  "dreamy+sad":        "Floating somewhere between longing and a kind of peace. 🌙",
  "romantic+sad":      "The kind of love that lingers long after it's gone. 🥀",
  "cute+happy":        "Pure sunshine. Genuinely impossible not to smile. ☀️",
  "emotional+fierce":  "Strong on the outside, soft on the inside. Both are true at once. 💜",
  "dark+dreamy":       "Shadowy and beautiful, like a dream you're not sure you want to wake from. 🖤",
  "chill+sad":         "Quiet and blue. Sometimes that's exactly where you need to be. 💙",
  "emotional+happy":   "Joy with depth behind it, the kind that makes your eyes water a little. 🌈",
  "confident+fierce":  "Nobody can tell you anything today. Own every second. 👑",
  "chill+happy":       "A slow, sunny afternoon kind of feeling. Stay in it. 🌤️",
  "cute+romantic":     "Butterflies, blushing, and replaying one message over and over. 💌",
  "happy+hype":        "Good mood, loud volume. This is your victory lap. 🏁",
  "nostalgic+sad":     "Missing a moment you can't go back to. These songs remember it too. 🎞️",
  "happy+nostalgic":   "Remembering the good days, and making room for more. 📷",
  "chill+dreamy":      "Clouds, quiet, and nowhere you have to be. ☁️",
  "dark+fierce":       "Villain era, but make it iconic. 🖤",
  "chill+cool":        "Unbothered and moving at your own pace. 😎",
  "romantic+warm":     "The cozy kind of love. Soft lights and softer songs. 🧡",
  "energetic+fun":     "Zero chill, all fun. Dance like nobody's grading you. 🪩",
  "dark+mystical":     "Midnight, candles, and a story that hasn't been told yet. 🔮",
  "soft+warm":         "Gentle songs for a gentle moment. Be easy on yourself. 🫶"
};


// ──────────────────────────────────────────────
//  5. SAFETY
//  If someone's words include a CRISIS phrase, a warm support card
//  shows at the top, with a gentle "comfort mix" underneath.
//  GENTLE phrases (often jokes, like "I'm dead 😂") show a small soft
//  note instead. Same lists and resources as Feeling Compass.
//  Please re-check these numbers are still correct now and then.
// ──────────────────────────────────────────────
const SAFETY = {
  title: "You matter, and you don't have to hold this alone.",
  intro: "Some of what you typed sounds really heavy. Whatever you're feeling right now, you deserve support from a real person, and it's okay to reach out even if you're not sure it's \"bad enough.\"",
  resources: [
    { name: "988 Suicide & Crisis Lifeline (US)", detail: "Call or text 988. Free, confidential, 24/7.", links: [["Call 988", "tel:988"], ["Text 988", "sms:988"]] },
    { name: "Crisis Text Line", detail: "Text HOME to 741741 to reach a trained crisis counselor.", links: [["Text HOME to 741741", "sms:741741?body=HOME"]] },
    { name: "Outside the US", detail: "Find a free helpline in your country.", links: [["findahelpline.com", "https://findahelpline.com"]] },
    { name: "In immediate danger?", detail: "Call your local emergency number (911 in the US) right away.", links: [] },
    { name: "Talk to a trusted adult", detail: "A parent, relative, school counselor, teacher, coach, or doctor. You can show them this screen if it's hard to find the words.", links: [] }
  ],
  comfortTags: ["warm", "soft", "beautiful"],
  comfortTitle: "If music helps right now, here are some gentle songs to keep you company.",
  crisisPhrases: [
    "kill myself", "killing myself", "suicide", "suicidal",
    "want to die", "wanna die", "end it all", "end it",
    "hurt myself", "hurting myself", "self harm", "self-harm", "selfharm",
    "cut myself", "cutting myself",
    "don't want to be here", "dont want to be here",
    "don't want to live", "dont want to live",
    "no reason to live", "better off without me", "better off dead",
    "kms", "unalive", "unalive myself", "unaliving", "unaliving myself",
    "end my life", "take my life",
    "want to disappear", "wanna disappear", "wish i was dead", "wish i were dead",
    "wish i wasn't alive", "wish i wasnt alive"
  ],
  gentleNote: "Some of your words sounded heavy. Maybe it's a joke, and that's okay. But if any part of it is real, you don't have to carry it alone.",
  gentlePhrases: [
    "dead", "dying", "kill me", "killing me",
    "i give up", "giving up", "can't do this anymore", "cant do this anymore",
    "can't anymore", "cant anymore", "hate my life", "hate myself",
    "what's the point", "whats the point", "no point anymore", "hopeless",
    "nobody cares", "no one cares", "done with everything", "done with life", "worthless"
  ]
};

if (typeof module !== "undefined" && module.exports) {
  module.exports = { COLORS, MOODS, NEIGHBORS, HINT_MOODS, SONGS, GROUP_TYPES, SYNONYMS, CONNECTORS, MOOD_MESSAGES, COMBO_MESSAGES, SAFETY };
}
