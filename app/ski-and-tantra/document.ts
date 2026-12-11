// The supplied standalone landing page. Keep its styles and animations isolated from Origen's layout.
export const skiAndTantraHtml = String.raw`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#101923">
  <meta name="description" content="Ski and Tantra — five days in the French Alps to move with the snow, play, and meet yourself and others more deeply.">
  <title>Ski and Tantra — Move with the mountain</title>
  <link rel="canonical" href="https://www.origenliencres.com/ski-and-tantra">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <style>
    :root {
      color-scheme: light;
      --ink: #17212b;
      --muted: #66717b;
      --ice: #f2f6f7;
      --paper: #fbfaf7;
      --night: #101923;
      --blue: #a9c8d4;
      --coral: #e7a58d;
      --line: rgba(23,33,43,.13);
      --display: "Manrope", sans-serif;
      --body: "DM Sans", sans-serif;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body { margin: 0; color: var(--ink); background: var(--paper); font-family: var(--body); font-size: 16px; line-height: 1.65; -webkit-font-smoothing: antialiased; }
    a { color: inherit; }
    .skip { position: absolute; top: -5rem; left: 1rem; z-index: 20; padding: .7rem 1rem; background: white; border-radius: 2rem; }
    .skip:focus { top: 1rem; }
    .hero { position: relative; min-height: min(850px, 100svh); overflow: hidden; color: #fff; background: radial-gradient(ellipse at 68% 28%, rgba(233,175,155,.45), transparent 25%), linear-gradient(160deg,#243746 0%,#172532 40%,#101923 74%); isolation: isolate; }
    .hero::before { content:""; position:absolute; inset:0; z-index:-1; opacity:.17; background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.27'/%3E%3C/svg%3E"); mix-blend-mode:screen; pointer-events:none; }
    .nav { position:relative; z-index:5; width:min(1280px, calc(100% - 3rem)); margin:auto; padding:1.55rem 0; display:flex; align-items:center; justify-content:space-between; }
    .brand { display:flex; align-items:center; gap:.7rem; text-decoration:none; font-family:var(--display); font-size:.8rem; font-weight:700; letter-spacing:.12em; text-transform:uppercase; }
    .brand-mark { width:27px; height:27px; border:1px solid rgba(255,255,255,.55); border-radius:50%; position:relative; }
    .brand-mark::after { content:""; position:absolute; width:8px; height:8px; background:var(--coral); border-radius:50%; top:4px; right:3px; box-shadow:0 0 16px rgba(231,165,141,.75); }
    .nav-links { display:flex; align-items:center; gap:2.1rem; font-size:.82rem; }
    .nav-links a { text-decoration:none; color:rgba(255,255,255,.78); transition:color .25s ease; }
    .nav-links a:hover { color:#fff; }
    .nav-cta { padding:.62rem 1.05rem; border:1px solid rgba(255,255,255,.42); border-radius:99px; }
    .hero-content { position:relative; z-index:3; width:min(1280px,calc(100% - 3rem)); margin:0 auto; padding:clamp(4rem,11vh,8.5rem) 0 17rem; }
    .eyebrow { margin:0 0 1.25rem; display:flex; align-items:center; gap:.7rem; color:#d5e0e5; font-size:.72rem; letter-spacing:.2em; text-transform:uppercase; }
    .eyebrow::before { content:""; width:29px; height:1px; background:var(--coral); }
    h1 { max-width:790px; margin:0; font-family:var(--display); font-size:clamp(4.2rem,10vw,9rem); font-weight:500; line-height:.94; letter-spacing:-.085em; }
    h1 em { color:#e7ad98; font-style:normal; font-weight:400; }
    .hero-copy { max-width:420px; margin:1.65rem 0 0; color:rgba(244,248,249,.79); font-size:1.05rem; }
    .hero-actions { display:flex; align-items:center; gap:1.35rem; margin-top:2rem; }
    .button { display:inline-flex; align-items:center; justify-content:center; min-height:51px; padding:.75rem 1.3rem; border-radius:99px; text-decoration:none; font-weight:600; transition:transform .25s ease,background .25s ease; }
    .button:hover { transform:translateY(-2px); }
    .button-light { color:var(--night); background:#f7f5f0; }
    .text-link { color:rgba(255,255,255,.82); text-decoration:none; font-size:.9rem; }
    .hero-date { position:absolute; z-index:4; right:max(1.5rem,calc((100vw - 1280px)/2)); bottom:9.4rem; width:170px; height:170px; display:grid; place-content:center; text-align:center; border:1px solid rgba(255,255,255,.48); border-radius:50%; backdrop-filter:blur(8px); background:rgba(255,255,255,.06); transform:rotate(8deg); }
    .hero-date span { display:block; font-size:.67rem; letter-spacing:.16em; text-transform:uppercase; color:rgba(255,255,255,.72); }
    .hero-date strong { display:block; margin:.2rem 0; font-family:var(--display); font-size:1.45rem; line-height:1.2; font-weight:500; }
    .mountain { position:absolute; z-index:1; inset:auto 0 0; height:52%; pointer-events:none; }
    .mountain svg { width:100%; height:100%; display:block; }
    .ridge-back { fill:#96aeb8; opacity:.34; }
    .ridge-mid { fill:#c8d5d8; opacity:.55; }
    .ridge-front { fill:#e6edef; }
    .snow-glow { fill:#fff; opacity:.42; }
    .moon { position:absolute; top:16%; right:19%; width:clamp(70px,12vw,142px); aspect-ratio:1; border-radius:50%; background:radial-gradient(circle at 35% 35%,#fff5ea,#e4b7a3 62%,rgba(226,168,145,.08) 72%); box-shadow:0 0 70px rgba(238,182,156,.22); animation:moon-breathe 8s ease-in-out infinite; }
    .snow { position:fixed; z-index:6; inset:0; pointer-events:none; overflow:hidden; }
    .flake { position:absolute; top:-14px; width:3px; height:3px; border-radius:50%; background:#fff; box-shadow:0 0 1px 1px rgba(37,71,91,.38); opacity:.62; animation:fall linear infinite; }
    .flake:nth-child(1){left:8%;animation-duration:12s;animation-delay:-8s}.flake:nth-child(2){left:19%;animation-duration:17s;animation-delay:-2s;width:2px;height:2px}.flake:nth-child(3){left:31%;animation-duration:14s;animation-delay:-11s}.flake:nth-child(4){left:45%;animation-duration:19s;animation-delay:-4s;width:2px;height:2px}.flake:nth-child(5){left:58%;animation-duration:13s;animation-delay:-6s}.flake:nth-child(6){left:69%;animation-duration:18s;animation-delay:-15s;width:2px;height:2px}.flake:nth-child(7){left:83%;animation-duration:15s;animation-delay:-7s}.flake:nth-child(8){left:94%;animation-duration:20s;animation-delay:-12s;width:2px;height:2px}
    .side-note { position:absolute; z-index:4; left:1.5rem; bottom:3.4rem; writing-mode:vertical-rl; transform:rotate(180deg); color:rgba(255,255,255,.72); font-size:.68rem; letter-spacing:.18em; text-transform:uppercase; }
    .intro { padding:clamp(5rem,11vw,10rem) 1.5rem; background:var(--paper); text-align:center; }
    .section-label { margin:0 0 1.1rem; color:#9a7668; font-size:.72rem; letter-spacing:.2em; text-transform:uppercase; }
    .intro h2,.section-heading { max-width:890px; margin:0 auto; font-family:var(--display); font-size:clamp(2rem,5vw,4.35rem); font-weight:500; letter-spacing:-.065em; line-height:1.14; }
    .intro h2 span { color:#9bb8c2; }
    .intro p:last-child { max-width:570px; margin:1.4rem auto 0; color:var(--muted); font-size:1.05rem; }
    .sensory { position:relative; min-height:610px; overflow:hidden; display:grid; grid-template-columns:1fr 1fr; color:#fff; background:#182631; }
    .sensory-art { position:relative; min-height:610px; overflow:hidden; background:radial-gradient(ellipse at 51% 42%,rgba(227,177,157,.43),transparent 30%),linear-gradient(145deg,#afc7cc,#455b67 42%,#1a2832 78%); }
    .sensory-art::before { content:""; position:absolute; inset:-10%; background:repeating-radial-gradient(ellipse at 52% 47%,transparent 0 17px,rgba(244,244,235,.16) 18px 19px,transparent 20px 34px); transform:rotate(-18deg) scale(1.2); animation:weave 24s linear infinite; }
    .sensory-art::after { content:""; position:absolute; inset:0; background:linear-gradient(155deg,transparent 29%,rgba(11,21,30,.08) 45%,rgba(10,18,24,.67) 100%),url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.72' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.4'/%3E%3C/svg%3E"); opacity:.72; mix-blend-mode:screen; }
    .contour { position:absolute; z-index:1; width:min(75%,460px); left:50%; top:50%; transform:translate(-50%,-50%); opacity:.76; filter:drop-shadow(0 15px 40px rgba(16,25,35,.18)); }
    .sensory-caption { position:absolute; z-index:2; left:2rem; bottom:2rem; color:rgba(255,255,255,.85); font-size:.75rem; letter-spacing:.16em; text-transform:uppercase; }
    .sensory-copy { display:flex; flex-direction:column; justify-content:center; padding:clamp(2.5rem,7vw,7.5rem); }
    .sensory-copy .section-label { color:#e7ad98; }
    .sensory-copy h2 { max-width:540px; margin:0; font-family:var(--display); font-size:clamp(2.4rem,5vw,4.5rem); line-height:1.08; letter-spacing:-.07em; font-weight:500; }
    .sensory-copy p { max-width:465px; color:rgba(241,246,247,.7); font-size:1.02rem; }
    .experience { padding:clamp(5.5rem,10vw,9rem) max(1.5rem,calc((100% - 1180px)/2)); background:var(--ice); }
    .experience-intro { max-width:700px; margin-bottom:3.5rem; }
    .experience-intro .section-label { margin-bottom:.8rem; }
    .experience-intro .section-heading { margin:0; }
    .experience-intro p { max-width:540px; margin:1.1rem 0 0; color:var(--muted); }
    .pillars { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--line); border:1px solid var(--line); }
    .pillar { min-height:250px; padding:2rem 2rem 2.2rem; background:var(--ice); }
    .pillar-icon { width:42px; height:42px; margin-bottom:2rem; display:grid; place-items:center; border:1px solid #aebfc2; border-radius:50%; color:#66848b; font-size:1.2rem; }
    .pillar h3 { margin:0 0 .55rem; font-family:var(--display); font-size:1.3rem; font-weight:600; letter-spacing:-.04em; }
    .pillar p { margin:0; max-width:320px; color:var(--muted); font-size:.93rem; }
    .details { position:relative; overflow:hidden; padding:clamp(5rem,9vw,8rem) 1.5rem; background:var(--paper); }
    .details::after { content:""; position:absolute; width:38rem; height:38rem; right:-20rem; bottom:-22rem; border:1px solid rgba(145,174,183,.22); border-radius:50%; box-shadow:0 0 0 35px rgba(145,174,183,.06),0 0 0 80px rgba(145,174,183,.045),0 0 0 130px rgba(145,174,183,.035); pointer-events:none; }
    .details-inner { position:relative; z-index:1; width:min(1060px,100%); margin:auto; }
    .details-head { max-width:650px; margin-bottom:2.5rem; }
    .details-head .section-heading { margin:0; }
    .details-head p { color:var(--muted); }
    .detail-grid { display:grid; grid-template-columns:repeat(3,1fr); border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
    .detail { padding:1.7rem 1.5rem 1.7rem 0; }
    .detail + .detail { padding-left:1.5rem; border-left:1px solid var(--line); }
    .detail-label { display:block; margin-bottom:.55rem; color:#9a7668; font-size:.72rem; letter-spacing:.17em; text-transform:uppercase; }
    .detail strong { display:block; font-family:var(--display); font-size:1.18rem; font-weight:600; letter-spacing:-.035em; }
    .detail small { display:block; margin-top:.4rem; color:var(--muted); font-size:.83rem; }
    .price-note { display:inline-flex; margin-top:.5rem; padding:.22rem .58rem; border:1px solid rgba(154,118,104,.34); border-radius:99px; color:#8d695c; font-size:.7rem; letter-spacing:.08em; text-transform:uppercase; }
    .closing { padding:clamp(6rem,12vw,10rem) 1.5rem; color:#fff; text-align:center; background:radial-gradient(ellipse at 50% 120%,rgba(130,160,169,.34),transparent 47%),#15232d; }
    .closing .section-label { color:#e7ad98; }
    .closing h2 { max-width:760px; margin:0 auto; font-family:var(--display); font-size:clamp(2.5rem,6vw,5.25rem); line-height:1.04; letter-spacing:-.075em; font-weight:500; }
    .closing p { max-width:500px; margin:1.2rem auto 1.8rem; color:rgba(255,255,255,.7); }
    .closing .button { background:#e9b09b; color:#182631; }
    footer { display:flex; justify-content:space-between; align-items:center; gap:1rem; padding:1.5rem max(1.5rem,calc((100% - 1280px)/2)); background:#101923; color:rgba(255,255,255,.62); font-size:.75rem; }
    footer a { color:inherit; text-decoration:none; }
    .has-reveal .fade-up { transition:opacity .75s ease, transform .75s ease; }
    .has-reveal .fade-up:not(.visible) { opacity:0; transform:translateY(22px); }
    @keyframes fall { to { transform:translate3d(35px,110vh,0); } }
    @keyframes moon-breathe { 50% { transform:scale(1.045); box-shadow:0 0 90px rgba(238,182,156,.34); } }
    @keyframes weave { to { transform:rotate(0deg) scale(1.2) translateX(1.2%); } }
    @media (max-width:760px) {
      .nav { width:calc(100% - 2rem); padding:1.1rem 0; }
      .nav-links { gap:1rem; }
      .nav-links a:not(.nav-cta) { display:none; }
      .nav-cta { padding:.55rem .85rem; }
      .hero { min-height:790px; min-height:max(760px,100svh); }
      .hero-content { width:calc(100% - 2rem); padding:clamp(5rem,14vh,8rem) 0 17rem; }
      h1 { font-size:clamp(4.15rem,17vw,7rem); }
      .hero-copy { max-width:340px; font-size:.99rem; }
      .hero-date { width:128px; height:128px; right:1.1rem; bottom:5.7rem; }
      .hero-date strong { font-size:1.15rem; }
      .mountain { height:39%; }
      .moon { top:18%; right:10%; }
      .side-note { display:none; }
      .sensory { grid-template-columns:1fr; }
      .sensory-art { min-height:420px; }
      .sensory-copy { padding:3.5rem 1.5rem 4rem; }
      .pillars { grid-template-columns:1fr; }
      .pillar { min-height:0; padding:1.5rem; }
      .pillar-icon { margin-bottom:1.2rem; }
      .detail-grid { grid-template-columns:1fr; }
      .detail,.detail + .detail { padding:1.25rem 0; border-left:0; }
      .detail + .detail { border-top:1px solid var(--line); }
      footer { flex-direction:column; align-items:flex-start; }
    }
    @media (prefers-reduced-motion:reduce) {
      *,*::before,*::after { scroll-behavior:auto !important; animation-duration:.01ms !important; animation-iteration-count:1 !important; transition-duration:.01ms !important; }
      .snow { display:none; }
      .has-reveal .fade-up:not(.visible) { opacity:1; transform:none; }
    }
  </style>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <div class="snow" aria-hidden="true"><i class="flake"></i><i class="flake"></i><i class="flake"></i><i class="flake"></i><i class="flake"></i><i class="flake"></i><i class="flake"></i><i class="flake"></i></div>
  <header class="hero" id="top">
    <nav class="nav" aria-label="Main navigation">
      <a class="brand" href="#top" aria-label="Ski and Tantra home"><span class="brand-mark" aria-hidden="true"></span><span>Ski and Tantra</span></a>
      <div class="nav-links"><a href="#experience">The experience</a><a href="#details">The details</a><a class="nav-cta" href="#details">March 3–7</a></div>
    </nav>
    <div class="moon" aria-hidden="true"></div>
    <div class="hero-content" id="main" tabindex="-1">
      <p class="eyebrow">A winter gathering · French Alps</p>
      <h1>Ski<br><em>and</em><br>Tantra</h1>
      <p class="hero-copy">Move with the mountain. Meet the moment. Make room for play, presence and a deeper kind of connection.</p>
      <div class="hero-actions"><a class="button button-light" href="#experience">Enter the experience</a><a class="text-link" href="#details">The essentials</a></div>
    </div>
    <div class="hero-date" aria-label="March 3 to 7, 2027"><span>Save the dates</span><strong>03 — 07<br>March 2027</strong><span>French Alps</span></div>
    <div class="side-note">Follow the feeling · Find your flow</div>
    <div class="mountain" aria-hidden="true">
      <svg viewBox="0 0 1440 620" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
        <path class="ridge-back" d="M0 430 170 320l110 70 220-220 165 195 130-115 200 160 170-260 275 260v210H0z"/>
        <path class="ridge-mid" d="m0 470 210-130 110 67 191-170 103 111 128-84 158 130 153-178 99 100 112-84 176 122v266H0z"/>
        <path class="snow-glow" d="m510 237 27 57-28-14-26 20zM850 294l22 28-28-9-24 19zM1093 258l30 50-32-14-24 19zM1260 284l19 28-23-8-20 15z"/>
        <path class="ridge-front" d="m0 511 210-104 143 60 162-126 178 126 116-72 129 78 191-101 146 65 165-51v214H0z"/>
        <path fill="#d5e2e4" opacity=".8" d="m0 510 210-103-64 71 206-11-121 26 122 42-143-33-210 65zM693 467l116-72-60 56 113 8-111 4 131 68-148-44-133 24zM1269 437l146 65-121-24 12 55-32-52-108-13z"/>
      </svg>
    </div>
  </header>

  <main>
    <section class="intro fade-up" aria-labelledby="intro-title">
      <p class="section-label">A meeting of movement and stillness</p>
      <h2 id="intro-title">A little wild. A little still.<br><span>Fully here.</span></h2>
      <p>Five days in the mountains to follow the pull of the snow, listen inward, and discover what becomes possible when we meet one another with curiosity.</p>
    </section>

    <section class="sensory" aria-labelledby="sensory-title">
      <div class="sensory-art" aria-label="Abstract flowing contours inspired by snow and touch" role="img">
        <svg class="contour" viewBox="0 0 500 520" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M247 29C143 71 99 157 105 238c7 89 93 93 85 168-4 42-36 66-59 92M276 26c-94 57-129 132-114 211 16 81 94 79 103 153 5 41-11 71-32 99M303 31c-68 57-91 131-74 198 21 81 95 69 121 132 18 42 13 83-6 125M329 42c-51 64-55 125-24 182 38 70 108 57 149 108 33 41 35 93 23 139M354 61c-30 58-19 118 26 164 48 50 113 57 151 94" stroke="rgba(255,255,255,.78)" stroke-width="1.3"/>
          <path d="M208 47c-72 78-74 149-35 206 42 61 113 47 128 117 9 44-1 88-31 133M236 36c-88 72-107 149-78 216 27 62 105 64 116 125 8 43-12 87-35 128M281 47c-55 73-64 135-34 193 35 67 103 55 131 111 20 40 20 88 8 133" stroke="rgba(255,255,255,.37)" stroke-width=".8"/>
          <path d="M128 219c80-55 148-55 205 0 57 55 117 59 176 11M117 260c79-36 143-31 190 13 51 49 116 59 194 29M134 303c73-20 129-13 169 20 54 44 115 56 182 37" stroke="rgba(255,235,222,.59)" stroke-width="1"/>
        </svg>
        <span class="sensory-caption">A landscape you can feel</span>
      </div>
      <div class="sensory-copy fade-up">
        <p class="section-label">Texture · breath · presence</p>
        <h2 id="sensory-title">Let the senses lead.</h2>
        <p>Cold air on your skin. The hush after a snowfall. The softness of a shared pause. We’ll move between the rush of the slopes and the quieter pleasure of slowing down.</p>
        <p>With guided, consent-led practices, there is room to explore closeness, boundaries and connection in a way that feels true to you.</p>
      </div>
    </section>

    <section class="experience" id="experience" aria-labelledby="experience-title">
      <div class="experience-intro fade-up">
        <p class="section-label">The experience</p>
        <h2 class="section-heading" id="experience-title">Freedom to flow.<br>Space to feel.</h2>
        <p>Come for the mountains and the movement. Stay curious about what happens when you give yourself permission to play, pause and connect.</p>
      </div>
      <div class="pillars">
        <article class="pillar fade-up"><div class="pillar-icon" aria-hidden="true">⌁</div><h3>Move with the snow</h3><p>Take to the slopes at your own rhythm. Let your body find its way through the open landscape.</p></article>
        <article class="pillar fade-up"><div class="pillar-icon" aria-hidden="true">◌</div><h3>Come closer to yourself</h3><p>Make time for breath, sensation and stillness. Notice what is here beneath the noise.</p></article>
        <article class="pillar fade-up"><div class="pillar-icon" aria-hidden="true">✳</div><h3>Meet each other in play</h3><p>Explore trust, presence and human connection with warmth, choice and clear consent.</p></article>
      </div>
    </section>

    <section class="details" id="details" aria-labelledby="details-title">
      <div class="details-inner">
        <div class="details-head fade-up"><p class="section-label">Your invitation</p><h2 class="section-heading" id="details-title">Keep these days open.</h2><p>The first details are taking shape. The exact resort and practical arrangements will be shared as they are confirmed.</p></div>
        <div class="detail-grid fade-up">
          <div class="detail"><span class="detail-label">When</span><strong>March 3–7, 2027</strong><small>Five days in the mountains</small></div>
          <div class="detail"><span class="detail-label">Where</span><strong>The French Alps</strong><small>Exact location to be confirmed</small></div>
          <div class="detail"><span class="detail-label">Contribution</span><strong>€888</strong><small>Provisional price · to be confirmed</small><span class="price-note">Provisional</span></div>
        </div>
      </div>
    </section>

    <section class="closing fade-up" aria-labelledby="closing-title">
      <p class="section-label">Ski and Tantra · March 2027</p>
      <h2 id="closing-title">Come as you are.<br>Leave a little more alive.</h2>
      <p>Let the mountain remind you: there is no need to force the flow. Just arrive, feel, and begin.</p>
      <a class="button" href="#details">Explore the first details</a>
    </section>
  </main>
  <footer><a class="brand" href="#top"><span class="brand-mark" aria-hidden="true"></span><span>Ski and Tantra</span></a><span>French Alps · March 3–7, 2027</span><a href="#top">Back to the beginning</a></footer>
  <script>
    if ('IntersectionObserver' in window) {
      const reveal = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            reveal.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      document.querySelectorAll('.fade-up').forEach((item) => reveal.observe(item));
      document.documentElement.classList.add('has-reveal');
    }
  </script>
</body>
</html>
`;
