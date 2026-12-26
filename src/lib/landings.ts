import { MORE_LANDINGS } from "@/lib/landings-more";

export type Faq = { q: string; a: string };

export type Landing = {
  slug: string;
  kind: "language" | "use";
  /** Short label for menus and footers. */
  menu: string;
  /** ≤60 characters, main search phrase first. */
  title: string;
  /** ≤160 characters. */
  description: string;
  h1: string;
  intro: string;
  language: string;
  sections: { h2: string; p: string[] }[];
  faqs: Faq[];
};

export const LANDINGS: Landing[] = [
  {
    slug: "tamil-audio-to-text",
    kind: "language",
    menu: "Tamil audio to text",
    title: "Tamil Audio to Text Free – Tamil Speech to Text Online",
    description: "Convert Tamil audio and video to Tamil text free, with the time of every line. Tamil script or Tanglish, TXT, SRT and Word. Runs in your browser.",
    h1: "Tamil audio to text, line by line with times",
    intro:
      "Upload a Tamil voice recording, song, interview or video and get the words back in clean Tamil script (தமிழ்), each line with the second it was spoken. Switch to Tanglish with one click.",
    language: "tamil",
    sections: [
      {
        h2: "Why Tamil speech to text is hard, and how we handle it",
        p: [
          "Tamil is spoken fast, people mix in English words, and the free speech models were trained mostly on English. Many tools write Tamil speech in Malayalam or Telugu letters, drop vowel signs, or invent news headlines over background music.",
          "Audio to Text fixes those problems for you. Tamil written in the wrong script is moved back to Tamil letters, broken vowel marks are cleaned, made-up lines over music are removed, and English words the speaker used stay in English. With the free Gemini engine (your own free Google key) the result is close to what a person would type.",
        ],
      },
      {
        h2: "What you get",
        p: [
          "Every line comes with its start time, so you can click a line and hear it again, fix a word, and move on. When you are done, download a plain Tamil text file, a text file with times, SRT or VTT subtitles for YouTube and Instagram, or a Word file you can open in Google Docs.",
          "If you need the same words in English letters for a caption or a WhatsApp message, press “Tanglish” and every Tamil line is rewritten the way people type Tamil on their phones.",
        ],
      },
      {
        h2: "Good uses",
        p: [
          "YouTube creators use it to make Tamil subtitles in minutes. Students turn recorded lectures into notes. Reporters and researchers transcribe Tamil interviews, and families save voice messages from grandparents as text. Song lovers use it to write down Tamil film song lyrics with the timing of each line.",
        ],
      },
    ],
    faqs: [
      { q: "Is the Tamil text in Tamil script?", a: "Yes. Pick “Tamil” and the text comes in Tamil script (தமிழ்). Pick “Tanglish” to get Tamil words written in English letters instead. You can also convert Tamil script to Tanglish after the result is ready." },
      { q: "Which engine is better for Tamil?", a: "The Gemini engine is much better for Tamil: it understands fast speech, slang and mixed Tamil-English. It is free with your own Google key. The free in-browser engine works without any key, but its Tamil accuracy is only medium." },
      { q: "Can it write Tamil song lyrics?", a: "Yes. Upload the song and choose Tamil. Gemini can follow sung words over music well; the free engine struggles with loud music. Every lyric line gets its time." },
      { q: "Is my Tamil recording uploaded to your server?", a: "No. With the free engine the audio never leaves your device. With Gemini it goes straight from your browser to Google using your own key. We never receive it." },
    ],
  },
  {
    slug: "tanglish-audio-to-text",
    kind: "language",
    menu: "Tanglish audio to text",
    title: "Tanglish Audio to Text – Tamil Speech in English Letters",
    description: "Turn Tamil speech into Tanglish text (Tamil in English letters) with times for every line. Free, online, for captions, WhatsApp and YouTube.",
    h1: "Tamil speech to Tanglish text",
    intro:
      "Most people type Tamil in English letters: “enna panra?”, “romba nalla irukku”. Upload Tamil audio or video and get it back exactly like that, with the time of every line, ready for captions and messages.",
    language: "tanglish",
    sections: [
      {
        h2: "What is Tanglish?",
        p: [
          "Tanglish is Tamil written with English letters, the way it is typed on WhatsApp, Instagram and YouTube comments. It is easier to read for people who speak Tamil but never learned the script, and it works on any keyboard.",
          "There is no single official spelling, so we follow the most common one: “naan” for நான், “vaanga” for வாங்க, “paakalaam” for பாக்கலாம். English words the speaker uses keep their normal spelling.",
        ],
      },
      {
        h2: "Two ways to get Tanglish",
        p: [
          "With the Gemini engine, the speech is written straight into Tanglish by the model, which gives the most natural spelling. With the free engine, the speech is first written in Tamil script and then changed to Tanglish by our converter, which runs on your device.",
          "Already have Tamil text? After any Tamil transcript is ready, press the Tanglish button to rewrite every line.",
        ],
      },
      {
        h2: "Where Tanglish helps",
        p: [
          "Reels and Shorts captions, meme pages, YouTube subtitles for viewers outside Tamil Nadu, notes for students who read English better than Tamil, and voice messages you want to forward as text.",
        ],
      },
    ],
    faqs: [
      { q: "Can I edit the Tanglish spelling?", a: "Yes. Click any line and type. Your changes go into every download (TXT, SRT, VTT, Word)." },
      { q: "Will English words stay in English?", a: "Yes. Words like “phone”, “meeting” or “super” that the speaker said in English stay as normal English words." },
      { q: "Does Tanglish work for songs?", a: "Yes. Pick Tanglish and upload the song. Each lyric line comes with its time, which is handy for lyric videos." },
      { q: "Is it free?", a: "Yes. The free engine needs nothing. The more accurate Gemini engine uses your own free Google API key, so it costs you nothing within Google's free daily limit." },
    ],
  },
  {
    slug: "english-audio-to-text",
    kind: "language",
    menu: "English audio to text",
    title: "English Audio to Text Free – Transcribe Audio Online",
    description: "Transcribe English audio and video to text free online, with timestamps for every line. Indian, US and UK accents. TXT, SRT, VTT and Word downloads.",
    h1: "English audio to text with timestamps",
    intro:
      "Turn English meetings, lectures, podcasts and videos into clean, punctuated text. Every line shows when it was said, and you can click it to listen again.",
    language: "english",
    sections: [
      {
        h2: "Built for real accents",
        p: [
          "Indian English, quick speakers and people who switch languages mid-sentence trip up many tools. The Gemini engine handles Indian, American, British and other accents well and adds proper punctuation. The free engine uses an English-only Whisper model that runs on your device and is good with clear speech.",
        ],
      },
      {
        h2: "From recording to document",
        p: [
          "Use “Text” to get clean paragraphs grouped by pauses and speakers, “Text with times” for notes you can jump back into, or SRT/VTT for subtitles. Turn on speaker labels with Gemini to see Speaker 1, Speaker 2 in interviews and calls.",
          "Search the transcript to find any word and jump straight to that moment in the audio.",
        ],
      },
    ],
    faqs: [
      { q: "How accurate is it?", a: "With clear English audio the Gemini engine is usually above 95% accurate. Noise, music and people talking over each other lower it. The free engine is a little less accurate but needs no key." },
      { q: "Can it tell who is speaking?", a: "Yes, with the Gemini engine. Turn on “Who is speaking” and each line gets a Speaker 1 / Speaker 2 label. You can rename them in the editor." },
      { q: "How long can the audio be?", a: "There is no fixed limit. Long files are cut into one-minute parts at quiet moments and done three at a time. A one-hour file takes a few minutes with Gemini." },
      { q: "Do you keep my files?", a: "No. Everything happens in your browser; with Gemini the audio goes straight to Google with your own key." },
    ],
  },
  {
    slug: "hindi-audio-to-text",
    kind: "language",
    menu: "Hindi audio to text",
    title: "Hindi Audio to Text Free – Hindi Speech to Text Online",
    description: "Convert Hindi audio and video to Hindi text (Devanagari) free, with the time of every line. Download TXT, SRT, VTT or Word. Works in your browser.",
    h1: "Hindi audio to text in Devanagari",
    intro: "Upload Hindi speech, a call recording, a video or a song and get Hindi text in Devanagari, line by line with times. English words people mix in stay in English.",
    language: "hindi",
    sections: [
      {
        h2: "Hindi, Hinglish and mixed speech",
        p: [
          "Everyday Hindi is full of English words. The Gemini engine writes Hindi words in Devanagari and keeps English words like “meeting” or “phone” in English letters, so the text reads the way people really speak.",
          "Choose the free engine to keep everything on your device. It works best on clear speech without music.",
        ],
      },
      {
        h2: "Subtitles and notes in minutes",
        p: ["Download SRT for YouTube, VTT for websites, or a Word file for notes and reports. Click any line to listen again and fix words before you export."],
      },
    ],
    faqs: [
      { q: "Is the output in Devanagari?", a: "Yes. Hindi words are written in Devanagari (हिन्दी). English words the speaker used stay in English letters." },
      { q: "Can I get Hinglish (Hindi in English letters)?", a: "Pick “Auto detect” or Hindi and then edit, or use our sister site Audio Translator to get an English translation." },
      { q: "Is it free?", a: "Yes. The free engine needs no account. The Gemini engine uses your own free Google key." },
    ],
  },
  {
    slug: "telugu-audio-to-text",
    kind: "language",
    menu: "Telugu audio to text",
    title: "Telugu Audio to Text Free – Telugu Speech to Text",
    description: "Convert Telugu audio and video to Telugu text free online, with timestamps for every line. TXT, SRT and Word downloads. No sign-up.",
    h1: "Telugu audio to text with timestamps",
    intro: "Get Telugu speech, interviews, songs and videos as Telugu text (తెలుగు), every line with its time. Click a line to hear it again.",
    language: "telugu",
    sections: [
      {
        h2: "Telugu script, done right",
        p: [
          "Telugu text comes out in Telugu script, with English words kept in English. The Gemini engine (free with your own Google key) is the best choice for Telugu; the free in-browser engine needs no key and keeps the audio on your device.",
        ],
      },
      {
        h2: "Make Telugu subtitles",
        p: ["Download an SRT file and upload it to YouTube, or burn it into a video with any editor. Each subtitle line already has the right start and end time."],
      },
    ],
    faqs: [
      { q: "Does it support Telugu songs?", a: "Yes. Gemini follows sung lyrics over music well. The free engine works better on speech." },
      { q: "Can I edit the text?", a: "Yes. Click any line, type, and the change goes into every download." },
      { q: "Where does my audio go?", a: "Nowhere but your browser with the free engine; straight to Google with your own key on the Gemini engine. Never to us." },
    ],
  },
  {
    slug: "malayalam-audio-to-text",
    kind: "language",
    menu: "Malayalam audio to text",
    title: "Malayalam Audio to Text Free – Speech to Text Online",
    description: "Convert Malayalam audio and video to Malayalam text free, with the time of every line. Download TXT, SRT, VTT or Word. In your browser.",
    h1: "Malayalam audio to text with timestamps",
    intro: "Upload Malayalam speech or video and get Malayalam text (മലയാളം) line by line, each with the second it was spoken.",
    language: "malayalam",
    sections: [
      {
        h2: "Clean Malayalam text",
        p: [
          "Malayalam has long words and fast speech. The Gemini engine handles both and keeps English words in English. The free engine runs on your device and is best for clear recordings.",
        ],
      },
      {
        h2: "Export the way you need",
        p: ["Plain text for notes, text with times for interviews, SRT and VTT for subtitles, and Word for documents."],
      },
    ],
    faqs: [
      { q: "Is it really free?", a: "Yes. The free engine has no limits besides your device's speed. Gemini uses your own free Google key and its daily free limit." },
      { q: "Can it handle Malayalam mixed with English?", a: "Yes. English words stay in English letters and Malayalam words are written in Malayalam script." },
      { q: "How do I get English from Malayalam audio?", a: "Use our sister site Audio Translator, which turns the speech into English text and English voice." },
    ],
  },
  {
    slug: "kannada-audio-to-text",
    kind: "language",
    menu: "Kannada audio to text",
    title: "Kannada Audio to Text Free – Kannada Speech to Text",
    description: "Convert Kannada audio and video to Kannada text free online, with timestamps for every line. TXT, SRT, VTT and Word. No sign-up.",
    h1: "Kannada audio to text with timestamps",
    intro: "Turn Kannada recordings and videos into Kannada text (ಕನ್ನಡ), one line at a time with the time it was said.",
    language: "kannada",
    sections: [
      {
        h2: "Kannada speech, written clearly",
        p: [
          "Kannada words are written in Kannada script and English words stay in English. Gemini is the most accurate engine; the free engine keeps everything on your device.",
        ],
      },
      {
        h2: "Ready for YouTube",
        p: ["Download SRT subtitles with correct timing and upload them in YouTube Studio under Subtitles."],
      },
    ],
    faqs: [
      { q: "Does it work on phones?", a: "Yes. It works in Chrome, Safari and other modern browsers on Android, iPhone and computers. The Gemini engine is fastest on phones." },
      { q: "Can I search the transcript?", a: "Yes. Type a word in the search box and every match is highlighted. Click a line to play from there." },
      { q: "Do you store anything?", a: "Only your Gemini key, and only in your own browser. Audio and text are never sent to us." },
    ],
  },
  {
    slug: "mp3-to-text",
    kind: "use",
    menu: "MP3 to text",
    title: "MP3 to Text Converter Free – Transcribe MP3 Online",
    description: "Convert MP3, WAV, M4A and other audio files to text free online. Every line with its time. Tamil, English, Hindi and more. TXT, SRT, Word.",
    h1: "MP3 to text converter",
    intro: "Drop an MP3, WAV, M4A, AAC, OGG, OPUS or FLAC file and get the spoken words as text, with the time of every line. No upload to our server, no sign-up.",
    language: "auto",
    sections: [
      {
        h2: "Every common audio format",
        p: [
          "MP3, WAV, M4A (iPhone voice memos), AAC, OGG, OPUS (WhatsApp voice notes), FLAC, WMA and AMR files all work. If your browser can't play a format, our built-in media engine reads it for you.",
        ],
      },
      {
        h2: "Pick a language or let it detect",
        p: [
          "Choose the language for the best result, or keep “Auto detect”. Mixed speech, like Tamil with English words, is handled by the Gemini engine.",
          "When the text is ready, click any line to replay it, fix words, and download TXT, SRT, VTT, Word or JSON.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a file size limit?", a: "No fixed limit. Very long files take longer, and the free engine needs more device memory for long files than the Gemini engine does." },
      { q: "Can I convert a video to text too?", a: "Yes. Use Video to Text, or just drop the video here. The sound is pulled out automatically." },
      { q: "Is the MP3 uploaded?", a: "No. The free engine works on your device. The Gemini engine sends the sound straight to Google with your own key." },
    ],
  },
  {
    slug: "whatsapp-audio-to-text",
    kind: "use",
    menu: "WhatsApp voice to text",
    title: "WhatsApp Audio to Text – Voice Note to Text Free",
    description: "Turn WhatsApp voice notes (.opus) into text free: Tamil, Tanglish, English, Hindi and more. Read long voice messages in seconds.",
    h1: "WhatsApp voice note to text",
    intro: "Got a long voice message you can't play out loud? Share or save it, drop it here and read it as text in seconds, in Tamil, Tanglish, English or any language.",
    language: "auto",
    sections: [
      {
        h2: "How to get a WhatsApp voice note onto this page",
        p: [
          "On Android: long-press the voice note, tap Share (or the three dots → Share) and save it to Files, then pick it here. On iPhone: long-press, tap Forward → Share → Save to Files. On WhatsApp Web or Desktop: hover over the note and choose Download.",
          "WhatsApp saves voice notes as .opus or .ogg files. Both work here.",
        ],
      },
      {
        h2: "Private by design",
        p: [
          "Voice notes are personal. With the free engine, the note is turned into text on your own phone or computer and never leaves it. With the Gemini engine, it goes only to Google using your own key.",
        ],
      },
    ],
    faqs: [
      { q: "Can I get the text in Tanglish?", a: "Yes. Pick Tanglish before you start, or press the Tanglish button on a Tamil result." },
      { q: "Does it work on my phone?", a: "Yes. Open audiototext.codelove.in in Chrome or Safari, tap Choose a file and pick the saved voice note." },
      { q: "Can I translate the voice note to English?", a: "Use our sister site Audio Translator to get English text and even an English voice." },
    ],
  },
  {
    slug: "srt-subtitle-generator",
    kind: "use",
    menu: "SRT subtitle generator",
    title: "SRT Subtitle Generator Free – Auto Subtitles from Video",
    description: "Make SRT and VTT subtitles from any video or audio free: Tamil, Tanglish, English, Hindi and more. Correct timing, edit before download.",
    h1: "Free SRT subtitle generator",
    intro: "Drop a video, get subtitles with correct timing, fix any word, and download SRT for YouTube, Premiere Pro, CapCut, VN or DaVinci Resolve, or VTT for the web.",
    language: "auto",
    sections: [
      {
        h2: "Subtitles in three steps",
        p: [
          "1. Drop your video (MP4, MOV, MKV, WebM…). 2. Pick the language and press Start. 3. Read through, click to fix words, and download SRT. Lines are kept short (a phrase or sentence each) so they fit on screen.",
        ],
      },
      {
        h2: "Upload to YouTube",
        p: [
          "In YouTube Studio open the video, go to Subtitles → Add language → Upload file → With timing, and pick the SRT. Subtitles help viewers who watch without sound and help YouTube understand your video.",
          "For burned-in captions on Shorts and Reels, import the SRT into CapCut, VN or Premiere and style it there, or try our Video Cut tool.",
        ],
      },
    ],
    faqs: [
      { q: "What is the difference between SRT and VTT?", a: "Both hold subtitle lines with times. SRT is the most widely supported (YouTube, editors, players). VTT is the web standard for HTML5 video. You can download both." },
      { q: "Can I make English subtitles for a Tamil video?", a: "Yes, with our sister site Audio Translator. It gives English lines with the same timing and an SRT download." },
      { q: "Are the subtitle times accurate?", a: "Each line starts and ends close to the spoken words. You can click a line to check it against the video before downloading." },
    ],
  },
  {
    slug: "interview-transcription",
    kind: "use",
    menu: "Interview transcription",
    title: "Free Interview Transcription – Who Said What, with Times",
    description: "Transcribe interviews, meetings, podcasts and calls free, with speaker labels and the time of every line. Tamil, English, Hindi and more.",
    h1: "Interview and meeting transcription",
    intro: "Upload an interview, meeting, podcast or class recording and get who said what, with the time of every line. Search it, fix it, and export to Word.",
    language: "auto",
    sections: [
      {
        h2: "Speaker labels",
        p: [
          "Turn on “Who is speaking” (Gemini engine) and every line gets Speaker 1, Speaker 2 and so on. Rename them with one click, for example to “Host” and “Guest”, and the new names go into every export.",
        ],
      },
      {
        h2: "Built for long recordings",
        p: [
          "Long recordings are cut at quiet moments into one-minute parts and done three at a time, so a one-hour meeting is usually ready in a few minutes. The progress bar shows each part as it finishes, and you can start reading the first lines while the rest is still working.",
          "Download “Text” for clean paragraphs, “Text with times” for quotes you can find again, or Word for reports.",
        ],
      },
    ],
    faqs: [
      { q: "Is it good enough for research quotes?", a: "It's a strong first draft. Always listen to the lines you quote: click the line to replay it and fix any word before you export." },
      { q: "Can I transcribe a Zoom or Google Meet recording?", a: "Yes. Download the recording (MP4 or M4A) and drop it here." },
      { q: "Is it confidential?", a: "Your recording is never sent to us. With the free engine it stays on your device; with Gemini it goes only to Google using your own key." },
    ],
  },
  ...MORE_LANDINGS,
];

export const getLanding = (slug: string) => {
  const l = LANDINGS.find((x) => x.slug === slug);
  if (!l) throw new Error(`Unknown landing ${slug}`);
  return l;
};
