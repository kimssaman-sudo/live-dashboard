/* 하루 한 자 — 1주차(평일 5글자 山·火·水·木·土 + 토요일 복습 퀴즈 + 일요일 종합 워크북) 데이터 + 렌더러
   (미니앱 index.html 과 인쇄용 print.html 이 함께 씁니다) */
(function () {
  'use strict';

  var CLOUD = '<svg class="cloud-shape" viewBox="0 0 600 168" preserveAspectRatio="none" aria-hidden="true">' +
    '<path d="M74 157 C30 158 6 126 26 102 C4 76 26 42 66 48 C70 16 124 2 156 28 C186 -2 244 0 262 32 C296 4 356 8 376 40 C412 10 474 18 490 54 C526 28 584 44 576 84 C602 104 590 148 552 157 C500 166 104 166 74 157 Z" ' +
    'fill="#FFFDF4" stroke="#3B7FC4" stroke-width="6" stroke-linejoin="round"/></svg>';

  var ARROW = '<svg class="evo-arrow" viewBox="0 0 24 20" aria-hidden="true"><path d="M2 10 H20 M13 3 L21 10 L13 17" fill="none" stroke="#B98C6C" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  var DAYS = [
    {
      day: 1, char: '山', eum: '산', hun: '뫼·산', read: '뫼 산', word: '산', art: 'shan.jpg', scenePos: '50% 42%',
      kid: 'kid-a.png',
      speech: '<span class="hj">山</span>(뫼 산)은 <mark>\u2018뫼(산)\u2019</mark>을 나타내는 글자예요!',
      evoPic: '산봉우리 모습', evoOld: '갑골문 모습', evoNow: '오늘날의 글자',
      alt: '파스텔 동화풍 그림 — 봉우리 세 개가 나란히 우뚝 솟은 산',
      origin: '<mark>산봉우리 세 개</mark>가 나란히 솟은 모양을 본떠 만든 글자예요. 가운데 봉우리가 <mark>가장 높고</mark> 양옆에 작은 봉우리가 있어요. 그래서 <span class="hj">山</span>은 <mark>\u2018산\u2019</mark>을 나타내요.',
      pic: '<svg class="pic" viewBox="0 0 124 120" aria-hidden="true">' +
        '<circle cx="101" cy="21" r="10" fill="#FFD84D" stroke="#3A2314" stroke-width="3.5"/>' +
        '<path d="M2 104 L32 48 L56 104 Z" fill="#9ACB95" stroke="#3A2314" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M22 54 L32 48 L42 54 L36 51 L32 56 L28 51 Z" fill="#FFFFFF" stroke="#3A2314" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M68 104 L90 58 L122 104 Z" fill="#ACD6A4" stroke="#3A2314" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M82 63 L90 58 L98 63 L94 60 L90 65 L87 60 Z" fill="#FFFFFF" stroke="#3A2314" stroke-width="3" stroke-linejoin="round"/>' +
        '<path d="M26 104 L62 20 L98 104 Z" fill="#7FB77E" stroke="#3A2314" stroke-width="4.2" stroke-linejoin="round"/>' +
        '<path d="M47 50 L62 20 L77 50 L69 45 L62 53 L55 45 Z" fill="#FFFFFF" stroke="#3A2314" stroke-width="3.6" stroke-linejoin="round"/>' +
        '<path d="M4 104 H120" stroke="#3A2314" stroke-width="4.2" stroke-linecap="round"/></svg>',
      old: '<svg class="old" viewBox="0 0 120 120" aria-hidden="true">' +
        '<path d="M10 98 L34 46 L48 70 L60 24 L72 70 L86 46 L110 98" fill="none" stroke="#2A1608" stroke-width="8" stroke-linejoin="round" stroke-linecap="round"/>' +
        '<path d="M14 98 H106" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/></svg>'
    },
    {
      day: 2, char: '火', eum: '화', hun: '불', read: '불 화', word: '불', art: 'huo.jpg', scenePos: '50% 50%',
      kid: 'kid-b.png',
      speech: '<span class="hj">火</span>(불 화)는 <mark>\u2018불\u2019</mark>을 나타내는 글자예요!',
      evoPic: '불꽃 모습', evoOld: '갑골문 모습', evoNow: '오늘날의 글자',
      alt: '파스텔 동화풍 그림 — 모닥불 위로 불꽃이 활활 타오르는 풍경',
      origin: '<mark>활활 타오르는 불꽃</mark>의 모양을 본떠 만든 글자예요. 가운데에 <mark>큰 불꽃</mark>이 솟아오르고 양옆에 작은 불꽃이 콕콕 튀어나와 있어요. 그래서 <span class="hj">火</span>는 <mark>\u2018불\u2019</mark>을 나타내요.',
      pic: '<svg class="pic" viewBox="0 0 124 120" aria-hidden="true">' +
        '<path d="M24 104 L100 90" stroke="#8A5630" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M24 90 L100 104" stroke="#A66B3D" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M62 12 C50 34 36 52 42 74 C45 88 53 96 62 96 C71 96 79 88 82 74 C88 52 74 34 62 12 Z" fill="#FF9142" stroke="#3A2314" stroke-width="4.2" stroke-linejoin="round"/>' +
        '<path d="M62 42 C56 54 50 64 54 78 C56 86 58 90 62 90 C66 90 68 86 70 78 C74 64 68 54 62 42 Z" fill="#FFD84D" stroke="#3A2314" stroke-width="3.4" stroke-linejoin="round"/>' +
        '<path d="M16 46 L8 40 M22 26 L18 14 M108 46 L116 40 M102 26 L106 14" fill="none" stroke="#FFB13B" stroke-width="5" stroke-linecap="round"/></svg>',
      old: '<svg class="old" viewBox="0 0 120 120" aria-hidden="true">' +
        '<path d="M60 12 C51 32 49 50 60 68 C71 50 69 32 60 12 Z" fill="none" stroke="#2A1608" stroke-width="7" stroke-linejoin="round"/>' +
        '<path d="M34 40 C28 55 33 70 46 82" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M86 40 C92 55 87 70 74 82" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M47 90 L43 104 M73 90 L77 104" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/></svg>'
    },
    {
      day: 3, char: '水', eum: '수', hun: '물', read: '물 수', word: '물', art: 'shui.jpg', scenePos: '50% 55%',
      kid: 'kid-a.png',
      speech: '<span class="hj">水</span>(물 수)는 <mark>\u2018물\u2019</mark>을 나타내는 글자예요!',
      evoPic: '시냇물 모습', evoOld: '갑골문 모습', evoNow: '오늘날의 글자',
      alt: '파스텔 동화풍 그림 — 풀꽃 핀 들판을 굽이굽이 흐르는 시냇물',
      origin: '<mark>굽이굽이 흐르는 시냇물</mark>의 모양을 본떠 만든 글자예요. 가운데에 물줄기가 흐르고 양옆으로 <mark>작은 물방울이 톡톡</mark> 튀는 모습이 담겨 있어요. 그래서 <span class="hj">水</span>는 <mark>\u2018물\u2019</mark>을 나타내요.',
      pic: '<svg class="pic" viewBox="0 0 124 120" aria-hidden="true">' +
        '<path d="M6 46 q10 -13 21 0 t21 0 t21 0 t21 0 t21 0" fill="none" stroke="#4FB0EA" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M6 70 q10 -13 21 0 t21 0 t21 0 t21 0 t21 0" fill="none" stroke="#3E9FDC" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M6 94 q10 -13 21 0 t21 0 t21 0 t21 0 t21 0" fill="none" stroke="#4FB0EA" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M36 14 C29 23 29 30 36 33 C43 30 43 23 36 14 Z" fill="#9BD9F8" stroke="#3A2314" stroke-width="3.6" stroke-linejoin="round"/>' +
        '<path d="M86 8 C79 17 79 24 86 27 C93 24 93 17 86 8 Z" fill="#9BD9F8" stroke="#3A2314" stroke-width="3.6" stroke-linejoin="round"/></svg>',
      old: '<svg class="old" viewBox="0 0 120 120" aria-hidden="true">' +
        '<path d="M60 10 C47 28 73 42 60 60 C47 78 73 92 60 110" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M34 28 C26 35 26 44 34 49" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M34 68 C26 75 26 84 34 89" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M86 28 C94 35 94 44 86 49" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M86 68 C94 75 94 84 86 89" fill="none" stroke="#2A1608" stroke-width="7" stroke-linecap="round"/></svg>'
    },
    {
      day: 4, char: '木', eum: '목', hun: '나무', read: '나무 목', word: '나무', art: 'mu.jpg', scenePos: '50% 46%',
      kid: 'kid-b.png',
      speech: '<span class="hj">木</span>(나무 목)은 <mark>\u2018나무\u2019</mark>를 나타내는 글자예요!',
      evoPic: '큰 나무 모습', evoOld: '갑골문 모습', evoNow: '오늘날의 글자',
      alt: '파스텔 동화풍 그림 — 가지를 활짝 뻗고 뿌리내린 큰 나무와 새 가족',
      origin: '<mark>가지를 쭉 뻗고</mark> <mark>땅속에 뿌리를 내린</mark> 큰 나무의 모양을 본뜬 글자예요. 위로 뻗은 가지와 아래로 뻗은 뿌리가 가지런히 담겨 있어요. 그래서 <span class="hj">木</span>은 <mark>\u2018나무\u2019</mark>를 나타내요.',
      pic: '<svg class="pic" viewBox="0 0 124 120" aria-hidden="true">' +
        '<path d="M10 84 H114" stroke="#C9A277" stroke-width="4" stroke-linecap="round" stroke-dasharray="1 9"/>' +
        '<path d="M57 84 C47 91 40 97 30 102" fill="none" stroke="#3A2314" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M67 84 C77 91 84 97 94 102" fill="none" stroke="#3A2314" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M62 84 V 106" fill="none" stroke="#3A2314" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M55 84 C56 64 56 46 58 28 L66 28 C68 46 68 64 69 84 Z" fill="#B57B45" stroke="#3A2314" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M58 54 C49 48 42 40 36 29" fill="none" stroke="#3A2314" stroke-width="5.5" stroke-linecap="round"/>' +
        '<path d="M66 44 C74 38 81 30 86 20" fill="none" stroke="#3A2314" stroke-width="5.5" stroke-linecap="round"/>' +
        '<path d="M57 68 C48 64 41 58 34 51" fill="none" stroke="#3A2314" stroke-width="5.5" stroke-linecap="round"/>' +
        '<path d="M67 64 C76 60 84 54 92 46" fill="none" stroke="#3A2314" stroke-width="5.5" stroke-linecap="round"/>' +
        '<circle cx="33" cy="26" r="8.5" fill="#8FC48B" stroke="#3A2314" stroke-width="3.6"/>' +
        '<circle cx="88" cy="17" r="8.5" fill="#A4D29A" stroke="#3A2314" stroke-width="3.6"/>' +
        '<circle cx="30" cy="49" r="8.5" fill="#A4D29A" stroke="#3A2314" stroke-width="3.6"/>' +
        '<circle cx="95" cy="43" r="8.5" fill="#8FC48B" stroke="#3A2314" stroke-width="3.6"/>' +
        '<circle cx="64" cy="24" r="10" fill="#8FC48B" stroke="#3A2314" stroke-width="3.6"/></svg>',
      old: '<svg class="old" viewBox="0 0 120 120" aria-hidden="true">' +
        '<path d="M60 10 V 110" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M60 48 C48 40 42 30 38 16" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M60 48 C72 40 78 30 82 16" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M60 70 C48 78 42 90 38 106" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M60 70 C72 78 78 90 82 106" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/></svg>'
    },
    {
      day: 5, char: '土', eum: '토', hun: '흙', read: '흙 토', word: '흙', art: 'tu.jpg', scenePos: '50% 74%',
      kid: 'kid-a.png',
      speech: '<span class="hj">土</span>(흙 토)는 <mark>\u2018흙\u2019</mark>을 나타내는 글자예요!',
      evoPic: '흙더미 모습', evoOld: '갑골문 모습', evoNow: '오늘날의 글자',
      alt: '파스텔 동화풍 그림 — 흙더미 위로 파릇한 새싹과 분홍 꽃이 돋아난 풍경',
      origin: '<mark>흙이 봉긋 솟은 모양</mark>을 본떠 만든 글자예요. 아래에는 <mark>넓은 땅</mark>이 받치고 있고 그 위로 흙이 도톰하게 올라와 있어요. 그래서 <span class="hj">土</span>는 <mark>\u2018흙\u2019</mark>을 나타내요.',
      pic: '<svg class="pic" viewBox="0 0 124 120" aria-hidden="true">' +
        '<path d="M8 100 H116" stroke="#3A2314" stroke-width="4.2" stroke-linecap="round"/>' +
        '<path d="M18 100 C22 74 42 54 62 54 C82 54 102 74 106 100 Z" fill="#B98455" stroke="#3A2314" stroke-width="4.2" stroke-linejoin="round"/>' +
        '<path d="M34 100 C38 82 48 70 62 68 C76 70 86 82 90 100 Z" fill="#D3A06C"/>' +
        '<circle cx="42" cy="90" r="4.5" fill="#93704C"/><circle cx="80" cy="84" r="3.6" fill="#93704C"/><circle cx="66" cy="93" r="2.8" fill="#93704C"/>' +
        '<path d="M62 54 C62 44 62 36 62 24" fill="none" stroke="#3E8E4A" stroke-width="4.6" stroke-linecap="round"/>' +
        '<path d="M62 38 C52 38 44 32 42 22 C52 22 60 28 62 38 Z" fill="#8FC48B" stroke="#3A2314" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M62 32 C72 32 80 26 82 16 C72 16 64 22 62 32 Z" fill="#A4D29A" stroke="#3A2314" stroke-width="3.2" stroke-linejoin="round"/></svg>',
      old: '<svg class="old" viewBox="0 0 120 120" aria-hidden="true">' +
        '<path d="M10 100 H110" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/>' +
        '<path d="M34 100 C34 72 46 54 60 52 C74 54 86 72 86 100" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M60 72 V 100" fill="none" stroke="#2A1608" stroke-width="8" stroke-linecap="round"/></svg>'
    }
  ];

  function byChar(ch) {
    for (var i = 0; i < DAYS.length; i++) if (DAYS[i].char === ch) return DAYS[i];
    return null;
  }
  function byDay(n) {
    for (var i = 0; i < DAYS.length; i++) if (DAYS[i].day === n) return DAYS[i];
    return DAYS[0];
  }

  /* 포스터 한 장의 HTML (미니앱 화면·A4 인쇄 공용) */
  function renderPoster(d, artBase) {
    artBase = artBase || 'art/';
    return '' +
      '<article class="poster" data-day="' + d.day + '" aria-label="' + d.day + '일차 ' + d.char + ' ' + (d.read || d.eum) + '">' +
        '<div class="cloud">' +
          '<div class="rays" aria-hidden="true"><i></i><i></i><i></i></div>' +
          CLOUD +
          '<div class="cloud-in">' +
            '<div class="hanja-big hj" lang="ko-Hani">' + d.char + '</div>' +
            '<div class="cloud-div" aria-hidden="true"></div>' +
            '<div class="badges">' +
              '<div class="brow"><span class="bd bd-hun">훈</span><span class="bval">' + d.hun + '</span></div>' +
              '<div class="brow"><span class="bd bd-eum">음</span><span class="bval">' + d.eum + '</span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="talk">' +
          '<div class="kid"><img src="' + artBase + d.kid + '" alt=""></div>' +
          '<div class="bubble"><p>' + d.speech + '</p></div>' +
        '</div>' +
        '<div class="evo">' +
          '<div class="evo-head">' +
            '<div class="evo-title">한자의 모양이<br>변해 온 과정</div>' +
            '<div class="evo-step-h"><b>옛 그림</b><small>(' + d.evoPic + ')</small></div>' +
            '<div class="evo-step-h"><b>옛 한자</b><small>(' + d.evoOld + ')</small></div>' +
            '<div class="evo-step-h"><b>지금의 한자</b><small>(' + d.evoNow + ')</small></div>' +
          '</div>' +
          '<div class="evo-body">' +
            '<div class="evo-art">' + d.pic + '</div>' +
            ARROW +
            '<div class="evo-art">' + d.old + '</div>' +
            ARROW +
            '<div class="evo-art now"><span class="hj" lang="ko-Hani">' + d.char + '</span></div>' +
          '</div>' +
        '</div>' +
        '<div class="scene"><img src="' + artBase + d.art + '" alt="' + d.alt + '" style="object-position:' + d.scenePos + '"></div>' +
        '<div class="origin">' +
          '<div class="origin-title">이렇게<br>유래했어요!</div>' +
          '<p class="origin-text">' + d.origin + '</p>' +
        '</div>' +
      '</article>';
  }

  /* ================= 6일차(토) 복습 퀴즈 — A4 인쇄 시트 ================= */
  function quizMatchRightOrder() { return ['土', '山', '火', '水', '木']; }
  var QUIZ_CIRCLE = [
    { text: '\u2018산\u2019\uc744 \ucc3e\uc544 \u25cb \ud574 \ubcf4\uc138\uc694.', opts: ['水', '山', '木'] },
    { text: '\u2018불\u2019\uc744 \ucc3e\uc544 \u25cb \ud574 \ubcf4\uc138\uc694.', opts: ['火', '水', '土'] },
    { text: '\u2018\ub098\ubb34\u2019\ub97c \ucc3e\uc544 \u25cb \ud574 \ubcf4\uc138\uc694.', opts: ['木', '山', '火'] },
    { text: '\u2018\ud759\u2019\uc744 \ucc3e\uc544 \u25cb \ud574 \ubcf4\uc138\uc694.', opts: ['土', '木', '水'] }
  ];
  var QUIZ_READ = [
    { char: '水', opts: ['물 수', '불 화', '나무 목'] },
    { char: '土', opts: ['흙 토', '뫼 산', '물 수'] }
  ];

  function renderQuiz() {
    var left = DAYS.map(function (d) {
      return '<div class="mrow"><span class="mbox"><span class="hj" lang="ko-Hani">' + d.char + '</span></span><i class="mdot"></i></div>';
    }).join('');
    var right = quizMatchRightOrder().map(function (ch) {
      var d = byChar(ch);
      return '<div class="mrow"><i class="mdot"></i><span class="mbox pic">' + d.pic + '</span><span class="mword">' + d.word + '</span></div>';
    }).join('');
    var circle = QUIZ_CIRCLE.map(function (q, i) {
      var opts = q.opts.map(function (ch) { return '<span class="pill"><span class="hj" lang="ko-Hani">' + ch + '</span></span>'; }).join('');
      return '<div class="qrow"><span class="qdot">' + (i + 1) + '</span><span class="qtext">' + q.text + '</span><span class="qopts">' + opts + '</span></div>';
    }).join('');
    var read = QUIZ_READ.map(function (q, i) {
      var opts = q.opts.map(function (t) { return '<span class="pill txt">' + t + '</span>'; }).join('');
      return '<div class="qrow"><span class="qdot">' + (i + 1) + '</span>' +
        '<span class="qprompt hj" lang="ko-Hani">' + q.char + '</span>' +
        '<span class="qtext">무엇이라고 읽을까요?</span><span class="qopts">' + opts + '</span></div>';
    }).join('');

    return '' +
      '<section class="sheet sheet-quiz" aria-label="6일차 복습 퀴즈">' +
        '<header class="sh-head">' +
          '<span class="sh-badge quiz">6일차 · 토요일</span>' +
          '<h1 class="sh-title">복습 퀴즈</h1>' +
          '<span class="sh-name">이름<u></u></span>' +
        '</header>' +
        '<div class="qcard">' +
          '<div class="qcard-h"><span class="qnum">1</span><span>그림과 알맞은 <b>한자를 선으로 이어 보세요</b>.</span></div>' +
          '<div class="match"><div class="col left">' + left + '</div><div class="col right">' + right + '</div></div>' +
        '</div>' +
        '<div class="qcard">' +
          '<div class="qcard-h"><span class="qnum">2</span><span>알맞은 <b>한자에 동그라미</b>를 해 보세요.</span></div>' +
          circle +
        '</div>' +
        '<div class="qcard">' +
          '<div class="qcard-h"><span class="qnum">3</span><span>한자를 보고 <b>뜻과 소리를 골라 동그라미</b> 해 보세요.</span></div>' +
          read +
        '</div>' +
      '</section>';
  }

  /* ================= 7일차(일) 종합 워크북 — A4 인쇄 시트 ================= */
  var FIND_GRID = [
    ['水', '山', '土', '火', '木'],
    ['木', '火', '水', '土', '山'],
    ['火', '土', '山', '木', '水'],
    ['山', '木', '火', '水', '土']
  ];
  var STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.4 l2.9 6 6.6 .9 -4.8 4.6 1.2 6.5 L12 17.3 6.1 20.4 l1.2 -6.5 L2.5 9.3 l6.6 -.9 Z" fill="none" stroke="#E9A21B" stroke-width="1.8" stroke-linejoin="round"/></svg>';

  function renderWorkbook() {
    var trace = DAYS.map(function (d) {
      var cells = '';
      for (var i = 0; i < 5; i++) {
        cells += '<span class="tcell">' + (i < 3 ? '<span class="hj" lang="ko-Hani">' + d.char + '</span>' : '') + '</span>';
      }
      return '<div class="trow">' +
        '<span class="tmeta"><span class="tchar hj" lang="ko-Hani">' + d.char + '</span><span class="tread">' + (d.read || d.eum) + '</span></span>' +
        '<span class="tcells">' + cells + '</span></div>';
    }).join('');
    var grid = FIND_GRID.map(function (row) {
      return row.map(function (ch) {
        return '<span class="fcell"><span class="hj" lang="ko-Hani">' + ch + '</span></span>';
      }).join('');
    }).join('');

    return '' +
      '<section class="sheet sheet-workbook" aria-label="7일차 종합 워크북">' +
        '<header class="sh-head">' +
          '<span class="sh-badge">7일차 · 일요일</span>' +
          '<h1 class="sh-title">종합 워크북</h1>' +
          '<span class="sh-name">이름<u></u></span>' +
        '</header>' +
        '<div class="qcard">' +
          '<div class="qcard-h"><span class="qnum">1</span><span>한자를 <b>보고 따라 써 보세요</b>.</span></div>' +
          trace +
        '</div>' +
        '<div class="qcard">' +
          '<div class="qcard-h"><span class="qnum">2</span><span>이번 주에 배운 <b>다섯 글자를 모두 찾아 같은 글자끼리 같은 색으로 칠해 보세요</b>.</span></div>' +
          '<div class="find-grid">' + grid + '</div>' +
        '</div>' +
        '<div class="praise">' +
          '<span class="praise-msg">오늘도 참 잘했어요!</span>' +
          '<span class="stars">' + STAR_SVG + STAR_SVG + STAR_SVG + '</span>' +
          '<span class="praise-line">부모님 한마디<u></u></span>' +
        '</div>' +
      '</section>';
  }

  /* ================= 오늘의 한자 쓰기 노트 — A4 만능 템플릿 =================
     날짜·이름 + 오늘의 한자 큰 칸(십자 점선) + 뜻/음 + 별점 + 한 줄 메모,
     그리고 큼직한 십자 점선 연습 칸 4×3 = 12칸. 어떤 한자든 쓸 수 있다. */
  function renderNote() {
    var stars = '';
    for (var s = 0; s < 5; s++) stars += STAR_SVG;
    var cells = '';
    for (var r = 0; r < 3; r++) {
      for (var c = 0; c < 4; c++) cells += '<span class="ncell"></span>';
    }
    return '' +
      '<section class="sheet sheet-note" aria-label="오늘의 한자 쓰기 노트">' +
        '<header class="sh-head">' +
          '<span class="sh-badge">매일 쓰기</span>' +
          '<h1 class="sh-title">한자 쓰기 노트</h1>' +
          '<span class="sh-sub">크게 쓰고 천천히 따라 써요</span>' +
        '</header>' +
        '<div class="qcard note-top">' +
          '<div class="note-meta">' +
            '<span class="note-h">오늘의 한자</span>' +
            '<span class="note-field"><b>날짜</b><u class="u-date"></u></span>' +
            '<span class="note-field"><b>이름</b><u class="u-name"></u></span>' +
          '</div>' +
          '<div class="note-main">' +
            '<div class="nbig" aria-hidden="true"></div>' +
            '<div class="note-side">' +
              '<div class="ns-row"><span class="ns-bd hun">뜻</span><span class="ns-line"></span></div>' +
              '<div class="ns-row"><span class="ns-bd eum">음</span><span class="ns-line"></span></div>' +
              '<div class="ns-row ns-star"><span class="ns-lab">오늘의 별점</span><span class="stars">' + stars + '</span></div>' +
              '<div class="nmemo"><span class="nmemo-lab">한 줄 메모</span><span class="nmemo-lines"><i></i><i></i></span></div>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="qcard note-prac">' +
          '<div class="qcard-h"><span class="qnum">1</span><span>오늘의 한자를 <b>천천히 12번</b> 써 보세요.</span></div>' +
          '<div class="ngrid">' + cells + '</div>' +
        '</div>' +
      '</section>';
  }

  window.HANJA_DAYS = DAYS;
  window.HANJA_renderPoster = renderPoster;
  window.HANJA_renderQuiz = renderQuiz;
  window.HANJA_renderWorkbook = renderWorkbook;
  window.HANJA_renderNote = renderNote;
  window.HANJA_byChar = byChar;
  window.HANJA_byDay = byDay;
})();
