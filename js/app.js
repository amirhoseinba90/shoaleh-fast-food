(() => {
  "use strict";

  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const fa = (n) => Number(n).toLocaleString("fa-IR");
  const money = (n) => `${fa(n)} تومان`;
  const CART_KEY = "shoaleh:cart";
  const FAV_KEY = "shoaleh:favs";

  const ICON = {
    star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>',
    heart: (on) => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="${on ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2" d="M12 20.5s-7.5-4.6-9.4-9.1C1.2 8.2 3.2 4.8 6.7 4.8c2 0 3.4 1.1 4.3 2.5.9-1.4 2.3-2.5 4.3-2.5 3.5 0 5.5 3.4 4.1 6.6-1.9 4.5-7.4 9.1-7.4 9.1z"/></svg>`
  };

  const state = {
    category: "all",
    search: "",
    cart: load(CART_KEY, []),
    favs: new Set(load(FAV_KEY, []))
  };

  function load(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function persist() {
    localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    localStorage.setItem(FAV_KEY, JSON.stringify([...state.favs]));
  }
  const findItem = (id) => MENU.find((m) => m.id === id) || COMBOS.find((c) => c.id === id);

  // Real photos stored in the repo (assets/images)
  function imgTag(item, cls = "") {
    return `<img src="${item.img}" alt="${item.name}" loading="lazy" decoding="async" class="${cls}" />`;
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast");
    t.textContent = msg;
    t.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("is-visible"), 2200);
  }

  // ---------- Header & nav ----------
  function initHeader() {
    const header = $("#header");
    const toggle = $("#navToggle");
    const nav = $("#nav");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("is-open");
    }));

    const links = $$("a", nav);
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${en.target.id}`));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => spy.observe(s));
  }

  // ---------- Menu ----------
  function renderTabs() {
    $("#tabs").innerHTML = CATEGORIES.map((c) => `
      <button class="tab" role="tab" type="button" data-cat="${c.id}" aria-selected="${c.id === state.category}">${c.label}</button>`).join("");
  }

  function renderMenu() {
    const q = state.search.trim();
    const items = MENU.filter((m) =>
      (state.category === "all" || m.category === state.category) &&
      (!q || m.name.includes(q) || m.desc.includes(q)));

    $("#menuEmpty").hidden = items.length > 0;
    $("#menuGrid").innerHTML = items.map((m, i) => `
      <article class="food-card" style="animation-delay:${i * 50}ms">
        <div class="food-card__media">
          ${imgTag(m)}
          ${m.tag ? `<span class="food-card__tag">${m.tag}</span>` : ""}
          <button class="food-card__fav" type="button" data-fav="${m.id}" aria-pressed="${state.favs.has(m.id)}" aria-label="افزودن ${m.name} به علاقهمندیها">
            ${ICON.heart(state.favs.has(m.id))}
          </button>
        </div>
        <div class="food-card__body">
          <div class="food-card__title"><h3>${m.name}</h3><span class="rating">${ICON.star} ${fa(m.rating)}</span></div>
          <p class="food-card__desc">${m.desc}</p>
          <div class="food-card__foot">
            <span class="price">${fa(m.price)} <small>تومان</small></span>
            <button class="add-btn" type="button" data-add="${m.id}" aria-label="افزودن ${m.name} به سبد">+</button>
          </div>
        </div>
      </article>`).join("");
  }

  function renderCombos() {
    $("#comboGrid").innerHTML = COMBOS.map((c) => {
      const off = Math.round((1 - c.price / c.oldPrice) * 100);
      return `
      <article class="combo reveal">
        ${imgTag(c)}
        <span class="combo__off">${fa(off)}٪ تخفیف</span>
        <div class="combo__body">
          <h3>${c.name}</h3>
          <p>${c.desc}</p>
          <div class="combo__row">
            <span class="combo__price"><strong>${money(c.price)}</strong><del>${fa(c.oldPrice)}</del></span>
            <button class="btn btn--primary" type="button" data-add="${c.id}">افزودن</button>
          </div>
        </div>
      </article>`;
    }).join("");
  }

  function initMenu() {
    renderTabs();
    renderMenu();
    renderCombos();

    $("#tabs").addEventListener("click", (e) => {
      const tab = e.target.closest(".tab");
      if (!tab) return;
      state.category = tab.dataset.cat;
      renderTabs();
      renderMenu();
    });
    let t;
    $("#search").addEventListener("input", (e) => {
      clearTimeout(t);
      t = setTimeout(() => { state.search = e.target.value; renderMenu(); }, 150);
    });

    document.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      if (add) {
        const id = isNaN(add.dataset.add) ? add.dataset.add : Number(add.dataset.add);
        addToCart(id);
      }
      const fav = e.target.closest("[data-fav]");
      if (fav) {
        const id = Number(fav.dataset.fav);
        state.favs.has(id) ? state.favs.delete(id) : state.favs.add(id);
        persist();
        fav.innerHTML = ICON.heart(state.favs.has(id));
        fav.setAttribute("aria-pressed", String(state.favs.has(id)));
      }
    });
  }

  // ---------- Cart ----------
  function addToCart(id) {
    const line = state.cart.find((l) => l.id === id);
    line ? line.qty++ : state.cart.push({ id, qty: 1 });
    persist();
    renderCart();
    const btn = $("#cartOpen");
    btn.classList.remove("bump");
    void btn.offsetWidth;
    btn.classList.add("bump");
    toast(`«${findItem(id).name}» به سبد اضافه شد`);
  }

  function changeQty(id, delta) {
    const line = state.cart.find((l) => String(l.id) === String(id));
    if (!line) return;
    line.qty += delta;
    if (line.qty <= 0) state.cart = state.cart.filter((l) => l !== line);
    persist();
    renderCart();
  }

  function totals() {
    const subtotal = state.cart.reduce((s, l) => s + findItem(l.id).price * l.qty, 0);
    const delivery = subtotal === 0 || subtotal >= SETTINGS.freeDeliveryFrom ? 0 : SETTINGS.deliveryFee;
    return { subtotal, delivery, total: subtotal + delivery };
  }

  function renderCart() {
    state.cart = state.cart.filter((l) => findItem(l.id));
    const count = state.cart.reduce((s, l) => s + l.qty, 0);
    $("#cartCount").textContent = fa(count);
    const empty = state.cart.length === 0;
    $("#cartEmpty").hidden = !empty;
    $("#cartFoot").hidden = empty;
    $("#cartList").hidden = empty;

    $("#cartList").innerHTML = state.cart.map((l) => {
      const item = findItem(l.id);
      return `
        <li class="cart-item">
          ${imgTag(item)}
          <div><h3>${item.name}</h3><small>${money(item.price * l.qty)}</small></div>
          <div class="qty">
            <button type="button" data-qty="${l.id}" data-delta="1" aria-label="افزایش">+</button>
            <span>${fa(l.qty)}</span>
            <button type="button" data-qty="${l.id}" data-delta="-1" aria-label="کاهش">−</button>
          </div>
        </li>`;
    }).join("");

    const { subtotal, delivery, total } = totals();
    $("#cartSubtotal").textContent = money(subtotal);
    $("#cartDelivery").textContent = delivery ? money(delivery) : "رایگان";
    $("#cartTotal").textContent = money(total);
    const remain = SETTINGS.freeDeliveryFrom - subtotal;
    $("#freeHint").textContent = remain > 0 ? `${money(remain)} دیگر تا ارسال رایگان` : "";
  }

  function initCart() {
    const drawer = $("#cartDrawer");
    const overlay = $("#overlay");
    const open = () => { drawer.classList.add("is-open"); drawer.setAttribute("aria-hidden", "false"); overlay.hidden = false; $("#cartClose").focus(); };
    const close = () => { drawer.classList.remove("is-open"); drawer.setAttribute("aria-hidden", "true"); overlay.hidden = true; };

    $("#cartOpen").addEventListener("click", open);
    $("#cartClose").addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
    $("#cartList").addEventListener("click", (e) => {
      const b = e.target.closest("[data-qty]");
      if (b) changeQty(b.dataset.qty, Number(b.dataset.delta));
    });
    $("#checkoutBtn").addEventListener("click", () => { close(); openCheckout(); });
    renderCart();
  }

  // ---------- Checkout ----------
  const modal = $("#checkoutModal");
  function openCheckout() {
    $("#checkoutForm").hidden = false;
    $("#successView").hidden = true;
    $("#checkoutError").textContent = "";
    $("#modalTotal").textContent = money(totals().total);
    modal.showModal();
  }

  function initCheckout() {
    $("#modalClose").addEventListener("click", () => modal.close());
    $("#successClose").addEventListener("click", () => modal.close());
    modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });

    $("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const form = e.target;
      const data = Object.fromEntries(new FormData(form));
      const errors = [];
      $$(".is-invalid", form).forEach((el) => el.classList.remove("is-invalid"));

      if ((data.name || "").trim().length < 3) errors.push(["name", "نام را کامل وارد کنید."]);
      if (!/^09\d{9}$/.test((data.phone || "").trim())) errors.push(["phone", "شماره موبایل معتبر نیست."]);
      if ((data.address || "").trim().length < 10) errors.push(["address", "آدرس را دقیقتر بنویسید."]);

      if (errors.length) {
        errors.forEach(([n]) => form.elements[n].classList.add("is-invalid"));
        form.elements[errors[0][0]].focus();
        $("#checkoutError").textContent = errors[0][1];
        return;
      }

      const eta = new Date(Date.now() + 30 * 60000);
      $("#trackingCode").textContent = `SH-${fa(Math.floor(100000 + Math.random() * 900000)).replace(/٬/g, "")}`;
      $("#etaText").textContent = eta.toLocaleTimeString("fa-IR", { hour: "2-digit", minute: "2-digit" });
      form.hidden = true;
      $("#successView").hidden = false;
      form.reset();
      state.cart = [];
      persist();
      renderCart();
    });
  }

  // ---------- Reviews slider ----------
  function initSlider() {
    const track = $("#sliderTrack");
    const dots = $("#sliderDots");
    track.innerHTML = REVIEWS.map((r) => `
      <div class="review"><div class="review__card">
        <div class="review__stars" aria-label="۵ ستاره">★★★★★</div>
        <p class="review__text">«${r.text}»</p>
        <div class="review__user">
          <span class="avatar" style="background:${r.color}">${r.name[0]}</span>
          <div><strong>${r.name}</strong><small>${r.city}</small></div>
        </div>
      </div></div>`).join("");
    dots.innerHTML = REVIEWS.map((_, i) => `<button type="button" role="tab" aria-label="نظر ${fa(i + 1)}" data-i="${i}"></button>`).join("");

    let index = 0, timer;
    const go = (i) => {
      index = (i + REVIEWS.length) % REVIEWS.length;
      track.style.transform = `translateX(${index * 100}%)`;
      $$("button", dots).forEach((d, j) => d.setAttribute("aria-selected", String(j === index)));
    };
    const auto = () => { clearInterval(timer); timer = setInterval(() => go(index + 1), 5000); };
    dots.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) { go(Number(b.dataset.i)); auto(); } });
    track.parentElement.addEventListener("mouseenter", () => clearInterval(timer));
    track.parentElement.addEventListener("mouseleave", auto);
    go(0);
    auto();
  }

  // ---------- Misc ----------
  function initReveal() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    $$(".reveal").forEach((el) => io.observe(el));
  }

  function initCounters() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = Number(el.dataset.count);
        const dec = Number(el.dataset.decimal || 0);
        const start = performance.now();
        const step = (now) => {
          const p = Math.min((now - start) / 1400, 1);
          const val = target * (1 - Math.pow(1 - p, 3));
          el.textContent = val.toLocaleString("fa-IR", { minimumFractionDigits: dec, maximumFractionDigits: dec }) + (target >= 1000 && p === 1 ? "+" : "");
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
        io.unobserve(el);
      });
    });
    $$("[data-count]").forEach((el) => io.observe(el));
  }

  function initOpenStatus() {
    const h = new Date().getHours();
    const { openHour, closeHour } = SETTINGS;
    const open = closeHour < openHour ? (h >= openHour || h < closeHour) : (h >= openHour && h < closeHour);
    const el = $("#openStatus");
    el.textContent = open ? "الان باز هستیم و سفارش میگیریم" : "الان بستهایم — از ساعت ۱۱ صبح در خدمتیم";
    el.classList.add(open ? "is-open" : "is-closed");
  }

  function initNewsletter() {
    $("#newsletter").addEventListener("submit", (e) => {
      e.preventDefault();
      const email = $("#newsletterEmail");
      const msg = $("#newsletterMsg");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
        msg.textContent = "لطفاً یک ایمیل معتبر وارد کنید.";
        email.focus();
        return;
      }
      msg.textContent = "کد تخفیف SHOALEH20 برای شما ارسال شد!";
      e.target.reset();
    });
  }

  initHeader();
  initMenu();
  initCart();
  initCheckout();
  initSlider();
  initReveal();
  initCounters();
  initOpenStatus();
  initNewsletter();
})();
