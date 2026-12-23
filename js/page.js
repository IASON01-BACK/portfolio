/* 시각 막대, 항해 기록, 그림 바꾸기, 영상 재생을 맡는다. 이 파일이 없어도 글과 사진은 모두 보인다. */
(() => {
  "use strict";
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const number = new Intl.NumberFormat("ko-KR");

  /* ---------- 시각: 처음에는 방문한 사람의 지금 시각에 맞춘다 ---------- */
  const DAYS = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"];
  const now = new Date(), day = (now.getDay() + 6) % 7;
  const clocks = $$("[data-clock]");
  const inWords = (h) => (h === 0 ? "자정" : h === 12 ? "낮 12시" : h < 6 ? `새벽 ${h}시` : h < 12 ? `오전 ${h}시` : h < 18 ? `오후 ${h - 12}시` : `밤 ${h - 12}시`);
  const setHour = (h) => {
    const slot = day * 24 + h, when = `${DAYS[day]} ${inWords(h)}`, count = number.format(AED.weekly[slot]);
    clocks.forEach((c) => { c.value = h; c.setAttribute("aria-valuetext", `${when} 쓸 수 있는 AED ${count}대`); });
    $$("[data-when]").forEach((e) => { e.textContent = when; });
    $$("[data-count]").forEach((e) => { e.textContent = count; });
    window.Field?.setHour(slot);
  };
  if (window.AED && clocks.length) {
    setHour(now.getHours());
    let mine = false; // 방문자가 막대를 직접 움직였는지
    clocks.forEach((c) => c.addEventListener("input", () => { mine = true; setHour(+c.value); }));
    // 골든 4분을 지나는 동안에는 스크롤에 맞춰 낮 3시에서 새벽 3시로 해가 진다.
    const dusk = document.querySelector("[data-dusk]");
    const fall = () => {
      const r = dusk.getBoundingClientRect(), hold = r.height - innerHeight;
      if (mine || r.bottom < 0) return;
      const h = r.top > innerHeight * 0.6 || hold < 200 ? now.getHours() : Math.floor(15 + 12.9 * Math.min(1, Math.max(0, -r.top / (hold * 0.85)))) % 24;
      if (h !== +clocks[0].value) setHour(h);
    };
    if (dusk) addEventListener("scroll", fall, { passive: true });
    addEventListener("field-ready", () => setHour(+clocks[0].value), { once: true });
  }

  /* ---------- 항해: 스크롤한 만큼 배가 나아간다 ---------- */
  const voyage = document.querySelector("[data-sail]");
  if (voyage && window.SHAPES) {
    const { stops } = SHAPES.sea, last = stops[stops.length - 1][2];
    const hours = voyage.querySelector("[data-hours]"), done = voyage.querySelector("[data-stops]");
    let shown = -1;
    const sail = () => {
      const r = voyage.getBoundingClientRect(), vh = innerHeight;
      if (r.bottom < -vh || r.top > vh * 1.5) return;
      const hold = r.height - vh;
      const p = Math.min(1, Math.max(0, hold > vh * 0.8 ? -r.top / (hold * 0.94) : (vh * 0.75 - r.top) / (vh * 0.8)));
      // 앞의 86%는 관측 130곳, 나머지는 뉴질랜드로 돌아오는 긴 항해다.
      const t = Math.round(p < 0.86 ? (p / 0.86) * last : last + ((p - 0.86) / 0.14) * (500 - last));
      if (t === shown) return;
      shown = t;
      const n = stops.filter((s) => s[2] <= t).length;
      hours.textContent = `${t}시간`;
      done.textContent = t >= 500 ? "리틀턴 앞바다 도착" : n >= stops.length ? "130곳 관측 완료 후 귀항" : `관측 지점 130곳 중 ${n}곳`;
      window.Field?.setSail(t);
    };
    addEventListener("scroll", sail, { passive: true });
    addEventListener("resize", sail);
    addEventListener("field-ready", () => { shown = -1; sail(); }, { once: true });
    sail();
  }

  /* ---------- 그 밖의 작업: 고른 줄의 그림을 보여 준다 ---------- */
  $$("[data-others]").forEach((list) => {
    const pick = (e) => {
      const li = e.target.closest("li");
      if (li) $$("li", list).forEach((x) => x.classList.toggle("on", x === li));
    };
    ["pointerover", "focusin", "click"].forEach((type) => list.addEventListener(type, pick));
    // 이력 장에서 눌러 들어오면 그 줄의 그림을 바로 보여 준다.
    const jump = () => { const li = document.getElementById(location.hash.slice(1)); if (li?.parentElement === list) pick({ target: li }); };
    addEventListener("hashchange", jump);
    jump();
  });

  /* ---------- 도표 크게 보기: 이 코드가 없으면 그림 파일이 바로 열린다 ---------- */
  const zooms = $$("a.zoom");
  if (zooms.length) {
    const viewer = document.createElement("dialog"), big = new Image(), close = document.createElement("button");
    viewer.className = "viewer"; close.type = "button"; close.textContent = "닫기";
    viewer.append(close, big); document.body.append(viewer);
    viewer.addEventListener("click", () => viewer.close());
    zooms.forEach((a) => a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      big.src = a.href; big.alt = a.querySelector("img").alt; viewer.setAttribute("aria-label", big.alt);
      viewer.showModal();
    }));
  }

  /* ---------- 영상: 화면에 보일 때만 재생한다 ---------- */
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const watch = new IntersectionObserver((list) => list.forEach(({ target: v, isIntersecting }) => {
    if (isIntersecting && !calm) v.play().catch(() => {}); else v.pause();
  }), { threshold: 0.2 });
  $$("video[data-loop]").forEach((v) => { if (calm) v.controls = true; watch.observe(v); });
})();
