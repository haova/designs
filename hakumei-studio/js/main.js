/* ==========================================================================
   HAKUMEI STUDIO (株式会社 薄明スタジオ) — INTERACTIVE ENGINE
   Pure Vanilla JavaScript (ES6+) | Zero Dependencies
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. STUDIO DATA (WORKS, PIPELINE, NEWS, SHOWREEL CUTS)
  ------------------------------------------------------------------------ */
  const WORKS_DATA = {
    stardust: {
      id: 'stardust',
      jpTitle: '星屑のターミナル',
      enTitle: 'STARDUST TERMINAL',
      category: '劇場版オリジナルアニメーション',
      release: '2026.10 ROADSHOW',
      year: '2026年秋 公開',
      tagline: '雲海の果て、最終列車が星へ発つ。',
      creditLine: '監督：蒼井 悠真 ／ 音楽：月村 栞 ／ 制作：薄明スタジオ',
      image: 'https://media.haova.me/2026-designs/hakumei-studio/hero-stardust.webp',
      pvIndex: 0,
      hasCraft: false,
      synopsis:
        '海抜三千メートルの雲海に浮かぶ無人駅「天の川信号場」。高校最後の夏、言葉を失った少女・灯里（あかり）は、年に一度だけ彗星とすれ違う最終列車を待ち続けていた。手描き背景美術と緻密な光学撮影で描く、薄明スタジオ創立10周年記念・長編オリジナル劇場作品。',
      credits: {
        '監督・脚本': '蒼井 悠真',
        'キャラクターデザイン': '神谷 凪',
        '美術監督': '高梨 澄香',
        '音楽': '月村 栞',
        '上映尺': '114分 / シネマスコープ',
        '配給': '東映アーツ・薄明配給'
      }
    },
    kagero: {
      id: 'kagero',
      jpTitle: '陽炎プロトコル',
      enTitle: 'KAGERO PROTOCOL',
      category: 'TVアニメシリーズ 全24話',
      release: 'STREAMING WORLDWIDE',
      year: '2025年放送・全24話',
      tagline: '雨の摩天楼、紅蓮の刃が記憶を斬る。',
      creditLine: '監督：黒澤 蓮 ／ アクション作画監督：佐伯 迅 ／ 制作：薄明スタジオ',
      image: 'https://media.haova.me/2026-designs/hakumei-studio/hero-kagero.webp',
      pvIndex: 1,
      hasCraft: false,
      synopsis:
        '2089年、絶え間ない酸性雨に沈む海上都市・新東京。記憶改ざん犯罪を追う義体執行官・焔（ほむら）は、消された過去の真実を巡り巨大ネットワークの中枢へと斬り込む。全話を通じて圧倒的な1コマ打ち作画と雨粒の光学表現を貫いた本格SFアクションシリーズ。',
      credits: {
        '監督': '黒澤 蓮',
        'シリーズ構成': '瀬川 律',
        'アクション作画監督': '佐伯 迅',
        '撮影監督': '橘 湊',
        '話数': '全24話（各24分）',
        '配信': '国内・海外主要プラットフォーム'
      }
    },
    orgel: {
      id: 'orgel',
      jpTitle: '蒼穹のオルゴール',
      enTitle: 'ORGEL OF THE AZURE SKY',
      category: '劇場版長編アニメーション',
      release: 'ACADEMY EXCELLENCE AWARD',
      year: '2024年公開・受賞作',
      tagline: '雲鯨が歌うとき、止まった時計塔が動き出す。',
      creditLine: '監督：白石 琴音 ／ 美術監督：森本 圭 ／ 制作：薄明スタジオ',
      image: 'https://media.haova.me/2026-designs/hakumei-studio/hero-orgel.webp',
      pvIndex: 3,
      hasCraft: false,
      synopsis:
        '果てしない青の海に浮かぶ小さな浮遊島。止まったままの古時計塔を守る少年・ソラは、ある夏の日、巨大な雲鯨（くもくじら）と出会う。水彩とガッシュによる完全手描き背景約1,400枚で世界を紡ぎ、国内外の映画祭で高い評価を受けた叙情ファンタジー。',
      credits: {
        '監督・絵コンテ': '白石 琴音',
        'キャラクターデザイン': '藤崎 凛',
        '美術監督': '森本 圭',
        '音楽': '久遠 弦楽団',
        '受賞': '第48回日本アカデミー賞 優秀賞',
        '上映尺': '108分'
      }
    },
    tsukikage: {
      id: 'tsukikage',
      jpTitle: '月影ノ怪異譚',
      enTitle: 'TALES OF THE MOONSHADOW',
      category: 'TVアニメシリーズ 全12話',
      release: '2025 SERIES',
      year: '2025年冬 放送',
      tagline: '朱き鳥居の奥、千年の約束を灯す。',
      creditLine: '監督：如月 透 ／ 色彩設計：雨宮 紅 ／ 制作：薄明スタジオ',
      image: 'https://media.haova.me/2026-designs/hakumei-studio/work-tsukikage.webp',
      pvIndex: 0,
      hasCraft: false,
      synopsis:
        '霧深い京都の古社に仕える巫女・月葉（つきは）は、人の未練から生まれる「影」を提灯の光で鎮める役目を負っていた。伝統的な和色パレットと静謐な3コマ打ちの間合いが生み出す、美しくも切ない幻想怪異オムニバス。',
      credits: {
        '監督': '如月 透',
        'キャラクター原案': '葉月 翠',
        '色彩設計': '雨宮 紅',
        '音響監督': '桐生 誠',
        '話数': '全12話',
        '制作': '薄明スタジオ 第2スタジオ'
      }
    },
    sonata: {
      id: 'sonata',
      jpTitle: '残響のソナタ',
      enTitle: 'SONATA OF REVERBERATION',
      category: '劇場中編・音楽アニメーション',
      release: 'ANNECY OFFICIAL SELECTION',
      year: '2026年春 公開',
      tagline: '茜色の屋上で響く、最後の協奏曲。',
      creditLine: '監督：白石 琴音 ／ 総作画監督：藤崎 凛 ／ 制作：薄明スタジオ',
      image: 'https://media.haova.me/2026-designs/hakumei-studio/craft-final.webp',
      pvIndex: 2,
      hasCraft: true,
      synopsis:
        '閉校を控えた海辺の音楽高校。夕陽に染まる屋上で、一人のヴァイオリニストが舞い散る楽譜のなかで紡ぐ5分間の無伴奏クライマックスを、総原画枚数2,800枚の手描きフルアニメーションで描き切った話題作。下部の「作画と哲学」セクションで原画比較をご覧いただけます。',
      credits: {
        '監督': '白石 琴音',
        '総作画監督': '藤崎 凛',
        'ヴァイオリン監修': '早川 怜奈',
        '撮影監督': '橘 湊',
        '上映尺': '62分',
        '映画祭': 'アヌシー国際映画祭 正式出品'
      }
    },
    elevator: {
      id: 'elevator',
      jpTitle: '真夏の軌道エレベーター',
      enTitle: 'MIDSUMMER ORBITAL ELEVATOR',
      category: '創立10周年記念 オリジナル短編',
      release: 'YOUTUBE 5M+ VIEWS',
      year: '2026年夏 公開',
      tagline: '打ち上げ花火の向こう、宇宙へと伸びる夏の約束。',
      creditLine: '監督：橘 湊 ／ キャラクターデザイン：神谷 凪 ／ 制作：薄明スタジオ',
      image: 'https://media.haova.me/2026-designs/hakumei-studio/work-elevator.webp',
      pvIndex: 4,
      hasCraft: false,
      synopsis:
        '港町の沖合にそびえ立つ静止軌道エレベーター。花火大会の夜、自転車を並べてガードレールに腰かけた二人の少年少女が交わした、ささやかで壮大な約束。薄明スタジオの若手クリエイター陣が中心となり制作した、10周年記念ショートフィルム。',
      credits: {
        '監督・撮影': '橘 湊',
        'キャラクターデザイン': '神谷 凪',
        '主題歌': 'ハルカトミライ「軌道線」',
        '美術': '薄明スタジオ美術部',
        '上映尺': '14分（短編・MV版同時公開）',
        '公開': '公式YouTubeにて無料公開中'
      }
    }
  };

  const HERO_ORDER = ['orgel', 'kagero', 'stardust', 'elevator'];

  const PIPELINE_STAGES = [
    {
      tag: 'STAGE 01 // STORYBOARD',
      metric: '約 300–450 CUTS / 話',
      title: '物語の呼吸とカメラを設計する「絵コンテ」',
      desc: '脚本から映像の設計図を描き起こす最初の工程。カット割り、カメラワーク、台詞の間、音の入り方までを秒単位で設計し、作品全体の温度とリズムを定めます。',
      points: [
        'レイアウト段階からレンズ焦点距離・被写界深度を厳密に指定',
        '演出陣と美術監督が初期段階からカラースクリプトを共同構築',
        '感情の「間」を生かすため、無音カットの尺をフレーム単位で検証'
      ]
    },
    {
      tag: 'STAGE 02 // KEY ANIMATION',
      metric: '劇場版 約 80,000–110,000 枚',
      title: 'キャラクターに魂を宿す「原画・動画」',
      desc: '芝居の要となる動きを描く原画と、その間を繊細につなぐ動画。鉛筆とデジタルの利点を自在に融合させ、指先の震えや風に揺れる髪一本まで生きた動きを追求します。',
      points: [
        '青鉛筆（影指定）・朱鉛筆（光指定）による精密な立体情報の伝達',
        '1コマ〜3コマ打ちをカットの感情曲線に合わせて緻密に設計',
        '作画監督と若手アニメーターが対話しながら線を磨く育成体制'
      ]
    },
    {
      tag: 'STAGE 03 // ART & COLOR',
      metric: '背景美術 約 1,200 枚以上',
      title: '世界観の湿度を描く「美術・色彩設計」',
      desc: '光の時間帯や季節の匂いまで感じられる背景美術と、キャラクターが空間に自然に溶け込む色彩設計。薄明スタジオを象徴する「空と影の階調」がここで生まれます。',
      points: [
        'アナログ水彩・アクリル筆致の質感を活かした高解像度背景データ',
        '昼・夕景・薄明・夜景ごとに繊細に設計される専用カラーパレット',
        '実地ロケハンを通じて光と空気遠近法のリアルを徹底検証'
      ]
    },
    {
      tag: 'STAGE 04 // COMPOSITING & 3DCG',
      metric: '24FPS / 4K HDR マスタリング',
      title: 'すべての素材を映画へ昇華する「撮影・3DCG」',
      desc: '原画の線、美術背景、3Dカメラワークを統合し、逆光ブルーム・粒子・レンズフレア・空気感の透過処理を施す最終工程。二次元の絵に圧倒的な映画的奥行きを与えます。',
      points: [
        '手描き作画の筆致を損なわない自社開発の光学ディフュージョン処理',
        '複雑なカメラワークや群衆・メカニックにおける3DCGの自然な融合',
        '劇場音響と合わせた最終グレーディングで完成度を極限まで高める'
      ]
    }
  ];

  const NEWS_DATA = [
    {
      date: '2026.12.10',
      tag: 'イベント',
      tagClass: 'news-item__tag--event',
      title: '劇場版『星屑のターミナル』公開記念 原画展「薄明の記憶 2016–2026」渋谷にて開催決定',
      paragraphs: [
        '株式会社 薄明スタジオは、最新劇場版『星屑のターミナル』の公開およびスタジオ創立10周年を記念し、大規模原画展「薄明の記憶 2016–2026」を2027年1月16日（土）より渋谷ヒカリエ9Fホールにて開催いたします。',
        '本展では『星屑のターミナル』をはじめ、『蒼穹のオルゴール』『陽炎プロトコル』『残響のソナタ』など歴代主要作品の直筆生原画・レイアウト・美術ボード約380点を一挙展示。さらに、実際の作画デスクを再現した体験ブースや、監督・総作画監督による週末トークショーも予定しております。',
        '前売チケットおよび限定図録付きチケットは、12月20日（土）10:00より公式サイトにて抽選受付を開始いたします。皆さまのご来場を心よりお待ちしております。'
      ]
    },
    {
      date: '2026.11.24',
      tag: '作品情報',
      tagClass: 'news-item__tag--work',
      title: '創立10周年記念オリジナル短編『真夏の軌道エレベーター』公式YouTube再生回数500万回を突破',
      paragraphs: [
        '2026年8月に公式YouTubeチャンネルにて無料公開いたしました創立10周年記念オリジナル短編『真夏の軌道エレベーター』（監督：橘 湊）が、おかげさまで累計再生回数500万回を突破いたしました。',
        '日本国内のみならず、アジア・欧米を中心に多言語の温かいコメントを数多く頂戴しており、スタッフ一同深く感謝申し上げます。これを記念し、来月よりメイキング映像およびコンポジット分解解説リールを追加公開いたします。'
      ]
    },
    {
      date: '2026.11.02',
      tag: '受賞・出品',
      tagClass: 'news-item__tag--award',
      title: '劇場中編『残響のソナタ』アヌシー国際アニメーション映画祭 オフィシャルセレクション選出のお知らせ',
      paragraphs: [
        '白石琴音監督による音楽アニメーション『残響のソナタ』が、世界最大級のアニメーション映画祭であるアヌシー国際アニメーション映画祭（フランス）の中編部門オフィシャルセレクションに正式選出されました。',
        '審査員からは「手描き作画の繊細な筆致と、夕暮れの光を捉えた撮影設計が音楽と完全に一体化している」との高い評価をいただいております。現地公式上映には白石監督および総作画監督の藤崎凛が登壇予定です。'
      ]
    },
    {
      date: '2026.10.15',
      tag: '採用情報',
      tagClass: 'news-item__tag--recruit',
      title: '2027年度 新卒・中途クリエイター採用（作画・美術・撮影・制作進行）エントリー受付開始',
      paragraphs: [
        '薄明スタジオでは、2027年度の新卒および中途クリエイター採用のエントリー受付を開始いたしました。募集職種はアニメーター（原画・動画）、美術・背景アーティスト、撮影・3DCGコンポジター、制作進行の4部門です。',
        '当スタジオは「健やかな創作環境こそが最高のフィルムを生む」という理念のもと、全職種において固定給・社会保険完備・週休二日制・定期的な作画勉強会を導入しております。ポートフォリオのご応募は本サイトの採用エントリーフォームより随時受け付けております。'
      ]
    },
    {
      date: '2026.09.28',
      tag: 'グッズ・出版',
      tagClass: 'news-item__tag--work',
      title: '「薄明スタジオ 作画資料・タイムシート集成 Vol.4」公式オンラインストアにて予約受付開始',
      paragraphs: [
        'ご好評いただいておりますスタジオ公式資料集の第4弾「作画資料・タイムシート集成 Vol.4」の予約受付を開始いたしました。全240ページ・B5変型フルカラー仕様にて、『残響のソナタ』『陽炎プロトコル』の名シーン原画とタイムシート、撮影指示書を余すところなく収録しております。',
        '初回限定版には、特装スリーブケースとカット袋風ポストカードセット（5枚組）が付属します。'
      ]
    }
  ];

  const PV_VIDEO_URL = 'https://media.haova.me/2026-designs/hakumei-studio/showreel.mp4';

  /* ------------------------------------------------------------------------
     2. OPENING CEL-SHUTTER PRELOADER
  ------------------------------------------------------------------------ */
  function initPreloader() {
    const shutter = document.getElementById('introShutter');
    const bar = document.getElementById('introBar');
    const frameEl = document.getElementById('introFrame');
    if (!shutter) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || window.location.hash) {
      shutter.classList.add('is-done');
      shutter.style.display = 'none';
      return;
    }

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      shutter.classList.add('is-done');
      setTimeout(() => {
        shutter.style.display = 'none';
      }, 700);
    };

    let frame = 1;
    const total = 24;
    const timer = setInterval(() => {
      frame += 3;
      if (frame >= total) {
        frame = total;
        clearInterval(timer);
        if (bar) bar.style.width = '100%';
        if (frameEl) frameEl.textContent = '24 / 24 FPS';
        setTimeout(dismiss, 140);
      } else {
        if (bar) bar.style.width = `${Math.round((frame / total) * 100)}%`;
        if (frameEl) frameEl.textContent = `${String(frame).padStart(2, '0')} / 24 FPS`;
      }
    }, 32);

    // Failsafe guarantee
    setTimeout(dismiss, 1400);
  }

  /* ------------------------------------------------------------------------
     3. HEADER SCROLL, SCROLLSPY & MOBILE DRAWER
  ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('siteHeader');
    const menuToggle = document.getElementById('menuToggle');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const navLinks = Array.from(document.querySelectorAll('.site-nav__link'));
    const sections = ['works', 'craft', 'about', 'news', 'recruit']
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      if (header) {
        header.classList.toggle('is-scrolled', window.scrollY > 36);
      }

      const scrollPos = window.scrollY + 180;
      let currentId = '';
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          currentId = sec.id;
        }
      });

      navLinks.forEach((link) => {
        const href = link.getAttribute('href');
        link.classList.toggle('is-active', href === `#${currentId}`);
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const setDrawer = (open) => {
      if (!menuToggle || !mobileDrawer) return;
      menuToggle.classList.toggle('is-open', open);
      menuToggle.setAttribute('aria-expanded', String(open));
      mobileDrawer.classList.toggle('is-open', open);
      mobileDrawer.setAttribute('aria-hidden', String(!open));
      document.body.classList.toggle('is-locked', open);
    };

    if (menuToggle) {
      menuToggle.addEventListener('click', () => {
        const isOpen = mobileDrawer.classList.contains('is-open');
        setDrawer(!isOpen);
      });
    }

    if (mobileDrawer) {
      mobileDrawer.querySelectorAll('a, button').forEach((el) => {
        el.addEventListener('click', () => setDrawer(false));
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. HERO CINEMA SHOWREEL & LIVE 24FPS TIMECODE
  ------------------------------------------------------------------------ */
  let currentHeroWorkId = HERO_ORDER[0];

  function initHeroShowreel() {
    const slides = Array.from(document.querySelectorAll('.hero__slide'));
    const tabs = Array.from(document.querySelectorAll('.hero-tab'));
    const categoryEl = document.getElementById('heroCategory');
    const releaseEl = document.getElementById('heroRelease');
    const enTitleEl = document.getElementById('heroEnTitle');
    const jpTitleEl = document.getElementById('heroJpTitle');
    const taglineEl = document.getElementById('heroTagline');
    const creditEl = document.getElementById('heroCredit');
    const detailBtn = document.getElementById('heroDetailBtn');
    const trailerBtn = document.getElementById('heroTrailerBtn');
    const heroStage = document.getElementById('heroStage');

    if (!slides.length) return;

    let activeIndex = 0;
    let slideTimer = null;
    const DURATION = 6800;

    function goToSlide(index) {
      activeIndex = (index + HERO_ORDER.length) % HERO_ORDER.length;
      const workId = HERO_ORDER[activeIndex];
      const work = WORKS_DATA[workId];
      currentHeroWorkId = workId;

      slides.forEach((slide, i) => {
        slide.classList.toggle('is-active', i === activeIndex);
      });

      tabs.forEach((tab, i) => {
        const isActive = i === activeIndex;
        tab.classList.remove('is-active');
        tab.setAttribute('aria-selected', String(isActive));
        if (isActive) {
          // Force reflow to restart progress bar animation cleanly
          void tab.offsetWidth;
          tab.classList.add('is-active');
        }
      });

      if (work) {
        if (categoryEl) categoryEl.textContent = work.category;
        if (releaseEl) releaseEl.textContent = work.release;
        if (enTitleEl) enTitleEl.textContent = work.enTitle;
        if (jpTitleEl) {
          jpTitleEl.style.opacity = '0.2';
          jpTitleEl.style.transform = 'translateY(10px)';
          requestAnimationFrame(() => {
            jpTitleEl.textContent = work.jpTitle;
            jpTitleEl.style.opacity = '1';
            jpTitleEl.style.transform = 'translateY(0)';
          });
        }
        if (taglineEl) taglineEl.textContent = work.tagline;
        if (creditEl) creditEl.textContent = work.creditLine;
      }

      clearInterval(slideTimer);
      slideTimer = setInterval(() => goToSlide(activeIndex + 1), DURATION);
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = Number(tab.dataset.goSlide);
        goToSlide(idx);
      });
    });

    if (detailBtn) {
      detailBtn.addEventListener('click', () => openWorkModal(currentHeroWorkId));
    }

    if (trailerBtn) {
      trailerBtn.addEventListener('click', () => openPvModal());
    }

    // Subtle pointer parallax on hero artwork (desktop only)
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (canHover && heroStage) {
      window.addEventListener('mousemove', (e) => {
        if (window.scrollY > window.innerHeight) return;
        const nx = (e.clientX / window.innerWidth - 0.5) * 14;
        const ny = (e.clientY / window.innerHeight - 0.5) * 10;
        heroStage.style.transform = `translate3d(${-nx}px, ${-ny}px, 0) scale(1.03)`;
      }, { passive: true });
    }

    // Start auto-cycle
    slideTimer = setInterval(() => goToSlide(activeIndex + 1), DURATION);

    // Live 24fps SMPTE Timecode HUD
    const tcEl = document.getElementById('heroTimecode');
    if (tcEl) {
      let totalFrames = 24 * 12 + 8; // Start at 00:00:12:08
      setInterval(() => {
        totalFrames += 1;
        const ff = totalFrames % 24;
        const totalSec = Math.floor(totalFrames / 24);
        const ss = totalSec % 60;
        const mm = Math.floor(totalSec / 60) % 60;
        const hh = Math.floor(totalSec / 3600) % 24;
        tcEl.textContent = `TC ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}:${String(ff).padStart(2, '0')}`;
      }, 1000 / 24);
    }
  }

  /* ------------------------------------------------------------------------
     5. WORKS ARCHIVE FILTERING & WORK MODAL
  ------------------------------------------------------------------------ */
  function initWorksArchive() {
    const filterButtons = Array.from(document.querySelectorAll('.filter-pill'));
    const grid = document.getElementById('worksGrid');
    const cards = Array.from(document.querySelectorAll('.work-card'));

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle('is-active', b === btn));

        if (grid) {
          grid.classList.toggle('is-filtered', filter !== 'all');
        }

        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.category === filter;
          card.classList.toggle('is-hidden', !match);
          if (match) {
            card.classList.add('is-in');
          }
        });
      });
    });

    cards.forEach((card) => {
      const open = () => openWorkModal(card.dataset.workId);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. INTERACTIVE GENGA vs FINAL COMPARISON SLIDER
  ------------------------------------------------------------------------ */
  function initGengaComparison() {
    const container = document.getElementById('gengaCompare');
    const handle = document.getElementById('gengaHandle');
    const presetBtns = Array.from(document.querySelectorAll('[data-compare-pos]'));
    if (!container || !handle) return;

    let currentPct = 50;
    let isDragging = false;
    let animFrame = null;

    function applyPos(pct) {
      currentPct = Math.max(0, Math.min(100, pct));
      container.style.setProperty('--pos', `${currentPct}%`);
      handle.setAttribute('aria-valuenow', String(Math.round(currentPct)));

      presetBtns.forEach((btn) => {
        const target = Number(btn.dataset.comparePos);
        btn.classList.toggle('is-active', Math.abs(target - currentPct) < 2);
      });
    }

    function animateTo(targetPct) {
      cancelAnimationFrame(animFrame);
      const start = currentPct;
      const diff = targetPct - start;
      const startTime = performance.now();
      const duration = 380;

      function tick(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        applyPos(start + diff * eased);
        if (t < 1) {
          animFrame = requestAnimationFrame(tick);
        }
      }
      animFrame = requestAnimationFrame(tick);
    }

    function updateFromClientX(clientX) {
      const rect = container.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      applyPos(pct);
    }

    container.addEventListener('pointerdown', (e) => {
      cancelAnimationFrame(animFrame);
      isDragging = true;
      container.classList.add('is-dragging');
      container.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });

    container.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    const endDrag = () => {
      isDragging = false;
      container.classList.remove('is-dragging');
    };

    container.addEventListener('pointerup', endDrag);
    container.addEventListener('pointercancel', endDrag);

    // Keyboard accessibility for comparison slider
    handle.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        applyPos(currentPct - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        applyPos(currentPct + 5);
      } else if (e.key === 'Home') {
        e.preventDefault();
        applyPos(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        applyPos(100);
      }
    });

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        animateTo(Number(btn.dataset.comparePos));
      });
    });

    applyPos(50);
  }

  /* ------------------------------------------------------------------------
     7. INTERACTIVE 4-STAGE PRODUCTION PIPELINE
  ------------------------------------------------------------------------ */
  function initPipelineTabs() {
    const tabs = Array.from(document.querySelectorAll('.pipeline-tab'));
    const tagEl = document.getElementById('stageTag');
    const metricEl = document.getElementById('stageMetric');
    const titleEl = document.getElementById('stageTitle');
    const descEl = document.getElementById('stageDesc');
    const pointsEl = document.getElementById('stagePoints');
    if (!tabs.length) return;

    function renderStage(idx) {
      const stage = PIPELINE_STAGES[idx];
      if (!stage) return;

      tabs.forEach((t, i) => {
        const active = i === idx;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      if (tagEl) tagEl.textContent = stage.tag;
      if (metricEl) metricEl.textContent = stage.metric;
      if (titleEl) titleEl.textContent = stage.title;
      if (descEl) descEl.textContent = stage.desc;
      if (pointsEl) {
        pointsEl.innerHTML = stage.points.map((pt) => `<li>${pt}</li>`).join('');
      }
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        renderStage(Number(tab.dataset.stage));
      });
    });
  }

  /* ------------------------------------------------------------------------
     8. INTERACTIVE 24FPS / 12FPS / 8FPS ANIMATION TIMING LAB + TIMESHEET
  ------------------------------------------------------------------------ */
  function initTimingLab() {
    const canvas = document.getElementById('timingCanvas');
    const sheetEl = document.getElementById('timesheetCells');
    const fpsReadout = document.getElementById('labFpsReadout');
    const captionEl = document.getElementById('labCaption');
    const btns = Array.from(document.querySelectorAll('.timing-btn'));
    if (!canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const W = canvas.width;
    const H = canvas.height;

    let koma = 1; // 1 = 24fps, 2 = 12fps, 3 = 8fps
    let frameIndex = 0;
    let last24Tick = performance.now();
    const trails = []; // Onion-skin ghost positions

    const CAPTIONS = {
      1: '<strong>1コマ打ち（毎秒24枚）：</strong>すべてのフレームに新たな絵を割り当てるフルアニメーション。繊細な髪の揺れやクライマックスの芝居に圧倒的な滑らかさを与えます。',
      2: '<strong>2コマ打ち（毎秒12枚）：</strong>2フレームごとに絵を切り替える、日本のリミテッドアニメの黄金律。メリハリと独特の「キレ」が生まれます。',
      3: '<strong>3コマ打ち（毎秒8枚）：</strong>3フレーム保持することで「溜め」や重厚な静寂、叙情的な余韻を演出する伝統的技法です。'
    };

    // Build 12-row exposure sheet (タイムシート)
    const cells = [];
    if (sheetEl) {
      sheetEl.innerHTML = '';
      for (let i = 0; i < 12; i++) {
        const div = document.createElement('div');
        div.className = 'ts-cell';
        div.innerHTML = `<span>${String(i + 1).padStart(2, '0')}</span><span class="ts-mark">●</span>`;
        sheetEl.appendChild(div);
        cells.push(div);
      }
    }

    function updateTimesheetMarks() {
      cells.forEach((cell, i) => {
        const isDrawn = i % koma === 0;
        cell.classList.toggle('is-key', isDrawn);
        const mark = cell.querySelector('.ts-mark');
        if (mark) mark.textContent = isDrawn ? '●' : '│';
      });
    }

    function setKoma(val) {
      koma = val;
      trails.length = 0;
      const fps = Math.round(24 / koma);
      if (fpsReadout) fpsReadout.textContent = `${fps} FPS`;
      if (captionEl) captionEl.innerHTML = CAPTIONS[koma];
      btns.forEach((b) => b.classList.toggle('is-active', Number(b.dataset.koma) === koma));
      updateTimesheetMarks();
    }

    btns.forEach((b) => {
      b.addEventListener('click', () => setKoma(Number(b.dataset.koma)));
    });

    // Helper: draw stylized anime paper-bird / shooting star glyph
    function drawBird(x, y, angle, wingPhase, alpha, isGhost) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      const wingY = Math.sin(wingPhase) * 14;

      ctx.beginPath();
      ctx.moveTo(20, 0);
      ctx.lineTo(-10, -7);
      ctx.lineTo(-4, 0);
      ctx.lineTo(-12, 7);
      ctx.closePath();

      if (isGhost) {
        ctx.strokeStyle = `rgba(78, 168, 222, ${alpha})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#f4efe6';
        ctx.shadowColor = 'rgba(230, 57, 70, 0.75)';
        ctx.shadowBlur = 14;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // Expressive animated wing sweep
      ctx.beginPath();
      ctx.moveTo(4, -2);
      ctx.quadraticCurveTo(-8, -16 + wingY, -22, -6 + wingY * 0.7);
      ctx.lineTo(-4, 1);
      ctx.closePath();

      if (isGhost) {
        ctx.strokeStyle = `rgba(230, 57, 70, ${alpha * 0.85})`;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#e63946';
        ctx.fill();
      }

      ctx.restore();
    }

    // Background stars for twilight canvas
    const stars = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 73) % (W - 20)) + 10,
      y: ((i * 41) % (H - 70)) + 12,
      r: (i % 3 === 0 ? 1.5 : 0.9)
    }));

    function drawScene(drawnFrame) {
      // Twilight gradient sky
      const grad = ctx.createLinearGradient(0, 0, 0, H);
      grad.addColorStop(0, '#090c18');
      grad.addColorStop(0.62, '#171f36');
      grad.addColorStop(1, '#3b2434');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Subtle animator field guide grid (カメラフレーム枠)
      ctx.strokeStyle = 'rgba(244, 239, 230, 0.08)';
      ctx.lineWidth = 1;
      ctx.strokeRect(18, 16, W - 36, H - 32);
      ctx.beginPath();
      ctx.moveTo(W / 2 - 12, H / 2);
      ctx.lineTo(W / 2 + 12, H / 2);
      ctx.moveTo(W / 2, H / 2 - 12);
      ctx.lineTo(W / 2, H / 2 + 12);
      ctx.stroke();

      // Twinkling stars
      stars.forEach((s, idx) => {
        const a = 0.35 + 0.45 * Math.sin(drawnFrame * 0.14 + idx);
        ctx.fillStyle = `rgba(244, 239, 230, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      // Motion arc guide line (軌道ガイド)
      ctx.save();
      ctx.setLineDash([4, 6]);
      ctx.strokeStyle = 'rgba(240, 168, 90, 0.28)';
      ctx.beginPath();
      for (let t = 0; t <= 1; t += 0.04) {
        const px = 46 + t * (W - 92);
        const py = H * 0.54 - Math.sin(t * Math.PI * 2) * 58;
        if (t === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.restore();

      // Compute position along figure-wave cycle (48 base frames = 2.0 sec loop)
      const t = (drawnFrame % 48) / 48;
      const x = 46 + t * (W - 92);
      const y = H * 0.54 - Math.sin(t * Math.PI * 2) * 58;
      const dx = W - 92;
      const dy = -Math.cos(t * Math.PI * 2) * 58 * Math.PI * 2;
      const angle = Math.atan2(dy, dx);
      const wingPhase = drawnFrame * 0.52;

      // Draw onion-skin (透かし) previous keyframes so user sees frame spacing!
      trails.forEach((tr, idx) => {
        const alpha = ((idx + 1) / (trails.length + 1)) * 0.55;
        drawBird(tr.x, tr.y, tr.angle, tr.wingPhase, alpha, true);
      });

      // Draw current hero cel frame
      drawBird(x, y, angle, wingPhase, 1, false);

      // Bottom subtle HUD stamp
      ctx.fillStyle = 'rgba(244, 239, 230, 0.65)';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.fillText(`ONION SKIN: ON  //  DRAWING #${String((drawnFrame % 48) + 1).padStart(2, '0')}`, 26, H - 24);
    }

    updateTimesheetMarks();
    drawScene(0);

    function loop(now) {
      if (now - last24Tick >= 1000 / 24) {
        last24Tick = now;
        frameIndex += 1;

        const sheetRow = frameIndex % 12;
        cells.forEach((c, i) => c.classList.toggle('is-now', i === sheetRow));

        // Only step animation drawing on active koma cadence
        if (frameIndex % koma === 0) {
          const t = (frameIndex % 48) / 48;
          const x = 46 + t * (W - 92);
          const y = H * 0.54 - Math.sin(t * Math.PI * 2) * 58;
          const dx = W - 92;
          const dy = -Math.cos(t * Math.PI * 2) * 58 * Math.PI * 2;
          const angle = Math.atan2(dy, dx);
          const wingPhase = frameIndex * 0.52;

          // Clear wrap-around trail smoothly
          if (trails.length && x < trails[trails.length - 1].x) {
            trails.length = 0;
          }
          drawScene(frameIndex);
          trails.push({ x, y, angle, wingPhase });
          if (trails.length > 5) trails.shift();
        }
      }
      requestAnimationFrame(loop);
    }

    requestAnimationFrame(loop);
  }

  /* ------------------------------------------------------------------------
     9. SCROLL REVEAL & ANIMATED COUNTERS
  ------------------------------------------------------------------------ */
  function initScrollReveals() {
    const reveals = Array.from(document.querySelectorAll('.reveal'));
    const counters = Array.from(document.querySelectorAll('.counter'));

    if ('IntersectionObserver' in window) {
      const revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              revealObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
      );

      reveals.forEach((el) => revealObs.observe(el));

      const counterObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              animateCounter(entry.target);
              counterObs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35 }
      );

      counters.forEach((c) => counterObs.observe(c));
    } else {
      reveals.forEach((el) => el.classList.add('is-in'));
      counters.forEach((c) => { c.textContent = c.dataset.target; });
    }
  }

  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(target * eased));
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = String(target);
      }
    }
    requestAnimationFrame(step);
  }

  /* ------------------------------------------------------------------------
     10. MODALS CONTROLLER (WORK / PV SHOWREEL / NEWS / CONTACT)
  ------------------------------------------------------------------------ */
  let activeModal = null;

  function openModal(modalEl) {
    if (!modalEl) return;
    if (activeModal && activeModal !== modalEl) {
      closeModal(activeModal);
    }
    modalEl.classList.add('is-open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    activeModal = modalEl;
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('is-open');
    modalEl.setAttribute('aria-hidden', 'true');
    if (modalEl.id === 'pvModal') {
      stopPvPlayback();
    }
    if (activeModal === modalEl) {
      activeModal = null;
      document.body.classList.remove('is-locked');
    }
  }

  function openWorkModal(workId) {
    const work = WORKS_DATA[workId];
    const modal = document.getElementById('workModal');
    if (!work || !modal) return;

    document.getElementById('workModalImg').src = work.image;
    document.getElementById('workModalImg').alt = work.jpTitle;
    document.getElementById('workModalCategory').textContent = work.category;
    document.getElementById('workModalYear').textContent = work.year;
    document.getElementById('workModalEn').textContent = work.enTitle;
    document.getElementById('workModalTitle').textContent = work.jpTitle;
    document.getElementById('workModalTagline').textContent = work.tagline;
    document.getElementById('workModalSynopsis').textContent = work.synopsis;

    const creditsEl = document.getElementById('workModalCredits');
    creditsEl.innerHTML = Object.entries(work.credits)
      .map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)
      .join('');

    const pvBtn = document.getElementById('workModalPvBtn');
    pvBtn.onclick = () => openPvModal();

    const craftBtn = document.getElementById('workModalCraftBtn');
    craftBtn.classList.toggle('is-hidden', !work.hasCraft);
    craftBtn.onclick = () => {
      closeModal(modal);
      const craftSec = document.getElementById('craft');
      if (craftSec) craftSec.scrollIntoView({ behavior: 'smooth' });
    };

    openModal(modal);
  }

  /* Interactive Cinema PV Showreel Modal */
  function stopPvPlayback() {
    const video = document.getElementById('pvVideo');
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }

  function openPvModal(videoUrl = PV_VIDEO_URL) {
    const modal = document.getElementById('pvModal');
    const video = document.getElementById('pvVideo');
    if (!modal) return;
    if (video) {
      if (videoUrl && video.getAttribute('src') !== videoUrl) {
        video.src = videoUrl;
      }
      video.currentTime = 0;
      video.play().catch(() => {});
    }
    openModal(modal);
  }

  function initModalsAndForms() {
    // Open PV triggers
    document.querySelectorAll('[data-open-pv]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        openPvModal();
      });
    });

    // News Reader Modal triggers
    document.querySelectorAll('[data-news-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = NEWS_DATA[Number(btn.dataset.newsId)];
        const modal = document.getElementById('newsModal');
        if (!item || !modal) return;

        document.getElementById('newsModalDate').textContent = item.date;
        const tagEl = document.getElementById('newsModalTag');
        tagEl.textContent = item.tag;
        tagEl.className = `news-item__tag ${item.tagClass}`;
        document.getElementById('newsModalTitle').textContent = item.title;
        document.getElementById('newsModalBody').innerHTML = item.paragraphs
          .map((p) => `<p>${p}</p>`)
          .join('');
        openModal(modal);
      });
    });

    // Contact & Recruit Entry Modal
    const contactModal = document.getElementById('contactModal');
    const formTabs = Array.from(document.querySelectorAll('[data-form-tab]'));
    const fOrgGroup = document.getElementById('fOrgGroup');
    const fRoleGroup = document.getElementById('fRoleGroup');
    const fPortfolioGroup = document.getElementById('fPortfolioGroup');
    const fRoleSelect = document.getElementById('fRole');
    const studioForm = document.getElementById('studioForm');
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');

    function switchContactTab(mode, prefillRole) {
      const isRecruit = mode === 'recruit';
      formTabs.forEach((t) => {
        const active = t.dataset.formTab === mode;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });
      if (fOrgGroup) fOrgGroup.classList.toggle('is-hidden', isRecruit);
      if (fRoleGroup) fRoleGroup.classList.toggle('is-hidden', !isRecruit);
      if (fPortfolioGroup) fPortfolioGroup.classList.toggle('is-hidden', !isRecruit);
      if (prefillRole && fRoleSelect) fRoleSelect.value = prefillRole;
    }

    formTabs.forEach((tab) => {
      tab.addEventListener('click', () => switchContactTab(tab.dataset.formTab));
    });

    document.querySelectorAll('[data-open-contact]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (studioForm) {
          studioForm.reset();
          studioForm.classList.remove('is-hidden');
        }
        if (formSuccess) formSuccess.classList.add('is-hidden');
        if (formError) formError.textContent = '';

        switchContactTab(btn.dataset.openContact || 'business', btn.dataset.role || '');
        openModal(contactModal);
      });
    });

    if (studioForm) {
      studioForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('fName').value.trim();
        const email = document.getElementById('fEmail').value.trim();
        const msg = document.getElementById('fMessage').value.trim();

        if (!name || !email || !msg) {
          formError.textContent = '必須項目をすべてご入力ください。';
          return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          formError.textContent = '正しい形式のメールアドレスをご入力ください。';
          return;
        }

        formError.textContent = '';
        studioForm.classList.add('is-hidden');
        formSuccess.classList.remove('is-hidden');
      });
    }

    // Close modal handlers
    document.querySelectorAll('[data-close-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const parentModal = el.closest('.modal');
        closeModal(parentModal);
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && activeModal) {
        closeModal(activeModal);
      }
    });

    // Toast demo links
    const toast = document.getElementById('toast');
    let toastTimer = null;
    document.querySelectorAll('[data-toast]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.preventDefault();
        if (!toast) return;
        toast.textContent = el.dataset.toast;
        toast.classList.add('is-show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove('is-show'), 3400);
      });
    });
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
  ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNavigation();
    initHeroShowreel();
    initWorksArchive();
    initGengaComparison();
    initPipelineTabs();
    initTimingLab();
    initScrollReveals();
    initModalsAndForms();
  });
})();
