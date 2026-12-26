import type { Landing } from "@/lib/landings";

export const MORE_LANDINGS: Landing[] = [
  {
    slug: "voice-recording-to-text",
    kind: "use",
    menu: "Voice recording to text",
    title: "Voice Recording to Text Free – Voice Memo to Text",
    description: "Convert a voice recording or iPhone voice memo to text free. Upload M4A, AAC, MP3 or AMR, get every line with its time, then copy or download it.",
    h1: "Voice recording to text",
    intro:
      "You talked it through on a walk and now you need it in writing. Drop the recording from your phone here and get your own words back as text you can edit, copy and send.",
    language: "auto",
    sections: [
      {
        h2: "Getting the recording off your phone",
        p: [
          "On iPhone, open Voice Memos, tap the recording, choose Share, then Save to Files. The file is an M4A. On most Android phones, open the Recorder app, tap Share and save it to Files; you'll get an M4A, MP3, AAC or AMR file. All of these work here.",
          "You can open this page on the phone itself and pick the file, or send it to your computer first. Long recordings are more comfortable on a computer, mainly because of memory.",
        ],
      },
      {
        h2: "Recording something new?",
        p: [
          "Hold the phone a hand's width from your mouth, turn off the fan, and leave a short pause between ideas. The pause gives cleaner sentences, and a quieter room helps more than any setting. If the recording is already noisy, clean it first with our free Noise Remover and use the cleaned file.",
        ],
      },
      {
        h2: "From loose thoughts to a usable note",
        p: [
          "Speech is messier than writing. Read through once, click any wrong word to fix it, and delete lines you don't need. Download “Text” for clean paragraphs, or Word if you want to keep writing.",
        ],
      },
    ],
    faqs: [
      { q: "Can I convert an iPhone voice memo to text?", a: "Yes. Share the memo to Files as an M4A, then choose it here. You don't need an app or an account." },
      { q: "Does it work for recorded phone calls?", a: "Yes, if you have the call as an audio file. Phone calls have thin sound, so expect a few more mistakes. Many places require you to tell the other person that you are recording." },
      { q: "Is my recording private?", a: "With the free engine, the recording stays on your device. With Gemini it goes from your browser to Google using your own key. It never reaches our server." },
    ],
  },
  {
    slug: "lecture-to-text",
    kind: "use",
    menu: "Lecture to text",
    title: "Lecture to Text Free – Turn Class Recordings into Notes",
    description: "Convert lecture recordings to text free. Every line keeps its time, so you can search the class, replay a hard part and make notes in Word.",
    h1: "Lecture recording to text, for faster notes",
    intro:
      "Listening to a one-hour class again takes an hour. Searching its transcript takes seconds. Upload the audio or video and jump straight to the part you missed.",
    language: "auto",
    sections: [
      {
        h2: "A quick way to make notes from a lecture",
        p: [
          "First, get the transcript and skim it from top to bottom. Second, click the lines you didn't follow and listen to just those. Third, download the Word file, cut it down to the main points and write them in your own words. That last step is the one that helps you remember.",
        ],
      },
      {
        h2: "Mixed-language classes",
        p: [
          "Many teachers explain in Tamil, Hindi or Telugu and use English for the technical words. Choose the main spoken language and the Gemini engine: it keeps English terms in English. The free engine finds mixed speech harder.",
          "Check names, formulas and numbers against the board or your textbook. Speech tools write what they hear, and “x squared” may come out as words.",
        ],
      },
      {
        h2: "Better sound from the back row",
        p: [
          "Sit near the front, put the phone on a book instead of the bare desk, and point its microphone at the teacher. Ask before you record: some colleges and teachers don't allow it.",
        ],
      },
    ],
    faqs: [
      { q: "Can it handle a two-hour lecture?", a: "Yes. The recording is cut into one-minute parts at quiet moments. For long classes the Gemini engine is much quicker; the free engine can take a long time on an older laptop." },
      { q: "Can I use a recorded Zoom or Google Meet class?", a: "Yes. Download the recording and drop the MP4 or M4A here." },
      { q: "Does it write a summary?", a: "No. It gives you the full words with times. You can paste the text into any AI chat to summarise it, or shorten it yourself." },
    ],
  },
  {
    slug: "podcast-to-text",
    kind: "use",
    menu: "Podcast to text",
    title: "Podcast to Text Free – Podcast Transcript Generator",
    description: "Make a free podcast transcript from your MP3 or WAV episode, with times and speaker labels. For show notes, blog posts, quotes and subtitles.",
    h1: "Podcast to text: a transcript for every episode",
    intro:
      "Upload the finished episode and get a transcript you can publish. Use it for show notes, chapter times, quote posts, and for listeners who would rather read.",
    language: "auto",
    sections: [
      {
        h2: "What to do with a podcast transcript",
        p: [
          "Put it on the episode page: people can find a topic by searching the page, and those who are deaf or hard of hearing can follow the conversation. The line times also make chapters easy. Find where the topic changes and copy the time.",
          "For video podcasts and clips, download SRT or VTT and add it as subtitles.",
        ],
      },
      {
        h2: "Hosts and guests",
        p: [
          "With the Gemini engine you can turn on speaker labels, so the transcript shows when the voice changes. It works best when people don't talk over each other. Read the labels once before you publish, since two similar voices can be mixed up.",
        ],
      },
      {
        h2: "Which file to upload",
        p: [
          "The final mix is fine, but the version without intro music usually gives cleaner text. MP3 at normal podcast quality is enough; a large WAV won't make the words more accurate.",
        ],
      },
    ],
    faqs: [
      { q: "Can I paste a Spotify or Apple Podcasts link?", a: "No. The tool works with files. Upload the episode file from your editor or your hosting account." },
      { q: "Can I publish the transcript as it is?", a: "Read it first. Names, brands and numbers are where mistakes hide, and a quick edit makes spoken sentences easier to read." },
      { q: "Is there a limit on episodes?", a: "We set none. The free engine depends on your device's speed, and the Gemini engine has Google's own daily free limit." },
    ],
  },
  {
    slug: "song-to-lyrics",
    kind: "use",
    menu: "Song to lyrics",
    title: "Song to Lyrics Free – Get Lyrics from Audio with Times",
    description: "Get lyrics from an audio file free. Upload an MP3, get each sung line with its time, fix it, and download SRT for lyric videos. Tamil, Hindi, English.",
    h1: "Song to lyrics, each line with its time",
    intro:
      "Upload a song and get the sung words as text, line by line. It suits your own tracks, covers and lyric videos, or a line you've never been able to make out.",
    language: "auto",
    sections: [
      {
        h2: "Why lyrics are harder than speech",
        p: [
          "Singers stretch vowels, drop word endings and compete with drums. A tool made for speech will guess, so treat the result as a first draft. Songs with a clear voice and light music come out well; loud rock, fast rap and heavy echo need more fixing.",
          "Use the Gemini engine for songs and choose the language instead of “Auto detect”. The free engine often loses the words when the music gets loud.",
        ],
      },
      {
        h2: "Making a lyric video",
        p: [
          "Fix the lines here first, because every correction goes into all the downloads. Then download the SRT file and import it into CapCut, Premiere Pro, DaVinci Resolve or YouTube. The times come along, so you only adjust a few lines by ear.",
        ],
      },
      {
        h2: "A note on copyright",
        p: [
          "Lyrics belong to the people who wrote them. Writing them down for yourself is one thing; publishing someone else's lyrics usually needs permission. With your own songs you're free to do as you like.",
        ],
      },
    ],
    faqs: [
      { q: "Can it write Tamil or Hindi song lyrics?", a: "Yes. Choose Tamil or Hindi for the original script, or Tanglish to get Tamil lyrics in English letters." },
      { q: "Does it look the song up online?", a: "No. It only listens to your file, so it also works for unreleased songs and your own recordings." },
      { q: "Can I get an LRC file?", a: "Not directly. You can download SRT, VTT or text with times. SRT works in most video editors." },
    ],
  },
  {
    slug: "bengali-audio-to-text",
    kind: "language",
    menu: "Bengali audio to text",
    title: "Bengali Audio to Text Free – Bangla Speech to Text",
    description: "Convert Bengali (Bangla) audio and video to text free, in বাংলা script with the time of every line. Download TXT, SRT subtitles or Word.",
    h1: "Bengali audio to text in বাংলা script",
    intro:
      "Upload a Bangla voice note, interview, class or video and read it in proper Bengali script, with the time each line was spoken.",
    language: "bengali",
    sections: [
      {
        h2: "Kolkata, Dhaka and everything between",
        p: [
          "Bangla changes a lot from place to place. Standard speech from Kolkata or Dhaka comes out best. Strong regional forms such as Sylheti or Chittagonian differ so much from standard Bangla that you should expect to correct more lines.",
        ],
      },
      {
        h2: "Conjunct letters and vowel signs",
        p: [
          "Joined letters like ক্ষ, ঙ্ক or ন্ত are where weak tools break. Text here is saved as normal Unicode, so you can search it, paste it into Word or Google Docs and use it on YouTube without a special font.",
          "For the best spelling use the Gemini engine with your own free Google key. The free engine needs no key but makes more mistakes in Bengali.",
        ],
      },
    ],
    faqs: [
      { q: "Do I get Bengali script or English letters?", a: "Bengali script (বাংলা). English words said by the speaker may stay in English letters." },
      { q: "Can I make Bangla subtitles for YouTube?", a: "Yes. Download the SRT file and upload it in YouTube Studio under Subtitles, with the language set to Bangla." },
      { q: "Can I translate it to English?", a: "This site keeps the language that was spoken. For English text or an English voice, use our sister site Audio Translator." },
    ],
  },
  {
    slug: "marathi-audio-to-text",
    kind: "language",
    menu: "Marathi audio to text",
    title: "Marathi Audio to Text Free – Marathi Speech to Text",
    description: "Convert Marathi audio and video to text free, in Devanagari (मराठी) with the time of every line. For meetings, interviews, news and subtitles.",
    h1: "Marathi audio to text in Devanagari",
    intro:
      "Marathi recordings often come back from other tools as Hindi. Choose Marathi here and get मराठी text, line by line, with times.",
    language: "marathi",
    sections: [
      {
        h2: "Why choosing the language matters",
        p: [
          "Marathi and Hindi share a script and many words, so automatic detection can mix them up, especially in short clips. This page starts with Marathi already selected. Leave it there unless the speaker really switches to Hindi.",
          "Look out for आहे and है, or नाही and नहीं, when you check the text. If Hindi forms keep showing up, run the file again with the Gemini engine.",
        ],
      },
      {
        h2: "Where people use it",
        p: [
          "Local reporters type up interviews, housing societies and gram panchayats write minutes from a recording, students turn classes into notes, and creators add Marathi subtitles to Reels and YouTube videos.",
        ],
      },
    ],
    faqs: [
      { q: "Does it understand village Marathi?", a: "Partly. Standard speech from Pune or Mumbai works best. Varhadi, Malvani and other strong dialects need more correction." },
      { q: "Can I open the result in Word?", a: "Yes. Download the Word file. The text is Unicode Devanagari, so it opens without a special Marathi font." },
      { q: "Is it free?", a: "Yes. The free engine has no key and no limit from us. Gemini runs on your own free Google key within Google's daily limit." },
    ],
  },
  {
    slug: "urdu-audio-to-text",
    kind: "language",
    menu: "Urdu audio to text",
    title: "Urdu Audio to Text Free – Urdu Speech to Text Online",
    description: "Convert Urdu audio and video to text free, in اردو script with the time of every line. For interviews, lectures, voice notes and subtitles.",
    h1: "Urdu audio to text in اردو script",
    intro:
      "Upload an Urdu voice note, talk, interview or drama clip and get it written in Urdu script, with the time beside each line.",
    language: "urdu",
    sections: [
      {
        h2: "Urdu script, not Hindi",
        p: [
          "Everyday Urdu and Hindi sound nearly the same, so many tools write Urdu speech in Devanagari. This page asks for Urdu from the start. If you do want Devanagari, use the Hindi page with the same file.",
        ],
      },
      {
        h2: "Reading and moving the text",
        p: [
          "Urdu runs right to left. If a line looks jumbled after you paste it, set the paragraph direction to right-to-left in Word or Google Docs. The letters are correct; only the direction is off. For the flowing Nastaliq look, choose a font such as Noto Nastaliq Urdu.",
        ],
      },
      {
        h2: "Poetry and formal speech",
        p: [
          "Ghazals, sermons and news use many Persian and Arabic words. Use the Gemini engine for these and check names and verses against a trusted source before you share them.",
        ],
      },
    ],
    faqs: [
      { q: "Can I get Roman Urdu?", a: "Not from this tool. The text comes in Urdu script." },
      { q: "Does it work with Pakistani and Indian accents?", a: "Yes, both. Clear sound matters more than the accent." },
      { q: "Can I make Urdu subtitles?", a: "Yes. Download SRT or VTT. Most players show right-to-left subtitles correctly, but play a few lines to check before you publish." },
    ],
  },
];
