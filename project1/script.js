(function () {
  const panels = Array.from(document.querySelectorAll(".panel"));

// when one panel is active, others inactive
  function setActive(panelEl) {
  // 1) active
  panels.forEach((p) => p.classList.toggle("is-active", p === panelEl));

  // 2) clear highlights once another panel is clicked
  clearHits();

  // 3) cancle timer
  window.clearTimeout(window.__hitTimer);
}


//   starting point panels inactive
  panels.forEach((p) => p.classList.remove("is-active"));

//   click anywhere on the panel to active that panel
  panels.forEach((panel) => panel.addEventListener("click", () => setActive(panel)));

  function clearHits() {
    document.querySelectorAll(".is-hit").forEach((el) => el.classList.remove("is-hit"));
  }

  function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  function flexPattern(s) {
  return escapeRegExp(s).replace(/\s+/g, "\\s+");
}

// wrapp interactive sentences into span
  function wrapFirstOccurrence(panelId, exactText, linkId) {
    const panel = document.getElementById(panelId);
    if (!panel) return false;
    const content = panel.querySelector(".panel__content");
    if (!content) return false;

    const html = content.innerHTML;
    const re = new RegExp(flexPattern(exactText), "i");
    if (!re.test(html)) {
      console.warn(`[wrap] Not found in ${panelId}:`, exactText);
      return false;
    }

    const wrapped = `<span class="js-link" data-link="${linkId}">${exactText}</span>`;
    content.innerHTML = html.replace(re, wrapped);
    return true;
  }

  function insertTargetBefore(panelId, exactText, targetId) {
    const panel = document.getElementById(panelId);
    if (!panel) return false;
    const content = panel.querySelector(".panel__content");
    if (!content) return false;

    const html = content.innerHTML;
    const re = new RegExp(flexPattern(exactText), "i");
    if (!re.test(html)) {
      console.warn(`[target] Not found in ${panelId}:`, exactText);
      return false;
    }

    const marker = `<span class="js-target" data-target="${targetId}"></span>`;
    const wrappedSentence =
      `<span class="js-target-sentence" data-target-sentence="${targetId}">${exactText}</span>`;

    content.innerHTML = html.replace(re, marker + wrappedSentence);
    return true;
  }

  
function scrollTargetIntoRandomView(panelEl, targetId) {
  const scroller = panelEl.querySelector(".panel__content");
  const marker = panelEl.querySelector(`[data-target="${targetId}"]`);
  const sentence = panelEl.querySelector(`[data-target-sentence="${targetId}"]`);
  if (!scroller || !marker || !sentence) return;

  const isMobile = window.innerWidth <= 900;

  if (isMobile) {
    // for phone version, center view
    sentence.scrollIntoView({
      block: "center",
      inline: "nearest",
      behavior: "auto"
    });
  } else {
    // desktop version, random
    const header = panelEl.querySelector(".panel__header");
    const headerH = header ? header.offsetHeight : 0;

    const markerTop = marker.offsetTop;
    const viewH = scroller.clientHeight;
    const maxScroll = scroller.scrollHeight - viewH;

    const safeTop = headerH + 14;
    const safeBottom = 18;

    const minY = Math.min(Math.max(safeTop, 0), viewH);
    const maxY = Math.max(minY + 1, viewH - safeBottom);

    const targetY = minY + Math.random() * (maxY - minY);

    let desired = markerTop - targetY;
    desired = Math.max(0, Math.min(desired, maxScroll));

    scroller.scrollTo({ top: desired, behavior: "auto" });
  }

  sentence.classList.add("is-hit");
}



//   identify interactive sentences in html
  const interactiveA = [
    { id: "a:a1", text: "He knew that his immediate obligation was to dream." },
    { id: "a:a2", text: "He wanted to dream a man; he wanted to dream him in minute entirety and impose him on reality." },
    { id: "a:a3", text: "He was seeking a soul worthy of participating in the universe." },
    { id: "a:a4", text: "He swore he would forget the enormous hallucination which had thrown him off at first, and he sought another method of work." },
    { id: "a:a5", text: "Night after night, the man dreamt him asleep." },
    { id: "a:a6", text: "In the dream of the man that dreamed, the dreamed one awoke." },
    { id: "a:a7", text: "At times, he was disturbed by the impression that all this had already happened . . ." },
    { id: "a:a8", text: "Not to be a man, to be a projection of another man's dreams--what an incomparable humiliation, what madness!" },
    { id: "a:a9", text: "He feared lest his son should meditate on this abnormal privilege and by some means find out he was a mere simulacrum." },
    { id: "a:a10", text: "he understood that he also was an illusion, that someone else was dreaming him." }
  ];

  const interactiveB = [
    { id: "b:b1", text: "Then I reflected that all things happen, happen to one, precisely now." },
    { id: "b:b2", text: "Century follows century, and things happen only in the present." },
    { id: "b:b3", text: "There are countless men in the air, on land and at sea, and all that really happens happens to me . . ." },
    { id: "b:b4", text: "I said aloud, \"I must flee.\"" },
    { id: "b:b5", text: "In ten minutes I had developed my plan." },
    { id: "b:b6", text: "I am a timorous man." },
    { id: "b:b7", text: "I know something about labyrinths." },
    { id: "b:b8", text: "I thought of a maze of mazes, of a sinuous, ever growing maze which would take in both past and future and would somehow involve the stars." },
    { id: "b:b9", text: "For an undetermined period of time I felt myself cut off from the world, an abstract spectator." },
    { id: "b:b10", text: "An invisible labyrinth of time." }
  ];

  const interactiveC = [
    { id: "c:c1", text: "Inevitably,  the river  made  me  think  about  time — Heraclitus'  millennial image." },
    { id: "c:c2", text: "All  at  once,  I  had  the  impression  (according  to psychologists,  it  corresponds  to  a  state  of  fatigue) of  having  lived  that  moment  once  before." },
    { id: "c:c3", text: "There  was  a  long  silence." },
    { id: "c:c4", text: "I  could  tell  that  he  was  barely  paying  attention." },
    { id: "c:c5", text: "Our  conversation  had  already  lasted  too  long  to be  that  of  a  dream." },
    { id: "c:c6", text: "If  I am  dreaming  you,  it's  natural  that  you  know  what I  know." },
    { id: "c:c7", text: "Our  obvious duty,  meanwhile,  is  to  accept  the  dream  just  as  we accept  the  world  and  being  born  and  seeing  and breathing." },
    { id: "c:c8", text: "He  assented  without  a  word." },
    { id: "c:c9", text: "It  pleased  me  that  he  did  not  ask  about  the  success or  failure  of  his  books." },
    { id: "c:c10", text: "We  two,  seated  on  this  bench  in Geneva  or  Cambridge,  are  perhaps  proof  of  this." }
  ];

//   wrapping interactive sentences of all panels
  interactiveA.forEach((x) => wrapFirstOccurrence("panel-a", x.text, x.id));
  interactiveB.forEach((x) => wrapFirstOccurrence("panel-b", x.text, x.id));
  interactiveC.forEach((x) => wrapFirstOccurrence("panel-c", x.text, x.id));

//   locate target sentences 
  const targetsA = [
    { id: "aT1", text: "He knew that his immediate obligation was to dream." },
    { id: "aT2", text: "He wanted to dream a man; he wanted to dream him in minute entirety and impose him on reality." },
    { id: "aT3", text: "He was seeking a soul worthy of participating in the universe." },
    { id: "aT4", text: "At times, he was disturbed by the impression that all this had already happened . . ." },
    { id: "aT5", text: "he understood that he also was an illusion, that someone else was dreaming him." }
  ];

  const targetsB = [
    { id: "bT1", text: "Then I reflected that all things happen, happen to one, precisely now." },
    { id: "bT2", text: "Century follows century, and things happen only in the present." },
    { id: "bT3", text: "I know something about labyrinths." },
    { id: "bT4", text: "I thought of a maze of mazes, of a sinuous, ever growing maze which would take in both past and future and would somehow involve the stars." },
    { id: "bT5", text: "For an undetermined period of time I felt myself cut off from the world, an abstract spectator." }
  ];

  const targetsC = [
    { id: "cT1", text: "Inevitably,  the river  made  me  think  about  time — Heraclitus'  millennial image." },
    { id: "cT2", text: "All  at  once,  I  had  the  impression  (according  to psychologists,  it  corresponds  to  a  state  of  fatigue) of  having  lived  that  moment  once  before." },
    { id: "cT3", text: "There  was  a  long  silence." },
    { id: "cT4", text: "If  I am  dreaming  you,  it's  natural  that  you  know  what I  know." },
    { id: "cT5", text: "Our  obvious duty,  meanwhile,  is  to  accept  the  dream  just  as  we accept  the  world  and  being  born  and  seeing  and breathing." }
  ];

//   final target point
  targetsA.forEach((t) => {
  const ok = insertTargetBefore("panel-a", t.text, t.id);
  if (!ok) console.warn("targetsA failed:", t.id, t.text);
});
  targetsB.forEach((t) => insertTargetBefore("panel-b", t.text, t.id));
  targetsC.forEach((t) => insertTargetBefore("panel-c", t.text, t.id));

  

//   determines which sentence jump to which targets
  const MAP = {
    "a:a1":  { b: "bT1", c: "cT2" },
    "a:a2":  { b: "bT2", c: "cT5" },
    "a:a3":  { b: "bT4", c: "cT1" },
    "a:a4":  { b: "bT5", c: "cT3" },
    "a:a5":  { b: "bT2", c: "cT4" },
    "a:a6":  { b: "bT3", c: "cT1" },
    "a:a7":  { b: "bT1", c: "cT2" },
    "a:a8":  { b: "bT5", c: "cT4" },
    "a:a9":  { b: "bT5", c: "cT3" },
    "a:a10": { b: "bT2", c: "cT4" },

    "b:b1":  { a: "aT1", c: "cT2" },
    "b:b2":  { a: "aT4", c: "cT1" },
    "b:b3":  { a: "aT3", c: "cT3" },
    "b:b4":  { a: "aT2", c: "cT5" },
    "b:b5":  { a: "aT2", c: "cT2" },
    "b:b6":  { a: "aT4", c: "cT3" },
    "b:b7":  { a: "aT3", c: "cT1" },
    "b:b8":  { a: "aT3", c: "cT1" },
    "b:b9":  { a: "aT4", c: "cT2" },
    "b:b10": { a: "aT5", c: "cT4" },

    "c:c1":  { a: "aT3", b: "bT2" },
    "c:c2":  { a: "aT4", b: "bT1" },
    "c:c3":  { a: "aT1", b: "bT5" },
    "c:c4":  { a: "aT5", b: "bT3" },
    "c:c5":  { a: "aT4", b: "bT5" },
    "c:c6":  { a: "aT5", b: "bT2" },
    "c:c7":  { a: "aT2", b: "bT2" },
    "c:c8":  { a: "aT1", b: "bT1" },
    "c:c9":  { a: "aT3", b: "bT4" },
    "c:c10": { a: "aT4", b: "bT1" }
  };

//   only activated panel can be interactive
// clicking interactive lines won't trigger the panel activation 
  document.addEventListener("click", (e) => {
    const link = e.target.closest(".js-link");
    if (!link) return;

    const panelOfLink = link.closest(".panel");
    if (!panelOfLink || !panelOfLink.classList.contains("is-active")) return;

    e.preventDefault();
    e.stopPropagation();

    const linkId = link.getAttribute("data-link");
    const mapping = MAP[linkId];
    if (!mapping) return;

    clearHits();
    link.classList.add("is-hit");

    if (mapping.a) scrollTargetIntoRandomView(document.getElementById("panel-a"), mapping.a);
    if (mapping.b) scrollTargetIntoRandomView(document.getElementById("panel-b"), mapping.b);
    if (mapping.c) scrollTargetIntoRandomView(document.getElementById("panel-c"), mapping.c);

    window.clearTimeout(window.__hitTimer);
    window.__hitTimer = window.setTimeout(() => clearHits(), 5000);
  });
})();
