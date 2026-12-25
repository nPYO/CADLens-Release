(() => {
  "use strict";
  const all = selector => Array.from(document.querySelectorAll(selector));
  const chapters = all("article");
  const contents = all("#index a");
  const counter = document.querySelector("#counter");
  const prev = document.querySelector("#prev");
  const next = document.querySelector("#next");
  const viewer = document.querySelector("dialog");
  const zoom = viewer.querySelector("img");
  const full = viewer.querySelector("button");
  const title = document.title;
  let active = 0;
  function show() {
    active = Math.max(0, chapters.findIndex(el => "#" + el.id === location.hash));
    chapters.forEach((chapter, i) => {
      chapter.hidden = i !== active;
      if (i === active) {
        const shot = chapter.querySelector("img");
        shot.loading = "eager";
        document.title = shot.alt + " | " + title;
        contents[i].setAttribute("aria-current", "page");
        contents[i].scrollIntoView({block:"nearest", inline:"nearest"});
      } else contents[i].removeAttribute("aria-current");
    });
    prev.href = "#" + chapters[(active + chapters.length - 1) % chapters.length].id;
    next.href = "#" + chapters[(active + 1) % chapters.length].id;
    counter.textContent = (active + 1).toString().padStart(2, "0") + " / " + chapters.length;
    window.scrollTo(0,0);
  }
  document.querySelector("#pager").hidden = false;
  document.addEventListener("keydown", event => {
    if (event.ctrlKey || event.shiftKey || event.altKey || event.metaKey || viewer.open) return;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      (event.key === "ArrowRight" ? next : prev).click();
    }
  });
  let touch;
  const stage = document.querySelector("#stage");
  stage.addEventListener("touchstart", e => {
    touch = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  stage.addEventListener("touchend", e => {
    if (!touch || !e.changedTouches.length || window.visualViewport?.scale > 1.04) return;
    const dx = touch.clientX - e.changedTouches[0].clientX;
    const dy = touch.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(64, Math.abs(dy) * 2)) (dx > 0 ? next : prev).click();
    touch = null;
  }, {passive:true});
  all(".shot").forEach(link => link.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || typeof viewer.showModal !== "function") return;
    e.preventDefault();
    zoom.src = link.href;
    zoom.alt = link.querySelector("img").alt;
    viewer.classList.remove("natural");
    full.setAttribute("aria-pressed", "false");
    full.textContent = "原寸で見る";
    viewer.showModal();
    viewer.querySelector(".photo").scrollTo(0,0);
  }));
  full.addEventListener("click", () => {
    const expanded = viewer.classList.toggle("natural");
    full.setAttribute("aria-pressed", String(expanded));
    full.textContent = expanded ? "画面に合わせる" : "原寸で見る";
  });
  viewer.addEventListener("click", e => {
    if (e.target === viewer || e.target === zoom) viewer.close();
  });
  window.addEventListener("hashchange", show);
  show();
})();
