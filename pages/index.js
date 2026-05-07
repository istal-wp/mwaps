import { useState, useEffect } from "react";
import Head from "next/head";

// SVG Icons
const IconSuspicious = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* Left eye - squinting */}
    <path d="M16 22 Q19 19 22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    {/* Right eye - normal */}
    <circle cx="36" cy="22" r="2.5" fill="currentColor"/>
    <circle cx="37.2" cy="21" r="0.8" fill="white"/>
    {/* Raised left eyebrow */}
    <path d="M13 17 Q19 13 23 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Right eyebrow normal */}
    <path d="M32 17 Q36 14 40 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Flat mouth */}
    <path d="M20 37 Q28 35 36 37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
  </svg>
);

const IconInvestigating = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* Both eyes squinting */}
    <path d="M14 22 Q18 18 22 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    <path d="M32 22 Q36 18 40 22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    {/* Both eyebrows raised & furrowed */}
    <path d="M13 16 Q18 12 22 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M32 15 Q37 12 42 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Thinking mouth */}
    <path d="M20 38 Q28 34 36 38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Magnifying glass hint */}
    <circle cx="40" cy="40" r="5" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.5"/>
    <path d="M44 44 L48 48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" opacity="0.5"/>
  </svg>
);

const IconSad = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="20" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="36" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="21.2" cy="23" r="0.8" fill="white"/>
    <circle cx="37.2" cy="23" r="0.8" fill="white"/>
    {/* Sad eyebrows */}
    <path d="M14 18 Q18 21 22 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M32 19 Q36 21 40 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Sad mouth */}
    <path d="M20 38 Q28 33 36 38" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Tear drop */}
    <ellipse cx="20" cy="31" rx="1.2" ry="2" fill="currentColor" opacity="0.4"/>
  </svg>
);

const IconRelief = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="20" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="36" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="21.2" cy="23" r="0.8" fill="white"/>
    <circle cx="37.2" cy="23" r="0.8" fill="white"/>
    {/* Relieved smile */}
    <path d="M19 35 Q28 42 37 35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none"/>
    {/* Sweat drop */}
    <path d="M42 14 Q44 11 46 14 Q46 17 44 17 Q42 17 42 14Z" fill="currentColor" opacity="0.3"/>
  </svg>
);

const IconSalute = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="26" cy="28" r="22" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="26" cy="28" r="22" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="19" cy="25" r="2" fill="currentColor"/>
    <circle cx="31" cy="25" r="2" fill="currentColor"/>
    <circle cx="20" cy="24.2" r="0.7" fill="white"/>
    <circle cx="32" cy="24.2" r="0.7" fill="white"/>
    {/* Straight mouth */}
    <path d="M18 34 L32 34" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    {/* Hand saluting */}
    <path d="M36 8 L50 14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
    <path d="M36 8 Q38 6 40 8 L50 14 Q48 16 46 14 Z" fill="currentColor" opacity="0.2" stroke="currentColor" strokeWidth="1" strokeLinejoin="round"/>
  </svg>
);

const IconWorried = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="20" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="36" cy="24" r="2.5" fill="currentColor"/>
    {/* Worried eyes - wide */}
    <circle cx="21.2" cy="23" r="0.8" fill="white"/>
    <circle cx="37.2" cy="23" r="0.8" fill="white"/>
    {/* Worried eyebrows */}
    <path d="M15 18 Q18 21 22 19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M32 19 Q36 21 40 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Wavy worried mouth */}
    <path d="M20 37 Q23 34 26 37 Q29 40 32 37 Q35 34 36 37" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Sweat */}
    <path d="M43 16 Q44.5 13 46 16 Q46 19 44.5 19 Q43 19 43 16Z" fill="currentColor" opacity="0.35"/>
  </svg>
);

const IconPleading = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    {/* Big pleading eyes */}
    <circle cx="20" cy="25" r="5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="36" cy="25" r="5" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="20" cy="25" r="2.5" fill="currentColor"/>
    <circle cx="36" cy="25" r="2.5" fill="currentColor"/>
    <circle cx="21.5" cy="23.5" r="1.2" fill="white"/>
    <circle cx="37.5" cy="23.5" r="1.2" fill="white"/>
    {/* Pleading eyebrows */}
    <path d="M14 17 Q18 14 22 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    <path d="M32 17 Q36 14 40 17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Small quivering mouth */}
    <path d="M21 40 Q28 36 35 40" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
    {/* Tears pooling */}
    <ellipse cx="15" cy="33" rx="2" ry="1" fill="currentColor" opacity="0.3"/>
    <ellipse cx="41" cy="33" rx="2" ry="1" fill="currentColor" opacity="0.3"/>
  </svg>
);

