import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import {
  X,
  PhoneCall,
  Play,
  Pause,
  Volume2,
  UserCheck,
  ArrowRight,
} from 'lucide-react';

interface IvrSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
  darkMode?: boolean;
}

export type IvrLanguage = 'hi' | 'en' | 'bn' | 'pa';

interface IvrLangConfig {
  code: IvrLanguage;
  nativeName: string;
  title: string;
  subtitle: string;
  meta: string;
  audioTitle: string;
  audioSubtitle: string;
  playLabel: string;
  pauseLabel: string;
  howToTitle: string;
  steps: {
    num: string;
    title: string;
    desc: string;
  }[];
  keypadTitle: string;
  pressWord: string;
  menuOptions: {
    key: string;
    title: string;
    desc: string;
  }[];
  callBtn: string;
  registerBtn: string;
}

const IVR_LANGUAGES: Record<IvrLanguage, IvrLangConfig> = {
  hi: {
    code: 'hi',
    nativeName: 'हिन्दी',
    title: 'किसान IVR हेल्पलाइन',
    subtitle: 'बिना स्मार्टफोन और इंटरनेट के किसी भी कीपैड फोन से मंडी सेवाएं पाएं।',
    meta: 'टोल-फ्री · 24×7 · कीपैड फोन पर उपलब्ध',
    audioTitle: 'हिंदी ऑडियो गाइड सुनें',
    audioSubtitle: 'पूरी प्रक्रिया आसान भाषा में सुनें',
    playLabel: 'सुनें',
    pauseLabel: 'रोकें',
    howToTitle: 'उपयोग कैसे करें (3 आसान चरण)',
    steps: [
      {
        num: '1',
        title: 'मोबाइल नंबर रजिस्टर करें',
        desc: 'पोर्टल या नजदीकी CSC केंद्र पर अपना 10 अंकों का नंबर एक बार दर्ज करें।',
      },
      {
        num: '2',
        title: '1800-180-1551 पर मुफ्त कॉल करें',
        desc: 'रजिस्टर्ड नंबर से किसी भी साधारण फोन से कॉल लगाएं।',
      },
      {
        num: '3',
        title: 'बटन दबाएं और SMS पाएं',
        desc: 'कीपैड से विकल्प चुनें। टोकन का SMS तुरंत आएगा, उसे मंडी गेट पर दिखाएं।',
      },
    ],
    keypadTitle: 'कॉल पर कौन सा बटन दबाएं',
    pressWord: 'दबाएं',
    menuOptions: [
      { key: '1', title: 'मंडी स्लॉट और टोकन बुक करें', desc: 'फसल और वजन दर्ज करें' },
      { key: '2', title: 'लाइव कतार की स्थिति जानें', desc: 'अपनी गाड़ी का नंबर देखें' },
      { key: '3', title: 'आज के सरकारी MSP भाव सुनें', desc: 'गेहूं, धान व अन्य फसलों के भाव' },
      { key: '4', title: 'बैंक भुगतान स्थिति जांचें', desc: 'e-J फॉर्म और DBT स्टेटस' },
      { key: '9', title: 'मंडी अधिकारी से बात करें', desc: 'सीधी हेल्पलाइन सहायता' },
    ],
    callBtn: '1800-180-1551 पर कॉल करें',
    registerBtn: 'मोबाइल रजिस्टर करें',
  },
  en: {
    code: 'en',
    nativeName: 'English',
    title: 'Farmer IVR Helpline',
    subtitle: 'Book mandi slots and check status from any basic keypad phone — no internet needed.',
    meta: 'Toll-Free · 24×7 · Works on any phone',
    audioTitle: 'Listen to Audio Guide (Hindi)',
    audioSubtitle: 'Hear a quick voice walkthrough of the steps',
    playLabel: 'Play',
    pauseLabel: 'Pause',
    howToTitle: 'How to Use (3 Simple Steps)',
    steps: [
      {
        num: '1',
        title: 'Register your mobile once',
        desc: 'Add your 10-digit mobile number on SmartProcure or at your nearest CSC centre.',
      },
      {
        num: '2',
        title: 'Call 1800-180-1551 for free',
        desc: 'Dial from your registered mobile using any basic keypad or smartphone.',
      },
      {
        num: '3',
        title: 'Press a number & get SMS',
        desc: 'Pick a menu option on your keypad and show the SMS token at the mandi gate.',
      },
    ],
    keypadTitle: 'What to Press on the Call',
    pressWord: 'Press',
    menuOptions: [
      { key: '1', title: 'Book Mandi Slot & Token', desc: 'Choose crop and quantity' },
      { key: '2', title: 'Check Live Queue Position', desc: 'Know your turn at the mandi' },
      { key: '3', title: "Hear Today's MSP Rates", desc: 'Official crop prices per quintal' },
      { key: '4', title: 'Check Bank Payment Status', desc: 'e-J Form and DBT transfer update' },
      { key: '9', title: 'Talk to a Mandi Officer', desc: 'Speak directly with support' },
    ],
    callBtn: 'Call 1800-180-1551',
    registerBtn: 'Register Mobile',
  },
  pa: {
    code: 'pa',
    nativeName: 'ਪੰਜਾਬੀ',
    title: 'ਕਿਸਾਨ IVR ਹੈਲਪਲਾਈਨ',
    subtitle: 'ਬਿਨਾਂ ਇੰਟਰਨੈੱਟ ਕਿਸੇ ਵੀ ਸਾਧਾਰਨ ਕੀਪੈਡ ਫ਼ੋਨ ਤੋਂ ਮੰਡੀ ਸੇਵਾਵਾਂ ਵਰਤੋ।',
    meta: 'ਟੋਲ-ਫ੍ਰੀ · 24×7 · ਹਰ ਫ਼ੋਨ ਤੇ ਉਪਲਬਧ',
    audioTitle: 'ਆਡੀਓ ਗਾਈਡ ਸੁਣੋ (ਹਿੰਦੀ)',
    audioSubtitle: 'ਪੂਰੀ ਪ੍ਰਕਿਰਿਆ ਆਵਾਜ਼ ਵਿੱਚ ਸੁਣੋ',
    playLabel: 'ਸੁਣੋ',
    pauseLabel: 'ਰੋਕੋ',
    howToTitle: 'ਵਰਤੋਂ ਕਿਵੇਂ ਕਰੀਏ (3 ਆਸਾਨ ਕਦਮ)',
    steps: [
      {
        num: '1',
        title: 'ਮੋਬਾਈਲ ਨੰਬਰ ਰਜਿਸਟਰ ਕਰੋ',
        desc: 'ਪੋਰਟਲ ਜਾਂ ਸੇਵਾ ਕੇਂਦਰ ਤੇ ਆਪਣਾ 10-ਅੰਕੀ ਨੰਬਰ ਇੱਕ ਵਾਰ ਦਰਜ ਕਰੋ।',
      },
      {
        num: '2',
        title: '1800-180-1551 ਤੇ ਮੁਫ਼ਤ ਕਾਲ ਕਰੋ',
        desc: 'ਰਜਿਸਟਰਡ ਨੰਬਰ ਤੋਂ ਕਿਸੇ ਵੀ ਕੀਪੈਡ ਫ਼ੋਨ ਰਾਹੀਂ ਕਾਲ ਲਗਾਓ।',
      },
      {
        num: '3',
        title: 'ਬਟਨ ਦਬਾਓ ਅਤੇ SMS ਪਾਓ',
        desc: 'ਕੀਪੈਡ ਤੋਂ ਸੇਵਾ ਚੁਣੋ। ਟੋਕਨ SMS ਆਵੇਗਾ, ਉਸਨੂੰ ਮੰਡੀ ਗੇਟ ਤੇ ਦਿਖਾਓ।',
      },
    ],
    keypadTitle: 'ਕਾਲ ਤੇ ਕਿਹੜਾ ਬਟਨ ਦਬਾਈਏ',
    pressWord: 'ਦਬਾਓ',
    menuOptions: [
      { key: '1', title: 'ਮੰਡੀ ਸਲਾਟ ਅਤੇ ਟੋਕਨ ਬੁੱਕ ਕਰੋ', desc: 'ਫ਼ਸਲ ਅਤੇ ਵਜ਼ਨ ਦਰਜ ਕਰੋ' },
      { key: '2', title: 'ਲਾਈਵ ਕਤਾਰ ਸਥਿਤੀ ਜਾਣੋ', desc: 'ਆਪਣੀ ਵਾਰੀ ਦਾ ਨੰਬਰ ਜਾਣੋ' },
      { key: '3', title: 'ਅੱਜ ਦੇ ਸਰਕਾਰੀ MSP ਭਾਅ ਸੁਣੋ', desc: 'ਕਣਕ, ਝੋਨੇ ਦੇ ਸਰਕਾਰੀ ਰੇਟ' },
      { key: '4', title: 'ਬੈਂਕ ਭੁਗਤਾਨ ਸਥਿਤੀ ਜਾਂਚੋ', desc: 'ਜੇ-ਫਾਰਮ ਅਤੇ DBT ਜਾਣਕਾਰੀ' },
      { key: '9', title: 'ਮੰਡੀ ਅਫ਼ਸਰ ਨਾਲ ਗੱਲ ਕਰੋ', desc: 'ਸਿੱਧੀ ਹੈਲਪਲਾਈਨ ਮਦਦ' },
    ],
    callBtn: '1800-180-1551 ਤੇ ਕਾਲ ਕਰੋ',
    registerBtn: 'ਮੋਬਾਈਲ ਰਜਿਸਟਰ ਕਰੋ',
  },
  bn: {
    code: 'bn',
    nativeName: 'বাংলা',
    title: 'কৃষক IVR হেল্পলাইন',
    subtitle: 'ইন্টারনেট ছাড়াই যেকোনো সাধারণ কিপ্যাড ফোন দিয়ে মন্ডির সেবা নিন।',
    meta: 'টোল-ফ্রি · 24×7 · সব ফোনে কাজ করে',
    audioTitle: 'অডিও গাইড শুনুন (হিন্দি)',
    audioSubtitle: 'সহজ ভাষায় পুরো নিয়ম শুনুন',
    playLabel: 'শুনুন',
    pauseLabel: 'থামান',
    howToTitle: 'কীভাবে ব্যবহার করবেন (৩টি সহজ ধাপ)',
    steps: [
      {
        num: '1',
        title: 'মোবাইল নম্বর রেজিস্টার করুন',
        desc: 'পোর্টালে বা কাছের CSC কেন্দ্রে আপনার ১০ সংখ্যার নম্বর একবার নথিভুক্ত করুন।',
      },
      {
        num: '2',
        title: '1800-180-1551 এ বিনামূল্যে কল করুন',
        desc: 'নথিভুক্ত নম্বর থেকে যেকোনো সাধারণ ফোন দিয়ে কল করুন।',
      },
      {
        num: '3',
        title: 'বোতাম চাপুন ও SMS পান',
        desc: 'কিপ্যাড থেকে সেবা বাছুন এবং টোকেনের SMS মন্ডি গেটে দেখান।',
      },
    ],
    keypadTitle: 'কলে কোন বোতাম চাপবেন',
    pressWord: 'চাপুন',
    menuOptions: [
      { key: '1', title: 'মন্ডি স্লট ও টোকেন বুক করুন', desc: 'ফসল ও ওজন নির্বাচন করুন' },
      { key: '2', title: 'লাইভ লাইনের অবস্থান জানুন', desc: 'আপনার গাড়ির ক্রম দেখুন' },
      { key: '3', title: 'আজকের সরকারি MSP দর শুনুন', desc: 'প্রতি কুইন্টাল সরকারি মূল্য' },
      { key: '4', title: 'ব্যাংক পেমেন্ট স্ট্যাটাস দেখুন', desc: 'e-J ফর্ম ও ব্যাংক টাকা' },
      { key: '9', title: 'মন্ডি কর্মকর্তার সাথে কথা বলুন', desc: 'সরাসরি হেল্পলাইন সহায়তা' },
    ],
    callBtn: '1800-180-1551 এ কল করুন',
    registerBtn: 'মোবাইল রেজিস্টার করুন',
  },
};

