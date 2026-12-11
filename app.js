/* ============================================================
   이도혜 퍼스널 브랜딩 허브 — app.js
   ============================================================ */
(function () {
  'use strict';

  /* ───────────── nav ───────────── */
  var nav = document.getElementById('nav');
  var navLinks = document.getElementById('navLinks');
  var navToggle = document.getElementById('navToggle');

  function onScroll() {
    if (window.scrollY > 12) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      var open = navLinks.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
    });
    navLinks.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        navLinks.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* active section */
  var sections = ['career', 'books', 'videos', 'columns', 'programs', 'channels']
    .map(function (id) { return document.getElementById(id); })
    .filter(Boolean);

  var navAnchors = Array.prototype.slice.call(navLinks.querySelectorAll('a'));
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      navAnchors.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  sections.forEach(function (s) { spy.observe(s); });

  /* ───────────── reveal ───────────── */
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach(function (el, i) {
    el.style.transitionDelay = Math.min(i * 40, 240) + 'ms';
    io.observe(el);
  });

  /* ───────────── scroll + flash helper ───────────── */
  function goTo(sel) {
    var el = document.querySelector(sel);
    if (!el) return;
    var y = el.getBoundingClientRect().top + window.pageYOffset - 84;
    window.scrollTo({ top: y, behavior: 'smooth' });
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
    setTimeout(function () { el.classList.remove('flash'); }, 1700);
  }

  /* ───────────── orbit ───────────── */
  var svg = document.getElementById('orbit');
  if (svg) {
    var NS = 'http://www.w3.org/2000/svg';
    var CX = 330, CY = 310;

    var COLORS = {
      gold: '#f59e0b', red: '#f04452', green: '#34d399', blue: '#4f8cff',
      purple: '#8b5cf6', cyan: '#22d3ee', amber: '#fbbf24'
    };

    var NODES = [
      { id: 'books',    label: '저서',        value: '27권',    angle: -90, r: 150, color: 'gold',   href: '#books',
        subs: [{ a: -66, label: 'AI 콘텐츠' }] },
      { id: 'youtube',  label: '유튜브',      value: '4만+',    angle: -35, r: 150, color: 'red',    href: '#videos',
        subs: [{ a: -12, label: '법령 MCP' }] },
      { id: 'cafe',     label: '네이버 카페', value: '33,480+', angle: 8,   r: 150, color: 'green',  href: '#columns', big: true,
        subs: [{ a: 30, label: '모두의 AI' }] },
      { id: 'media',    label: '방송·언론',   value: 'YTN·BBS', angle: 50,  r: 150, color: 'blue',   href: '#media', big: true,
        subs: [{ a: 78, label: '황금나침반' }] },
      { id: 'career',   label: '경력·활동',   value: '대표',      angle: 130, r: 150, color: 'purple', href: '#career',
        subs: [{ a: 152, label: 'AI 강사 양성' }] },
      { id: 'channels', label: '채널',        value: '8곳',       angle: 178, r: 150, color: 'cyan',   href: '#channels',
        subs: [{ a: 200, label: '리틀리' }] },
      { id: 'programs', label: '교육 프로그램', value: '맞춤교육', angle: 222, r: 150, color: 'amber',  href: '#programs',
        subs: [{ a: 244, label: '실전 6주' }] }
    ];

    function pt(angle, radius) {
      var rad = angle * Math.PI / 180;
      return { x: CX + radius * Math.cos(rad), y: CY + radius * Math.sin(rad) };
    }
    function el(name, attrs) {
      var n = document.createElementNS(NS, name);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }

    var gLinks = el('g', { 'class': 'o-links' });
    var gSubs = el('g', { 'class': 'o-subs' });
    var gNodes = el('g', { 'class': 'o-nodes' });

    // insert before the center node so the portrait stays on top
    var center = document.getElementById('centerNode');
    svg.insertBefore(gLinks, center);
    svg.insertBefore(gSubs, center);
    svg.insertBefore(gNodes, center);

    var lineEls = [];

    NODES.forEach(function (node) {
      var p = pt(node.angle, node.r);
      var color = COLORS[node.color];

      // curved connector from center
      var mx = (CX + p.x) / 2, my = (CY + p.y) / 2;
      var perpX = -(p.y - CY), perpY = (p.x - CX);
      var len = Math.sqrt(perpX * perpX + perpY * perpY) || 1;
      var bend = 14;
      var cx = mx + (perpX / len) * bend, cy = my + (perpY / len) * bend;

      var path = el('path', {
        d: 'M' + CX + ' ' + CY + ' Q' + cx + ' ' + cy + ' ' + p.x + ' ' + p.y,
        'class': 'o-line'
      });
      path.style.stroke = 'url(#lineGrad)';
      gLinks.appendChild(path);
      lineEls.push(path);

      // sub nodes
      var subEls = [];
      node.subs.forEach(function (sub) {
        var sp = pt(sub.a, 200);
        var anchor = sp.x < CX ? 'end' : 'start';
        var dx = sp.x < CX ? -9 : 9;

        var sp2 = pt(sub.a, 200);
        var subLine = el('line', {
          x1: p.x, y1: p.y, x2: sp2.x, y2: sp2.y,
          stroke: 'rgba(255,255,255,.10)', 'stroke-width': '1'
        });
        gLinks.appendChild(subLine);

        var g = el('g', { 'class': 'o-sub' });
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'link');
        g.setAttribute('aria-label', sub.label + ' — ' + node.label + ' 섹션으로 이동');
        g.style.cursor = 'pointer';

        var c = el('circle', { cx: sp2.x, cy: sp2.y, r: 3.4, fill: color, opacity: '.75' });
        var t = el('text', {
          x: sp2.x + dx, y: sp2.y + 3.5, 'text-anchor': anchor
        });
        t.textContent = sub.label;

        g.appendChild(c);
        g.appendChild(t);
        gSubs.appendChild(g);

        var activate = function () { goTo(sub.href); };
        g.addEventListener('click', activate);
        g.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
        });
        subEls.push(g);
      });

      // main node
      var g = el('g', {
        'class': 'o-node', tabindex: '0', role: 'link',
        'aria-label': node.label + ' ' + node.value + ' — ' + node.label + ' 섹션으로 이동'
      });

      var R = node.big ? 35 : 29;
      var halo = el('circle', { cx: p.x, cy: p.y, r: R + 17, fill: color, 'class': 'halo' });
      var ring = el('circle', { cx: p.x, cy: p.y, r: R, stroke: color, 'class': 'ring' });
      var val = el('text', {
        x: p.x, y: p.y + 1, 'text-anchor': 'middle', 'class': 'o-val', 'dominant-baseline': 'middle'
      });
      val.textContent = node.value;
      var L = node.value.length;
      val.style.fontSize = L <= 4 ? '15.5px' : (L <= 6 ? '13.5px' : '12px');

      var lab = el('text', {
        x: p.x, y: p.y + R + 16, 'text-anchor': 'middle', 'class': 'o-lab'
      });
      lab.textContent = node.label;

      g.appendChild(halo);
      g.appendChild(ring);
      g.appendChild(val);
      g.appendChild(lab);
      gNodes.appendChild(g);

      var activate = function () { goTo(node.href); };
      g.addEventListener('click', activate);
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
      });

      // hover highlight
      function bright(on) {
        gNodes.querySelectorAll('.o-node').forEach(function (n) {
          if (n === g) return;
          n.style.opacity = on ? '.42' : '';
        });
        subEls.forEach(function (s) { s.style.opacity = on ? '1' : ''; });
        lineEls.forEach(function (l) { l.style.opacity = on ? (l === path ? '.95' : '.18') : ''; });
      }
      g.addEventListener('mouseenter', function () { bright(true); });
      g.addEventListener('mouseleave', function () { bright(false); });
      g.addEventListener('focus', function () { bright(true); });
      g.addEventListener('blur', function () { bright(false); });
    });

    var centerNode = document.getElementById('centerNode');
    if (centerNode) {
      centerNode.addEventListener('click', function () { goTo('#career'); });
      centerNode.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goTo('#career'); }
      });
    }
  }

  /* ───────────── tabs ───────────── */
  document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
    var btns = wrap.querySelectorAll('.tab');
    var panels = wrap.querySelectorAll('[data-panel]');
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-tab');
        btns.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-selected', on ? 'true' : 'false');
        });
        panels.forEach(function (p) {
          var on = p.getAttribute('data-panel') === id;
          p.classList.toggle('is-on', on);
          p.hidden = !on;
        });
      });
    });
  });

  /* ───────────── AI assistant ───────────── */
  var modal = document.getElementById('aiModal');
  var body = document.getElementById('chatBody');
  var form = document.getElementById('chatForm');
  var input = document.getElementById('chatInput');
  var chips = document.getElementById('chips');
  var lastFocus = null;

  var KB = [
    {
      k: ['누구', '소개', '프로필', '어떤 분', '이도혜는', '누구세요', '누구인가요', '자기소개'],
      a: '<b>이도혜</b>는 AI 전문강사이자 <b>한국AI콘텐츠연구소(한콘연) 대표</b>입니다. 생성형 AI를 어렵고 낯선 기술이 아니라 내 업무와 일상에 바로 쓰는 도구로 전하는 일을 합니다.<ul><li>저서 <b>27권</b> · 유튜브 <b>4만+</b> · 네이버 카페 <b>33,480+</b> 회원</li><li>YTN 사이언스 · BBS 불교방송 출연</li><li>기업·공공기관·교육기관 AI 실무 강연</li></ul>'
    },
    {
      k: ['경력', '이력', '활동', '뭐 하', '무슨 일', '커리어', '대표'],
      a: '주요 활동은 이렇습니다.<ul><li><b>한국AI콘텐츠연구소(한콘연) 대표</b> — AI 교육·콘텐츠 연구</li><li><b>AI 전문강사</b> — 생성형 AI 실무, 콘텐츠 제작, 업무 자동화</li><li><b>한콘연 AI 전문 강사 양성 과정 1·2·3기</b> 운영</li><li><b>네이버 카페 ‘한콘연’</b>(33,480+)과 <b>유튜브 ‘AI강사 이도혜’</b>(4만+) 직접 운영</li><li>저서 27권 집필</li></ul>'
    },
    {
      k: ['강의', '강연', '프로그램', '교육', '특강', '수업', '커리큘럼', '무엇을 가르'],
      a: '지금 운영하는 프로그램입니다.<ul><li><b>기업·기관 맞춤 AI 특강</b> — 조직·직무별 생성형 AI 실무</li><li><b>한콘연 300명 온라인 특강</b> — 정기 무료 특강</li><li><b>실전 6주 과정</b> — 6주 실습으로 내 업무에 AI 붙이기</li><li><b>AI 1인 비즈니스 자동화</b> — 1인 사업 반복 업무 줄이기</li><li><b>주간 온라인 클래스</b> — 월 ‘헤르메스 에이전트’ · 화 ‘SY 무료특강’</li><li><b>AI 전문 강사 양성 과정</b> — 강사 데뷔까지</li></ul>'
    },
    {
      k: ['책', '저서', '도서', '집필', '출간', '몇 권', '베스트'],
      a: '<b>저서 27권</b>을 냈습니다. 2023년 7권, 2024년 17권, 2026년 3권입니다.<ul><li>『AI로 10배 빠르게 일하는 법』 (2026, 미디어북)</li><li>『초보도 바로 되는 AI 콘텐츠』 (2026, 미디어북)</li><li>『나 대신 일하는 AI』</li><li>『생성형 AI 프롬프트 엔지니어링』 『이것이 AI 에이전트·챗봇이다』 외</li></ul>두 2026년 도서는 <a href="https://www.yes24.com/product/goods/189521546" target="_blank" rel="noopener">예스24</a>에서 볼 수 있습니다.'
    },
    {
      k: ['유튜브', '구독', '영상', 'youtube', '채널'],
      a: '유튜브 <b>‘AI강사 이도혜 — 오늘 배워, 바로 쓰는 AI’</b>를 운영합니다. 구독자 <b>4만+</b>.<ul><li>최신: 법제처 ‘법령 MCP’ 연결법</li><li>한콘연 300특강 수노AI 현장</li><li>3기 수료식 인사말</li></ul><a href="https://www.youtube.com/@이도혜ai" target="_blank" rel="me noopener noreferrer">유튜브 채널 열기 →</a>'
    },
    {
      k: ['카페', '네이버', '커뮤니티', '회원', '한콘연 카페'],
      a: '네이버 카페 <b>‘한콘연(한국AI콘텐츠연구소) 공식 카페’</b>를 직접 운영합니다. 회원 <b>33,480+</b>.<ul><li>매일 AI 활용 글 — 모두의 AI, EBS AI이솦, 피클·키링 비교</li><li>무료 온라인 특강 공지</li></ul><a href="https://cafe.naver.com/gptdohye" target="_blank" rel="noopener">카페 바로가기 →</a>'
    },
    {
      k: ['방송', 'ytn', 'bbs', '언론', '출연', '인터뷰', '티비', 'tv'],
      a: '방송·언론 활동입니다.<ul><li><b>YTN 사이언스 ‘황금나침반’</b> — AI 올바른 사용법</li><li><b>BBS 불교방송</b> — AI 교육 이야기</li><li><b>한국잡월드 공식 인터뷰</b> 『잡있쇼』 AI 전문가 편</li><li><b>유리스마TV</b> — 챗GPT 소개와 활용법</li></ul>'
    },
    {
      k: ['섭외', '문의', '연락', '이메일', '메일', '출강', '강연료', '비용', '가격', '얼마'],
      a: '강연·교육 문의는 아래로 주시면 됩니다. 일정·대상·주제를 알려주시면 검토 후 회신드립니다.<ul><li>이메일 <a href="mailto:dohye.edu@gmail.com">dohye.edu@gmail.com</a></li><li><a href="https://open.kakao.com/o/sJMrYhEi" target="_blank" rel="noopener">카카오톡 오픈채팅</a></li><li><a href="https://hanconyeon.com/42" target="_blank" rel="noopener">한콘연 강연 의뢰 페이지</a></li></ul>강연료는 일정·대상·주제에 따라 달라 메일로 안내드립니다.'
    },
    {
      k: ['강사 과정', '양성', '자격', '강사가', '강사 되', '데뷔', '기수'],
      a: '한콘연 <b>AI 전문 강사 양성 과정</b>은 1·2·3기까지 운영했습니다. 강의 기획부터 교안·실습 설계, 실제 무대까지 함께합니다. 수료 후 강사로 데뷔한 분들이 이어지고 있습니다. 다음 기수 일정은 <a href="mailto:dohye.edu@gmail.com">dohye.edu@gmail.com</a>이나 <a href="https://cafe.naver.com/gptdohye" target="_blank" rel="noopener">카페</a> 공지로 안내됩니다.'
    },
    {
      k: ['블로그', '글', '칼럼', '티스토리', '포스팅'],
      a: '글은 세 곳에 씁니다.<ul><li><a href="https://cafe.naver.com/gptdohye" target="_blank" rel="noopener">네이버 카페 ‘한콘연’</a> — 매일 AI 활용</li><li><a href="https://gptdohye.tistory.com" target="_blank" rel="noopener">티스토리 gptdohye</a> — AI 뉴스·활용 정리</li><li><a href="https://blog.naver.com/tiffany_story" target="_blank" rel="noopener">네이버 블로그 tiffany_story</a></li></ul>최근 글: ‘모두의 AI란? 정부 무료 AI, 12월 공개 + 2027년 KTX 예매까지’'
    },
    {
      k: ['무료', '공짜', 'free'],
      a: '무료로 들을 수 있는 특강이 있습니다.<ul><li><b>한콘연 300명 온라인 특강</b> — 줌 라이브, 정기 개최 (12/6 ‘무료 AI로 네이버 블로그 글쓰기부터 자동 발행까지’)</li><li><b>화요일 ‘SY 무료특강’</b></li></ul>공지는 <a href="https://cafe.naver.com/gptdohye" target="_blank" rel="noopener">카페</a>에 올라옵니다.'
    },
    {
      k: ['ai 비서', '비서', '이 챗봇', '챗봇', '이 페이지'],
      a: '저는 이 페이지에 공개된 대표님의 이력·강의·저서·채널 정보로 답하는 <b>안내 도우미</b>입니다. 실제 일정 확정이나 섭외는 <a href="mailto:dohye.edu@gmail.com">dohye.edu@gmail.com</a>으로 문의해 주세요.'
    },
    {
      k: ['안녕', '하이', '반가', 'hello', 'hi'],
      a: '안녕하세요! 이도혜 대표의 AI 비서입니다. <b>경력·저서·강의·유튜브·카페·섭외</b> 중 궁금한 것을 물어보세요.'
    }
  ];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function answer(q) {
    var text = q.toLowerCase().replace(/\s+/g, ' ');
    var best = null, bestScore = 0;
    KB.forEach(function (item) {
      var score = 0;
      item.k.forEach(function (kw) {
        if (text.indexOf(kw.toLowerCase()) !== -1) score += kw.length + 1;
      });
      if (score > bestScore) { bestScore = score; best = item; }
    });
    if (best && bestScore >= 2) return best.a;
    return '그 질문은 제가 가진 공개 정보로는 답을 찾지 못했어요. 아래처럼 물어보시면 바로 안내드립니다.<ul><li>“이도혜는 누구인가요?”</li><li>“어떤 강의를 하나요?”</li><li>“저서는 몇 권인가요?”</li><li>“강연 섭외는 어떻게 하나요?”</li></ul>섭외·일정 문의는 <a href="mailto:dohye.edu@gmail.com">dohye.edu@gmail.com</a>으로 보내주세요.';
  }

  function addMsg(html, who) {
    var d = document.createElement('div');
    d.className = 'msg msg-' + who;
    d.innerHTML = html;
    body.appendChild(d);
    body.scrollTop = body.scrollHeight;
    return d;
  }

  function ask(q) {
    if (!q || !q.trim()) return;
    addMsg(esc(q.trim()), 'user');
    var typing = addMsg('<span class="typing"><i></i><i></i><i></i></span>', 'bot');
    setTimeout(function () {
      typing.innerHTML = answer(q);
      body.scrollTop = body.scrollHeight;
    }, 380 + Math.random() * 260);
  }

  function openAI() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    setTimeout(function () { input.focus(); }, 120);
  }
  function closeAI() {
    modal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  document.querySelectorAll('[data-open-ai]').forEach(function (b) {
    b.addEventListener('click', openAI);
  });
  document.querySelectorAll('[data-close-ai]').forEach(function (b) {
    b.addEventListener('click', closeAI);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) closeAI();
  });

  chips.addEventListener('click', function (e) {
    var btn = e.target.closest('.chip');
    if (!btn) return;
    ask(btn.getAttribute('data-q'));
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    ask(input.value);
    input.value = '';
  });

  /* keep tab focus inside the dialog */
  modal.addEventListener('keydown', function (e) {
    if (e.key !== 'Tab') return;
    var f = modal.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])');
    var list = Array.prototype.filter.call(f, function (n) { return n.offsetParent !== null; });
    if (!list.length) return;
    var first = list[0], last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
})();