const IconSilent = () => (
  <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none" opacity="0.12"/>
    <circle cx="28" cy="28" r="26" stroke="currentColor" strokeWidth="1.5" fill="none"/>
    <circle cx="20" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="36" cy="24" r="2.5" fill="currentColor"/>
    <circle cx="21.2" cy="23" r="0.8" fill="white"/>
    <circle cx="37.2" cy="23" r="0.8" fill="white"/>
    {/* Straight line mouth - silent */}
    <path d="M19 36 L37 36" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    {/* Zipper marks on mouth */}
    <circle cx="22" cy="36" r="0.8" fill="currentColor" opacity="0.5"/>
    <circle cx="26" cy="36" r="0.8" fill="currentColor" opacity="0.5"/>
    <circle cx="30" cy="36" r="0.8" fill="currentColor" opacity="0.5"/>
    <circle cx="34" cy="36" r="0.8" fill="currentColor" opacity="0.5"/>
  </svg>
);

// Screens config
const SCREENS = {
  s1: {
    icon: <IconSuspicious />,
    q: "May kalandian ka ba ngayon? O may fling?",
    sub: "tanong lang. walang judgement.",
    buttons: [
      { label: "Meron", icon: <IconWorried />, cls: "btn-red", next: "s2yes" },
      { label: "Wala naman", icon: <IconRelief />, cls: "btn-green", next: "s2no" },
    ],
  },
  s2yes: {
    icon: <IconInvestigating />,
    q: "Sigurado ka? Meron talaga?",
    sub: "okay lang. honest lang.",
    buttons: [
      { label: "Oo, meron", icon: <IconWorried />, cls: "btn-red", action: "letter-meron" },
      { label: "Ay wala pala", icon: <IconRelief />, cls: "btn-green", next: "s2no" },
    ],
  },
  s2no: {
    icon: <IconInvestigating />,
    q: "Wala talaga? Sure?",
    sub: "mag-isip mabuti ha.",
    buttons: [
      { label: "Wala talaga", icon: <IconSalute />, cls: "btn-gold", action: "letter-wala" },
      { label: "Ay... meron pala", icon: <IconWorried />, cls: "btn-red", next: "s2yes" },
    ],
  },
};

const HINDI_LINES = [
  "Ah... hindi? Sure ka?",
  "Talaga? Hindi talaga?",
  "Okay... pero baka naman?",
  "Hindi pa rin? Kahit konting chance?",
  "Grabe naman. Wala talaga?",
  "Sigurado ka pa rin?",
  "Ay nako. Last time na 'to, promise. Hindi?",
  "Ha? Talaga 'yan?",
  "Okay fine. Pero... hindi talaga?",
];

const EWAN_LINES = [
  "Ewan? Ibig sabihin may chance pa! Pwede?",
  "Ewan pa rin? Sige, mag-isip ka pa.",
  "Ewan ulit? Okay lang, nandito lang ako.",
  "Ewan pa rin talaga? Okay...",
  "Ayos lang 'yon. Kahit kelan, nandito.",
];

const LETTER_PARAGRAPHS = [
  "Sorry if hindi ako nakapag-respond noong time na kailangan mo ng explanation ko regarding that matter.",
  "Sobrang iba rin kasi ng naging impact no'n sa'kin, and instead na kausapin ka for clarification, ang naisip ko lang na solution that time was to restrict you.",
  "Alam ko na hindi biro 'yon, and sorry kasi sobrang harsh no'ng move na 'yon.",
  "Gusto ko lang din ipaalam sa'yo na wala pa akong nakausap ever since na hindi na tayo nag-usap.",
  "Although sobrang tagal na no'n, gusto ko lang talaga magkaroon ng peace of mind, kaya ko ginawa 'to.",
  "I sincerely apologize.",
  "Sobrang niro-root at chine-cherish pa rin kita hanggang ngayon.",
  "And if pwede lang bumalik sa time na 'yon, sana ginawa ko na lang 'yon instead of shutting you out.",
];

