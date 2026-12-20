/*
 * CẤU HÌNH FORM LIÊN HỆ
 * ---------------------
 * endpoint: URL Web app của Apps Script (dạng https://script.google.com/macros/s/.../exec).
 *   Xem tools/apps-script/HUONG-DAN-APPS-SCRIPT.md, bước "Triển khai Web app".
 * Khi để trống, nút Gửi mở ứng dụng email với nội dung soạn sẵn gửi tới fallbackEmail.
 */
const FORM_CONFIG = {
  endpoint: "",
  fallbackEmail: "admin@lysovandu.com",
  hotline: "0795 139 339",
  // Giờ mong muốn trên form: từ 10:00, bước 30 phút, giờ bắt đầu muộn nhất 21:00
  timeFrom: 10 * 60,
  timeTo: 21 * 60,
  timeStep: 30
};

/*
 * GOOGLE ANALYTICS 4 (không bắt buộc)
 * Điền Measurement ID dạng "G-XXXXXXXXXX" để đếm lượt xem và lượt bấm Gọi / Zalo / Gửi form.
 * Để trống = không tải Google Analytics.
 */
const ANALYTICS = { ga4Id: "" };

(function () {
  "use strict";

  const DATA = window.VDC_DATA;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);

  // Trang không công khai giá: mọi vị trí giá đều hiện nhãn này
  const PRICE = esc(DATA.PRICE_LABEL || "Liên hệ");

  // Ưu đãi nổi bật (khai báo trong prices.js, mục promo)
  const PROMO = DATA.promo && DATA.promo.enabled ? DATA.promo : null;
  const promoGroup = (id) => !!PROMO && id === PROMO.group;
  const promoPkg = (g, p) => promoGroup(g.id) && (PROMO.labels || []).indexOf(p.label) >= 0;

  /* ---------- Render: thẻ dịch vụ ---------- */
  function renderServices() {
    $("#service-grid").innerHTML = DATA.services.map((s) => `
      <article class="service-card">
        <div class="sc-head">
          <h3>${esc(s.title)}</h3>
          ${promoGroup(s.target) ? `<span class="promo-tag">${esc(PROMO.badge)}</span>` : ""}
        </div>
        <p>${esc(s.desc)}</p>
        <div class="sc-foot">
          <a class="sc-price" href="#lien-he">${PRICE}</a>
          <button type="button" class="sc-link" data-tab="${esc(s.tab)}" data-target="${esc(s.target)}">Chi tiết →</button>
        </div>
      </article>`).join("");
  }

  /* ---------- Render: chi tiết dịch vụ ---------- */
  function renderBlock(b) {
    const head = `
      <div class="block-head">
        <h4>${esc(b.name)}</h4>
        <a class="price" href="#lien-he">${PRICE}</a>
      </div>`;
    const desc = b.desc ? `<p class="block-desc">${esc(b.desc)}</p>` : "";
    const details = b.details ? `<ul>${b.details.map((d) => `<li>${esc(d)}</li>`).join("")}</ul>` : "";
    return `<div class="block">${head}${desc}${details}</div>`;
  }

  function renderGroup(g) {
    if (g.heading) return `<h3 class="group-heading">${esc(g.heading)}</h3>`;

    if (g.type === "packages") {
      const cards = g.packages.map((p) => `
        <div class="pkg${promoPkg(g, p) ? " pkg-promo" : ""}">
          ${promoPkg(g, p) ? `<span class="pkg-badge">${esc(PROMO.badge)}</span>` : ""}
          <span class="pkg-label">${esc(p.label)}</span>
          <h4>${esc(p.name)}${p.sub ? `<span class="pkg-sub">${esc(p.sub)}</span>` : ""}</h4>
          <div class="pkg-price">${PRICE}</div>
          ${promoPkg(g, p) ? `<div class="pkg-offer">${esc(PROMO.title)}</div>` : ""}
          <ul>${p.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
          <button type="button" class="btn btn-outline js-book" data-service="${esc(pkgOption(g, p))}">Nhận báo giá</button>
        </div>`).join("");
      // notes là nội dung do chủ trang soạn trong prices.js (cho phép thẻ <strong>)
      const noteList = (promoGroup(g.id) && PROMO.note ? [PROMO.note] : []).concat(g.notes || []);
      const notes = noteList.length ? `<div class="note">${noteList.map((n) => `<p>${n}</p>`).join("")}</div>` : "";
      // Cùng kiểu mở/đóng với các mục khác
      return `
      <details class="acc" id="${esc(g.id)}">
        <summary>
          <span class="acc-title">${esc(g.title)}</span>
          ${promoGroup(g.id) ? `<span class="promo-tag">${esc(PROMO.badge)} ${esc(PROMO.title)}</span>` : ""}
          ${g.summary ? `<span class="acc-sum">${esc(g.summary)}</span>` : ""}
        </summary>
        <div class="acc-body"><div class="pkg-grid">${cards}</div>${notes}</div>
      </details>`;
    }

    return `
      <details class="acc" id="${esc(g.id)}">
        <summary>
          <span class="acc-title">${esc(g.title)}</span>
          ${g.summary ? `<span class="acc-sum">${esc(g.summary)}</span>` : ""}
        </summary>
        <div class="acc-body">${g.blocks.map(renderBlock).join("")}</div>
      </details>`;
  }

  // Giữ nguyên "Gia đình (tối đa 4 người)" ở tên gửi về Sheet để khớp WEB_DICHVU trong Config.gs
  const pkgOption = (g, p) => `${g.formName} – ${p.label}: ${p.name}${p.sub ? " " + p.sub : ""}`;

  function renderPrices() {
    $("#panel-menh-ly").innerHTML = DATA.menhLy.map(renderGroup).join("");
    $("#panel-phong-thuy").innerHTML = DATA.phongThuy.map(renderGroup).join("") +
      `<div class="note">${DATA.phongThuyNotes.map((n) => `<p>${esc(n)}</p>`).join("")}</div>`;
    $("#pt-notes").innerHTML = DATA.phongThuyNotes.map((n) => `<li>${esc(n)}</li>`).join("") +
      "<li>Phí công trình tính theo diện tích đất, vui lòng liên hệ để được báo giá.</li>";
  }

  function renderFormOptions() {
    const opts = ["-- Chọn dịch vụ --"];
    [...DATA.menhLy, ...DATA.phongThuy].forEach((g) => {
      if (g.heading) return;
      if (g.type === "packages") g.packages.forEach((p) => opts.push(pkgOption(g, p)));
      else opts.push(g.formName);
    });
    opts.push("Khác / Cần tư vấn thêm");
    $("#f-service").innerHTML = opts.map((o, i) =>
      `<option value="${i === 0 ? "" : esc(o)}">${esc(o)}</option>`).join("");
  }

  /* ---------- Tabs ---------- */
  function activateTab(name) {
    $$(".tab").forEach((t) => {
      const on = t.dataset.tab === name;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", on);
      t.tabIndex = on ? 0 : -1;
    });
    $$(".tab-panel").forEach((p) => { p.hidden = p.id !== "panel-" + name; });
  }

  function initTabs() {
    const tabs = $$(".tab");
    tabs.forEach((t, i) => {
      t.addEventListener("click", () => activateTab(t.dataset.tab));
      t.addEventListener("keydown", (e) => {
        if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
        const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        activateTab(next.dataset.tab);
      });
    });
  }

  /* ---------- Điều hướng tới chi tiết / đặt gói ---------- */
  function initLinks() {
    document.addEventListener("click", (e) => {
      const detail = e.target.closest(".sc-link");
      if (detail) {
        if (detail.tagName === "A") e.preventDefault();
        activateTab(detail.dataset.tab);
        const el = document.getElementById(detail.dataset.target);
        if (el) {
          if (el.tagName === "DETAILS") el.open = true;
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
        return;
      }
      const book = e.target.closest(".js-book");
      if (book) {
        $("#f-service").value = book.dataset.service;
        $("#lien-he").scrollIntoView({ behavior: "smooth" });
        setTimeout(() => $("#f-name").focus({ preventScroll: true }), 600);
      }
    });
  }

  /* ---------- Header / menu mobile ---------- */
  function initHeader() {
    const header = $("#site-header");
    const toggle = $("#nav-toggle");
    const menu = $("#menu");
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open);
      toggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    };
    toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
  }

  function initPromoBanner() {
    const banner = $("#promo-banner");
    if (!PROMO) {
      banner.hidden = true;
      document.documentElement.style.setProperty("--promo-banner-height", "0px");
      return;
    }

    $("#promo-banner-badge").textContent = PROMO.badge;
    $("#promo-banner-title").textContent = PROMO.title;
    $("#promo-banner-detail").textContent = PROMO.banner;
    banner.hidden = false;

    const updateHeight = () => {
      document.documentElement.style.setProperty("--promo-banner-height", `${banner.getBoundingClientRect().height}px`);
    };
    updateHeight();
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateHeight).observe(banner);
    } else {
      window.addEventListener("resize", updateHeight, { passive: true });
    }
  }

  /* ---------- Đánh giá khách hàng (chỉ hiện khi có dữ liệu) ---------- */
  function renderReviews() {
    const list = (DATA.reviews || []).filter((r) => r && r.text);
    if (!list.length) return;
    $("#review-grid").innerHTML = list.map((r) => `
      <figure class="review">
        <blockquote>${esc(r.text)}</blockquote>
        <figcaption><b>${esc(r.name || "Khách hàng")}</b>${r.service ? ` · ${esc(r.service)}` : ""}</figcaption>
      </figure>`).join("");
    $("#danh-gia").hidden = false;
  }

  /* ---------- Google Analytics 4 (tùy chọn) ---------- */
  function track(event, params) {
    if (typeof window.gtag === "function") window.gtag("event", event, params || {});
  }

  function initAnalytics() {
    const id = ANALYTICS.ga4Id;
    if (!/^G-[A-Z0-9]+$/.test(id)) return;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(id);
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", id);
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (href.startsWith("tel:")) track("click_call", { link_url: href });
      else if (href.includes("zalo.me")) track("click_zalo", { link_url: href });
    });
  }

  /* ---------- Form ---------- */
  const hhmm = (m) => String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
  const localDateKey = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");

  function initFormFields() {
    const opts = [`<option value="">Linh hoạt / chưa chọn</option>`];
    for (let m = FORM_CONFIG.timeFrom; m <= FORM_CONFIG.timeTo; m += FORM_CONFIG.timeStep) {
      opts.push(`<option value="${hhmm(m)}">${hhmm(m)}</option>`);
    }
    $("#f-time").innerHTML = opts.join("");
    const today = new Date();
    const max = new Date(today.getFullYear() + 1, today.getMonth(), today.getDate());
    $("#f-date").min = localDateKey(today);
    $("#f-date").max = localDateKey(max);
  }

  function initForm() {
    const form = $("#contact-form");
    const status = $("#form-status");
    const btn = $("button[type=submit]", form);
    const callMsg = "Vui lòng gọi hoặc nhắn Zalo " + FORM_CONFIG.hotline + ".";

    const setStatus = (msg, type) => {
      status.textContent = msg;
      status.className = "form-status " + (type || "");
    };
    const markError = (name) => f(name).closest(".field").classList.add("has-error");
    // form.elements[...] thay vì form.name (form.name là thuộc tính có sẵn của <form>)
    const f = (name) => form.elements[name];

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const v = {
        name: f("name").value.trim(),
        phone: f("phone").value.trim(),
        email: f("email").value.trim(),
        hinhThuc: f("hinhThuc").value,
        service: f("service").value,
        date: f("date").value,
        time: f("time").value,
        birth: f("birth").value.trim(),
        calendar: f("calendar").value,
        message: f("message").value.trim(),
        consent: f("consent").checked,
        website: f("website").value
      };
      $$(".field", form).forEach((el) => el.classList.remove("has-error"));

      if (v.website) return; // bot điền trường ẩn

      const phoneOk = /^\+?\d{9,15}$/.test(v.phone.replace(/[\s.\-()]/g, ""));
      const emailOk = !v.email || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email);
      const dateOk = !v.date || (v.date >= f("date").min && v.date <= f("date").max);
      if (!v.name) markError("name");
      if (!phoneOk) markError("phone");
      if (!emailOk) markError("email");
      if (!dateOk) markError("date");
      if (!v.name || !phoneOk || !emailOk || !dateOk) {
        setStatus("Vui lòng kiểm tra lại các ô được đánh dấu.", "err");
        return;
      }
      if (!v.consent) {
        markError("consent");
        setStatus("Vui lòng tick đồng ý Chính sách bảo mật để gửi yêu cầu.", "err");
        return;
      }

      if (!FORM_CONFIG.endpoint) {
        const body = [
          "Họ và tên: " + v.name,
          "Số điện thoại / Zalo: " + v.phone,
          "Email: " + (v.email || "-"),
          "Hình thức: " + (v.hinhThuc || "-"),
          "Dịch vụ quan tâm: " + (v.service || "-"),
          "Ngày giờ mong muốn: " + (v.date || "-") + " " + (v.time || ""),
          "Ngày giờ sinh: " + (v.birth || "-") + " (" + v.calendar + ")",
          "Lời nhắn: " + (v.message || "-")
        ].join("\n");
        window.location.href = "mailto:" + FORM_CONFIG.fallbackEmail +
          "?subject=" + encodeURIComponent("Yêu cầu tư vấn – " + v.name) +
          "&body=" + encodeURIComponent(body);
        setStatus("Đang mở ứng dụng email. Nếu không mở được, " + callMsg.toLowerCase(), "ok");
        return;
      }

      btn.disabled = true;
      setStatus("Đang gửi…");
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        // Gửi dạng text/plain để trình duyệt không cần hỏi trước (CORS preflight);
        // Apps Script đọc JSON từ e.postData.contents.
        const res = await fetch(FORM_CONFIG.endpoint, {
          method: "POST",
          body: JSON.stringify(Object.assign({}, v, { page: location.href })),
          signal: ctrl.signal
        });
        const out = await res.json();
        if (!out.ok) throw Object.assign(new Error(out.error || "Gửi chưa thành công."), { fromServer: true });
        form.reset();
        initFormFields();
        setStatus("Cảm ơn quý khách! Lý Số Vân Du đã nhận yêu cầu và sẽ liên hệ lại để xác nhận lịch.", "ok");
        track("generate_lead", { service: v.service || "khac", method: v.hinhThuc || "chua_chon" });
      } catch (err) {
        // Chỉ hiện thông báo do Apps Script trả về; lỗi mạng / hết giờ dùng câu chung
        const msg = err && err.fromServer ? err.message : "Gửi chưa thành công.";
        setStatus(msg + " " + callMsg, "err");
      } finally {
        clearTimeout(timer);
        btn.disabled = false;
      }
    });
  }

  renderServices();
  renderPrices();
  renderFormOptions();
  renderReviews();
  initPromoBanner();
  initTabs();
  initLinks();
  initHeader();
  initFormFields();
  initForm();
  initAnalytics();
  $("#year").textContent = new Date().getFullYear();
})();
