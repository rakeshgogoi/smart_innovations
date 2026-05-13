(function () {
  const header = document.querySelector(".header");
  if (!header) return;

  const mobileBtn = header.querySelector(".header__mobile");
  const mobilePanel = document.querySelector("[data-mobile-panel]");
  const dropdownParents = header.querySelectorAll(".header__item--has-sub");

  mobileBtn?.addEventListener("click", function () {
    const open = this.getAttribute("aria-expanded") === "true";
    this.setAttribute("aria-expanded", String(!open));
    mobilePanel?.classList.toggle("is-open", !open);
    document.body.style.overflow = !open ? "hidden" : "";
  });

  dropdownParents.forEach(function (item) {
    const btn = item.querySelector(".header__arrow-wrap");
    const sub = item.querySelector(".header__sub-menu");
    if (!btn || !sub) return;

    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const expanded = btn.getAttribute("aria-expanded") === "true";
      dropdownParents.forEach(function (other) {
        if (other === item) return;
        const b = other.querySelector(".header__arrow-wrap");
        const s = other.querySelector(".header__sub-menu");
        b?.setAttribute("aria-expanded", "false");
        other.classList.remove("header__item--open");
        s?.setAttribute("hidden", "");
      });
      btn.setAttribute("aria-expanded", String(!expanded));
      item.classList.toggle("header__item--open", !expanded);
      if (!expanded) sub.removeAttribute("hidden");
      else sub.setAttribute("hidden", "");
    });

    document.addEventListener("click", function (e) {
      if (!item.contains(e.target)) {
        btn.setAttribute("aria-expanded", "false");
        item.classList.remove("header__item--open");
        sub.setAttribute("hidden", "");
      }
    });
  });

  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length && "IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            io.unobserve(en.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  // Sticky header elevation on scroll
  let lastY = window.scrollY;
  let ticking = false;
  const onScroll = function () {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      const y = window.scrollY;
      header.classList.toggle("is-scrolled", y > 8);
      lastY = y;
      ticking = false;
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Close mobile menu on viewport resize past breakpoint
  const mqDesktop = window.matchMedia("(min-width: 1024px)");
  const handleMq = function (e) {
    if (e.matches && mobilePanel?.classList.contains("is-open")) {
      mobilePanel.classList.remove("is-open");
      mobileBtn?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  };
  if (mqDesktop.addEventListener) mqDesktop.addEventListener("change", handleMq);
  else if (mqDesktop.addListener) mqDesktop.addListener(handleMq);

  // Close mobile menu when a link inside it is tapped
  mobilePanel?.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mobilePanel.classList.remove("is-open");
      mobileBtn?.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });
})();