export const IvrSupportModal: React.FC<IvrSupportModalProps> = ({
  isOpen,
  onClose,
  darkMode = false,
}) => {
  const { i18n } = useTranslation();
  const [selectedLang, setSelectedLang] = React.useState<IvrLanguage>(() => {
    const lang = (i18n.language || 'en').slice(0, 2) as IvrLanguage;
    return ['hi', 'en', 'bn', 'pa'].includes(lang) ? lang : 'en';
  });

  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [duration, setDuration] = React.useState(49);

  React.useEffect(() => {
    if (isOpen) {
      const lang = (i18n.language || 'en').slice(0, 2) as IvrLanguage;
      if (['hi', 'en', 'bn', 'pa'].includes(lang)) {
        setSelectedLang(lang);
      }
    }
  }, [isOpen, i18n.language]);

  React.useEffect(() => {
    if (!isOpen && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
      setCurrentTime(0);
    }
  }, [isOpen]);

  const handleClose = () => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
    onClose();
  };

  const handleTogglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  };

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  if (!isOpen) return null;

  const config = IVR_LANGUAGES[selectedLang] || IVR_LANGUAGES.en;

  return (
    <div
      id="ivr-support-modal-backdrop"
      onClick={handleClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-xs overflow-y-auto"
    >
      <audio
        ref={audioRef}
        src="/ivr-guide-hindi.wav"
        preload="metadata"
        onTimeUpdate={() => {
          if (audioRef.current) setCurrentTime(audioRef.current.currentTime);
        }}
        onLoadedMetadata={() => {
          if (audioRef.current?.duration) setDuration(audioRef.current.duration);
        }}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
        }}
      />

      <div
        id="ivr-support-modal-container"
        onClick={(e) => e.stopPropagation()}
        className={`relative w-full max-w-xl rounded-2xl border p-5 sm:p-6 shadow-2xl my-6 max-h-[90vh] overflow-y-auto space-y-5 ${
          darkMode
            ? 'bg-neutral-950 border-neutral-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Close Button */}
        <button
          id="btn-close-ivr-modal"
          type="button"
          onClick={handleClose}
          className={`absolute top-4 right-4 p-2 rounded-lg transition-colors cursor-pointer ${
            darkMode
              ? 'text-slate-400 hover:text-white hover:bg-neutral-900'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
          }`}
          aria-label="Close IVR Support"
        >
          <X className="h-4 w-4" />
        </button>

        {/* 1. Header & Prominent Toll-Free Number */}
        <div className="pr-10 space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <PhoneCall className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold tracking-tight">
                {config.title}
              </h2>
              <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                {config.meta}
              </p>
            </div>
          </div>

          <p className={`text-sm leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            {config.subtitle}
          </p>

          {/* Language Switcher */}
          <div className="flex items-center gap-1.5 pt-1 flex-wrap">
            {(['hi', 'en', 'pa', 'bn'] as IvrLanguage[]).map((code) => {
              const active = selectedLang === code;
              return (
                <button
                  key={code}
                  id={`btn-ivr-lang-${code}`}
                  type="button"
                  onClick={() => setSelectedLang(code)}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                    active
                      ? 'bg-emerald-600 text-white'
                      : darkMode
                      ? 'bg-neutral-900 text-slate-300 hover:bg-neutral-800'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {IVR_LANGUAGES[code].nativeName}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2. Simple One-Tap Voice Guide */}
        <div
          className={`flex items-center justify-between gap-3 p-3.5 rounded-xl border ${
            darkMode
              ? 'bg-neutral-900 border-neutral-800'
              : 'bg-emerald-50/70 border-emerald-200/80'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg bg-emerald-600/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <Volume2 className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs sm:text-sm font-bold truncate">
                {config.audioTitle}
              </div>
              <div className={`text-xs truncate ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                {isPlaying
                  ? `${formatTime(currentTime)} / ${formatTime(duration)}`
                  : config.audioSubtitle}
              </div>
            </div>
          </div>

          <button
            id="btn-toggle-voice"
            type="button"
            onClick={handleTogglePlay}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shrink-0 transition-colors cursor-pointer"
          >
            {isPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5" />
                <span>{config.pauseLabel}</span>
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5 fill-current" />
                <span>{config.playLabel}</span>
              </>
            )}
          </button>
        </div>

        {/* 3. How to Use (3 Simple Steps) */}
        <div className="space-y-2.5">
          <h3 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            {config.howToTitle}
          </h3>
          <div className="space-y-2">
            {config.steps.map((step) => (
              <div
                key={step.num}
                className={`flex items-start gap-3 p-3 rounded-xl border ${
                  darkMode
                    ? 'bg-neutral-900/60 border-neutral-800'
                    : 'bg-slate-50/80 border-slate-200/80'
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {step.num}
                </span>
                <div>
                  <div className="text-sm font-bold leading-snug">{step.title}</div>
                  <p className={`text-xs mt-0.5 leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. Simple Keypad Options */}
        <div className="space-y-2.5">
          <h3 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
            {config.keypadTitle}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {config.menuOptions.map((opt) => (
              <div
                key={opt.key}
                className={`flex items-center gap-3 p-2.5 rounded-xl border ${
                  darkMode
                    ? 'bg-neutral-900/50 border-neutral-800'
                    : 'bg-white border-slate-200'
                }`}
              >
                <span className="w-8 h-8 rounded-lg bg-emerald-600 text-white font-mono font-extrabold text-sm flex items-center justify-center shrink-0">
                  {opt.key}
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-bold leading-snug">
                    {config.pressWord} {opt.key}: {opt.title}
                  </div>
                  <div className={`text-[11px] truncate ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                    {opt.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 5. Clear Actions */}
        <div className="pt-3 border-t border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center gap-2.5">
          <a
            id="btn-call-toll-free"
            href="tel:18001801551"
            className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm transition-colors cursor-pointer"
          >
            <PhoneCall className="h-4 w-4 shrink-0" />
            <span>{config.callBtn}</span>
          </a>

          <Link
            id="btn-register-mobile-link"
            to="/register"
            onClick={handleClose}
            className={`w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm border transition-colors ${
              darkMode
                ? 'border-neutral-700 bg-neutral-900 text-white hover:bg-neutral-800'
                : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-50'
            }`}
          >
            <UserCheck className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>{config.registerBtn}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </Link>
        </div>
      </div>
    </div>
  );
};
