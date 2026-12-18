/* ZA Gadget House — website interactions */
(function () {
  "use strict";

  const EMAIL = "ai@zagadgethouse.com";

  const zh = {
    "nav.products": "产品",
    "nav.why": "为什么选 ZA",
    "nav.business": "企业采购",
    "nav.visit": "门店位置",
    "nav.contact": "联系我们",
    "nav.cta": "到店选购",
    "hero.tag": "数码产品 · 马六甲 Melaka Mall",
    "hero.title": "您的下一件数码好物，<span class=\"grad\">就在 ZA。</span>",
    "hero.sub": "手机、笔记本电脑、音频、穿戴设备、游戏与配件——精心挑选、价格公道，在 Melaka Mall 门店即可带走。",
    "hero.cta1": "浏览产品类别",
    "hero.cta2": "导航到门店 ↗",
    "cat.phones": "智能手机",
    "cat.laptops": "笔记本与平板",
    "cat.audio": "音频设备",
    "cat.wear": "穿戴设备",
    "cat.gaming": "游戏设备",
    "cat.acc": "配件",
    "cat.phones.d": "最新旗舰与中端机型，并有配套的手机壳与屏幕保护。",
    "cat.laptops.d": "适合工作、学习与创作。",
    "cat.audio.d": "耳机、无线耳塞与音箱。",
    "cat.wear.d": "智能手表与运动手环。",
    "cat.gaming.d": "游戏主机、手柄与电竞装备。",
    "cat.acc.d": "充电器、数据线、充电宝、键盘、鼠标、存储设备等。",
    "pr.eyebrow": "按类别选购",
    "pr.title": "所有数码产品，一站购齐",
    "pr.lead": "库存变化很快。想要特定型号、颜色或容量，告诉我们，我们帮您查库存。",
    "why.eyebrow": "为什么选择 ZA Gadget House",
    "why.title": "买数码产品，应该很轻松",
    "why.1t": "最新机型",
    "why.1d": "新品与热门设备，现货陈列，随时可看。",
    "why.2t": "诚实建议",
    "why.2d": "按您的需求和预算推荐，而不是只推最贵的。",
    "why.3t": "价格公道",
    "why.3d": "每件商品明码标价，结账时没有意外。",
    "why.4t": "设置协助",
    "why.4d": "离店前，可请我们协助您开始使用新设备。",
    "biz.eyebrow": "企业与批量采购",
    "biz.title": "为团队、办公室或课室添置设备",
    "biz.lead": "公司、学校与机构可以索取多台设备与配件的报价。告诉我们您需要什么、数量多少、什么时候要。",
    "biz.1": "笔记本、手机、平板批量报价",
    "biz.2": "整个团队所需的配件与周边",
    "biz.3": "可开具公司抬头的发票",
    "biz.cta": "索取报价",
    "vi.eyebrow": "门店位置",
    "vi.title": "欢迎到 Melaka Mall 找我们",
    "vi.lead": "欢迎亲自到店，看看、试试各种设备。",
    "vi.address": "地址",
    "vi.email": "邮箱",
    "vi.web": "网站",
    "ct.eyebrow": "联系我们",
    "ct.title": "在找特定型号吗？",
    "ct.lead": "告诉我们您想要的设备、颜色和容量，我们查好库存后回复您。",
    "form.name": "姓名",
    "form.phone": "电话",
    "form.type": "咨询类型",
    "form.t1": "查询现货",
    "form.t2": "企业 / 批量报价",
    "form.t3": "其他",
    "form.cat": "类别",
    "form.msg": "型号、颜色、容量或数量",
    "form.submit": "发送咨询",
    "form.note": "点击后将打开您的邮件程序，并自动填好内容。",
    "form.err": "请填写姓名和电话。",
    "form.ok": "已打开您的邮件程序，发送邮件即可完成咨询。",
    "ft.tag": "马六甲 Melaka Mall 的手机、电脑与数码产品专门店。",
    "ft.shop": "选购",
    "ft.contact": "联系",
    "ft.rights": "版权所有。",
    "ft.system": "门店系统"
  };
  const enExtra = {
    "form.err": "Please fill in your name and phone number.",
    "form.ok": "Your email app should now be open — just press send."
  };

  /* ---------- Language ---------- */
  const els = document.querySelectorAll("[data-i18n]");
  const en = { ...enExtra };
  els.forEach((el) => { if (!(el.dataset.i18n in en)) en[el.dataset.i18n] = el.innerHTML; });
  let lang = "en";
  try {
    const saved = localStorage.getItem("za-lang");
    if (saved === "en" || saved === "zh") lang = saved;
    else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";
  } catch (e) { /* storage blocked */ }
  const t = (k) => (lang === "zh" && zh[k]) || en[k] || k;
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    els.forEach((el) => { const v = lang === "zh" ? zh[el.dataset.i18n] : en[el.dataset.i18n]; if (v !== undefined) el.innerHTML = v; });
    try { localStorage.setItem("za-lang", lang); } catch (e) { /* ignore */ }
  }
  document.getElementById("langToggle").addEventListener("click", () => applyLang(lang === "zh" ? "en" : "zh"));
  if (lang === "zh") applyLang("zh");

  /* ---------- Header & menu ---------- */
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 20);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  const menuBtn = document.getElementById("menuToggle");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  const navLinks = [...document.querySelectorAll(".nav a")];
  if ("IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en2) => { if (en2.isIntersecting) navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + en2.target.id)); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    navLinks.forEach((a) => { const s = document.querySelector(a.getAttribute("href")); if (s) obs.observe(s); });

    const rev = new IntersectionObserver((entries, o) => {
      entries.forEach((en2) => { if (en2.isIntersecting) { en2.target.classList.add("in"); o.unobserve(en2.target); } });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".reveal").forEach((el) => rev.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in"));
  }

  /* ---------- Enquiry form → email ---------- */
  const form = document.getElementById("contactForm");
  const note = document.getElementById("formNote");
  document.querySelectorAll("[data-biz]").forEach((b) => b.addEventListener("click", () => { form.elements.type.value = "Business / bulk quotation"; }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const name = (d.get("name") || "").trim();
    const phone = (d.get("phone") || "").trim();
    form.querySelectorAll(".field").forEach((f) => f.classList.remove("invalid"));
    if (!name || !phone) {
      if (!name) form.elements.name.closest(".field").classList.add("invalid");
      if (!phone) form.elements.phone.closest(".field").classList.add("invalid");
      note.textContent = t("form.err"); note.className = "form-note err";
      return;
    }
    const subject = `${d.get("type")}: ${d.get("category")} — ${name}`;
    const body = [`Name: ${name}`, `Phone: ${phone}`, `Enquiry: ${d.get("type")}`, `Category: ${d.get("category")}`, "", "Details:", d.get("message") || "-"].join("\n");
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    note.textContent = t("form.ok"); note.className = "form-note ok";
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
