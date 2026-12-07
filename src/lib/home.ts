import type { Faq } from "@/lib/landings";

export const HOME_FAQS: Faq[] = [
  {
    q: "Is Audio to Text really free?",
    a: "Yes. The free engine runs on your own device and has no limits. The more accurate Gemini engine uses your own free Google API key, so neither you nor we pay anything within Google's free daily limit. There is no sign-up and no watermark.",
  },
  {
    q: "Which languages can it write?",
    a: "Tamil (in Tamil script), Tanglish (Tamil in English letters), English, Hindi, Telugu, Malayalam, Kannada, Marathi, Bengali, Urdu, Arabic, Spanish, French, German, Portuguese, Russian, Japanese, Korean, Chinese and Indonesian. “Auto detect” works too, and mixed speech like Tamil with English words is handled.",
  },
  {
    q: "Do I get the time of each line?",
    a: "Yes. Every line shows the second it starts. Click the time to play from there. Downloads with times include “Text with times”, SRT and VTT subtitles.",
  },
  {
    q: "Can I convert a video to text?",
    a: "Yes. Drop any MP4, MOV, MKV, WebM or other video. The sound is pulled out on your device and turned into text. You can also download just the audio as MP3.",
  },
  {
    q: "What is a Gemini API key and is it safe?",
    a: "It's a free key from Google AI Studio that lets this page use Google's Gemini model on your behalf. It is saved only in your browser and sent only to Google. You can remove it any time from the key button at the top.",
  },
  {
    q: "Do you upload or keep my files?",
    a: "No. We have no upload server. With the free engine the file never leaves your device. With Gemini, the sound goes straight from your browser to Google. Nothing is saved after you close the tab.",
  },
  {
    q: "How long can the recording be?",
    a: "There is no fixed limit. Long recordings are cut into one-minute parts at quiet moments. With Gemini, one hour usually takes a few minutes. The free engine is slower and depends on your device.",
  },
  {
    q: "Why is my Tamil text not perfect?",
    a: "Background music, noise, very fast talk and people speaking together make any engine miss words. Use the Gemini engine for Tamil, pick “Tamil” instead of “Auto”, and fix the few wrong words by clicking the line. For noisy files, clean them first with our free Noise Remover.",
  },
];
