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
  const full = viewer.querySelector("#actual-size");
  const title = document.title;
  let active = 0;
  function show() {
    if (viewer.open) viewer.close();
    active = Math.max(0, chapters.findIndex(el => "#" + el.id === location.hash));
    chapters.forEach((chapter, i) => {
      chapter.hidden = i !== active;
      if (i === active) {
        const shot = chapter.querySelector("img");
        shot.loading = "eager";
        document.title = chapter.querySelector("h2").textContent + " | " + title;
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
  document.querySelector(".guide-keys").hidden = false;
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
  const menu = viewer.querySelector(".step-menu");
  const label = viewer.querySelector("#image-caption");
  const position = viewer.querySelector("#image-count");
  const photo = viewer.querySelector(".photo");
  const marks = viewer.querySelector(".marks");
  let photos = [];
  let current = 0;
  function selectImage(i) {
    current = (i + photos.length) % photos.length;
    const link = photos[current];
    const alt = link.querySelector("img").alt;
    zoom.alt = alt;
    zoom.src = link.href;
    const caption = link.closest("figure")?.querySelector("figcaption");
    const hint = caption ? Array.from(caption.childNodes, node => node.textContent.trim()).filter(Boolean).join("　") : "";
    label.textContent = hint || alt;
    marks.replaceChildren(...Array.from(link.querySelectorAll(".aim,.pin"), mark => mark.cloneNode(true)));
    position.value = (current + 1) + " / " + photos.length;
    menu.hidden = photos.length < 2;
    viewer.classList.remove("natural");
    full.setAttribute("aria-pressed", "false");
    full.textContent = "原寸で見る";
    photo.scrollTo(0,0);
  }
  all(".shot").forEach(link => link.addEventListener("click", e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || typeof viewer.showModal !== "function") return;
    e.preventDefault();
    photos = Array.from(link.closest("article").querySelectorAll(".shot"));
    selectImage(photos.indexOf(link));
    viewer.showModal();
    full.focus({preventScroll:true});
  }));
  viewer.querySelector("#prev-image").addEventListener("click", () => selectImage(current - 1));
  viewer.querySelector("#next-image").addEventListener("click", () => selectImage(current + 1));
  viewer.addEventListener("keydown", e => {
    if (viewer.classList.contains("natural") && photo.contains(e.target) && photo.scrollWidth > photo.clientWidth) return;
    if (photos.length < 2 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectImage(current + (e.key === "ArrowRight" ? 1 : -1));
    }
  });
  full.addEventListener("click", () => {
    const expanded = viewer.classList.toggle("natural");
    full.setAttribute("aria-pressed", String(expanded));
    full.textContent = expanded ? "画面に合わせる" : "原寸で見る";
    if (expanded) photo.focus({preventScroll:true});
    else photo.scrollTo(0,0);
  });
  viewer.addEventListener("click", e => {
    if (e.target === viewer || e.target === zoom) viewer.close();
  });
  window.addEventListener("hashchange", show);
  show();
})();