export default function Home() {
  const [screen, setScreen] = useState("s1");
  const [showLetter, setShowLetter] = useState(false);
  const [letterPath, setLetterPath] = useState(null);
  const [visiblePs, setVisiblePs] = useState([]);
  const [showSign, setShowSign] = useState(false);
  const [showEnding, setShowEnding] = useState(false);
  const [endingQ, setEndingQ] = useState("Pwede pa ba ako bumalik para ayusin tayo?");
  const [endingFading, setEndingFading] = useState(false);
  const [reply, setReply] = useState("");
  const [showReply, setShowReply] = useState(false);
  const [done, setDone] = useState(false);
  const [showHindi, setShowHindi] = useState(true);
  const [showEwan, setShowEwan] = useState(true);
  const [hindiCount, setHindiCount] = useState(0);
  const [ewanCount, setEwanCount] = useState(0);
  const [dateStr, setDateStr] = useState("");

  useEffect(() => {
    setDateStr(new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }));
  }, []);

  function go(id) {
    setScreen(id);
  }

  function openLetter(path) {
    setLetterPath(path);
    setShowLetter(true);
    LETTER_PARAGRAPHS.forEach((_, i) => {
      setTimeout(() => setVisiblePs((p) => [...p, i]), 300 + i * 420);
    });
    const totalDelay = 300 + LETTER_PARAGRAPHS.length * 420 + 300;
    setTimeout(() => {
      setShowSign(true);
      if (path === "wala") {
        setTimeout(() => setShowEnding(true), 800);
      }
    }, totalDelay);
  }

  function handleBtn(btn) {
    if (btn.action === "letter-meron") openLetter("meron");
    else if (btn.action === "letter-wala") openLetter("wala");
    else if (btn.next) go(btn.next);
  }

  function fadeEndingQ(newText, cb) {
    setEndingFading(true);
    setTimeout(() => {
      setEndingQ(newText);
      setEndingFading(false);
      if (cb) cb();
    }, 300);
  }

  function doShowReply(msg) {
    setShowReply(false);
    setTimeout(() => {
      setReply(msg);
      setShowReply(true);
    }, 200);
  }

  function answerOo() {
    setDone(true);
    doShowReply("Salamat. Gagawin ko lahat para maging okay tayo. 🫶");
  }

  function answerHindi() {
    const next = hindiCount;
    if (next < HINDI_LINES.length) {
      fadeEndingQ(HINDI_LINES[next]);
      setHindiCount(next + 1);
      setShowReply(false);
      setReply("");
    } else {
      setShowHindi(false);
      setShowEwan(false);
      fadeEndingQ("Sige na please. Oo na lang. 🥺");
      setShowReply(false);
      setReply("");
    }
  }

  function answerEwan() {
    const next = ewanCount;
    if (next < EWAN_LINES.length) {
      fadeEndingQ(EWAN_LINES[next]);
      setEwanCount(next + 1);
      setShowReply(false);
      setReply("");
    } else {
      setShowHindi(false);
      setShowEwan(false);
      fadeEndingQ("Sige na please. Oo na lang. 🥺");
      setShowReply(false);
      setReply("");
    }
  }

  const cfg = SCREENS[screen];

  return (
    <>
      <Head>
        <title>Para sa'yo</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Mono:wght@300;400&display=swap" rel="stylesheet" />
      </Head>

      <div className="page">
        <div className="wrap">
          {!showLetter && (
            <div className="screen">
              <span className={`icon-wrap bob`}>{cfg.icon}</span>
              <p className="q">{cfg.q}</p>
              <p className="sub">{cfg.sub}</p>
              <div className="btn-row">
                {cfg.buttons.map((btn, i) => (
                  <button key={i} className={`btn ${btn.cls}`} onClick={() => handleBtn(btn)}>
                    <span className="btn-icon">{btn.icon}</span>
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {showLetter && (
            <div className="letter">
              <div className="ldate">{dateStr}</div>
              <div className="lsalute">Para sa'yo,</div>
              <div className="lbody">
                {LETTER_PARAGRAPHS.map((p, i) => (
                  <p key={i} className={`lp${visiblePs.includes(i) ? " show" : ""}`}>{p}</p>
                ))}
              </div>
              <div className={`lsign${showSign ? " show" : ""}`}>— Sana mabasa mo 'to.</div>

              {letterPath === "wala" && (
                <div className={`ending${showEnding ? " show" : ""}`}>
                  <p className={`ending-q${endingFading ? " fading" : ""}`}>{endingQ}</p>
                  <div className="ending-btns">
                    {!done && (
                      <button className="btn btn-green" onClick={answerOo}>
                        <span className="btn-icon sm"><IconPleading /></span>
                        Oo
                      </button>
                    )}
                    {!done && showHindi && (
                      <button className="btn btn-red" onClick={answerHindi}>
                        <span className="btn-icon sm"><IconSad /></span>
                        Hindi
                      </button>
                    )}
                    {!done && showEwan && (
                      <button className="btn btn-plain" onClick={answerEwan}>
                        <span className="btn-icon sm"><IconSilent /></span>
                        Ewan ko pa
                      </button>
                    )}
                  </div>
                  <p className={`reply${showReply ? " show" : ""}`}>{reply}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style jsx global>{`
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --cream: #FAF7F2;
          --ink: #2C2416;
          --ink-soft: #7A6E60;
          --ink-faint: #C4BBB0;
          --gold: #A0701E;
          --gold-bg: #FDF3E3;
          --gold-border: #E8C98A;
          --green: #3B6D11;
          --green-bg: #EEF7E4;
          --green-border: #96CC6A;
          --red: #A32D2D;
          --red-bg: #FAECEC;
          --red-border: #E8A0A0;
          --border: #E8E2DA;
        }

        html, body { min-height: 100vh; background: var(--cream); }

        .page {
          min-height: 100vh;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding: 3rem 1rem 4rem;
          background:
            radial-gradient(ellipse 70% 50% at 20% 10%, #F0E8D840 0%, transparent 60%),
            radial-gradient(ellipse 60% 40% at 80% 90%, #E8D4BC30 0%, transparent 60%),
            var(--cream);
        }

        .wrap {
          width: 100%;
          max-width: 500px;
          font-family: 'Lora', Georgia, serif;
        }

        /* Screens */
        .screen {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          gap: 1.25rem;
          animation: fadeUp 0.5s ease both;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .icon-wrap {
          display: block;
          color: var(--ink);
          opacity: 0.75;
        }

        .icon-wrap.bob {
          animation: bob 3.5s ease-in-out infinite;
        }

        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-9px); }
        }

        .q {
          font-size: 1.25rem;
          font-weight: 400;
          color: var(--ink);
          line-height: 1.75;
          max-width: 380px;
        }

        .sub {
          font-family: 'DM Mono', monospace;
          font-size: 0.65rem;
          color: var(--ink-faint);
          letter-spacing: 0.18em;
          text-transform: lowercase;
        }

        .btn-row {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 0.25rem;
        }

        .btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.6rem 1.4rem;
          border-radius: 10px;
          border: 1px solid var(--border);
          background: white;
          color: var(--ink);
          font-family: 'Lora', Georgia, serif;
          font-size: 0.95rem;
          cursor: pointer;
          transition: background 0.15s, transform 0.1s, box-shadow 0.15s;
          box-shadow: 0 1px 3px rgba(0,0,0,0.05);
        }

        .btn:hover { transform: translateY(-1px); box-shadow: 0 3px 8px rgba(0,0,0,0.08); }
        .btn:active { transform: scale(0.97) translateY(0); }

        .btn-icon {
          display: flex;
          align-items: center;
          opacity: 0.8;
        }

        .btn-icon svg { width: 28px; height: 28px; }
        .btn-icon.sm svg { width: 22px; height: 22px; }

        .btn-green {
          border-color: var(--green-border);
          color: var(--green);
          background: var(--green-bg);
        }
        .btn-green:hover { background: #DFF0C8; }

        .btn-red {
          border-color: var(--red-border);
          color: var(--red);
          background: var(--red-bg);
        }
        .btn-red:hover { background: #F5D3D3; }

        .btn-gold {
          border-color: var(--gold-border);
          color: var(--gold);
          background: var(--gold-bg);
        }
        .btn-gold:hover { background: #F5E0B0; }

        .btn-plain {
          border-color: var(--border);
          color: var(--ink-soft);
          background: white;
        }
        .btn-plain:hover { background: #F5F0E8; }

        /* Letter */
        .letter {
          animation: fadeUp 0.6s ease both;
        }

        .ldate {
          font-family: 'DM Mono', monospace;
          font-size: 0.6rem;
          color: var(--ink-faint);
          letter-spacing: 0.22em;
          text-transform: uppercase;
          margin-bottom: 2rem;
        }

        .lsalute {
          font-style: italic;
          color: var(--gold);
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
        }

        .lbody { margin-bottom: 0.5rem; }

        .lp {
          opacity: 0;
          transform: translateY(12px);
          transition: opacity 0.75s ease, transform 0.75s ease;
          margin-bottom: 1rem;
          font-size: 1.05rem;
          line-height: 1.9;
          color: var(--ink);
        }

        .lp.show {
          opacity: 1;
          transform: translateY(0);
        }

        .lsign {
          font-style: italic;
          color: var(--ink-soft);
          margin-top: 1.5rem;
          opacity: 0;
          transition: opacity 1s ease;
          font-size: 0.9rem;
        }

        .lsign.show { opacity: 1; }

        /* Ending */
        .ending {
          margin-top: 2.5rem;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
          opacity: 0;
          transition: opacity 1s ease;
        }

        .ending.show { opacity: 1; }

        .ending-q {
          font-size: 1.05rem;
          color: var(--ink);
          line-height: 1.75;
          margin-bottom: 1.25rem;
          text-align: center;
          transition: opacity 0.3s ease;
        }

        .ending-q.fading { opacity: 0; }

        .ending-btns {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .reply {
          margin-top: 1.25rem;
          font-style: italic;
          font-size: 0.95rem;
          color: var(--ink-soft);
          opacity: 0;
          transition: opacity 0.8s ease;
          text-align: center;
          min-height: 1.5rem;
        }

        .reply.show { opacity: 1; }
      `}</style>
    </>
  );
}
