{
  const $ = id => document.getElementById(id);
  const hd = $("hd"), prog = $("prog"), top = $("top"), menu = $("menu"), nav = $("nav");
  const onScroll = () => {
    hd.classList.toggle("on", scrollY > 20);
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
    top.classList.toggle("show", scrollY > 900);
  };
  addEventListener("scroll", onScroll, {passive: true});
  onScroll();
  top.onclick = () => scrollTo({top: 0, behavior: "smooth"});
  menu.onclick = () => { const o = nav.classList.toggle("open"); menu.setAttribute("aria-expanded", o); };
  nav.addEventListener("click", e => { if (e.target.closest("a")) { nav.classList.remove("open"); menu.setAttribute("aria-expanded", false); } });

  const qs = $("quotes");
  if (qs) {
    const step = d => qs.scrollBy({left: d * (qs.firstElementChild.offsetWidth + 20), behavior: "smooth"});
    $("qp").onclick = () => step(-1);
    $("qn").onclick = () => step(1);
    qs.addEventListener("keydown", e => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); });
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = el => {
    const n = +el.dataset.n, pre = el.dataset.pre || "", suf = el.dataset.suf || "", t0 = performance.now();
    const tick = t => { const k = Math.min(1, (t - t0) / 1400), v = Math.round(n * (1 - (1 - k) ** 3)); el.textContent = pre + v.toLocaleString("en-US") + suf; if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    const s = e.target.querySelector("[data-n]");
    if (s && !still) count(s);
    io.unobserve(e.target);
  }), {threshold: .12});
  document.querySelectorAll(".rv").forEach((el, i) => { if (!el.style.transitionDelay) el.style.transitionDelay = ((i % 4) * 0.08) + "s"; io.observe(el); });

  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const secs = links.map(a => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  if (secs.length) {
    const so = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
    }), {rootMargin: "-45% 0px -50% 0px"});
    secs.forEach(s => so.observe(s));
  }
}
{
  const chips = document.querySelectorAll(".chips button");
  chips.forEach(b => b.onclick = () => {
    chips.forEach(x => x.classList.toggle("on", x === b));
    document.querySelectorAll("#camps .ccard").forEach(c => c.classList.toggle("hide", b.dataset.f !== "all" && c.dataset.p !== b.dataset.f));
  });
}
