/* ==========================================================
   ZA Gadget House — Inventory & Sales System (进销存)
   All data is stored in this browser (localStorage).
   Use Settings → Export backup to keep a copy.
   ========================================================== */
(function () {
  "use strict";

  const KEY = "za-ims-v1";
  const CATS = ["phones", "laptops", "tablets", "audio", "wear", "gaming", "acc"];
  const PAYS = ["cash", "card", "ewallet", "transfer"];
  const REASONS = ["count", "damaged", "lost", "return", "other"];

  /* ======================================================
     Translations
     ====================================================== */
  const T = {
    en: {
      "app.sub": "Inventory & Sales", "grp.ops": "Operations", "grp.data": "Records", "grp.insight": "Insight",
      "nav.dashboard": "Dashboard", "nav.sales": "Sales", "nav.purchases": "Purchases", "nav.inventory": "Inventory",
      "nav.products": "Products", "nav.suppliers": "Suppliers", "nav.customers": "Customers", "nav.reports": "Reports", "nav.settings": "Settings & Backup",
      "foot.local": "Data is saved in this browser.", "foot.backup": "Back up regularly", "top.site": "← Website", "search": "Search…",
      "welcome.title": "Welcome to your store system",
      "welcome.text": "This system records purchases (stock in), sales (stock out) and inventory for ZA Gadget House. Data is stored in this browser on this device.",
      "welcome.sample": "Start with sample data", "welcome.sampleD": "Explore with example products, purchases and sales. You can clear it later.",
      "welcome.empty": "Start empty", "welcome.emptyD": "Begin with no data and add your own products and suppliers.",
      "d.todaySales": "Today's sales", "d.monthSales": "Sales this month", "d.monthProfit": "Gross profit (month)", "d.stockValue": "Stock value (cost)", "d.low": "Low / out of stock",
      "d.sales": "sales", "d.margin": "margin", "d.units": "units", "d.items": "products need restocking", "d.allOk": "all stocked",
      "d.chart": "Sales — last 14 days", "d.top": "Top products this month", "d.recent": "Recent sales", "d.lowList": "Restock needed",
      "d.noneLow": "Everything is above its reorder level.", "d.noSales": "No sales yet.",
      "btn.newSale": "+ New sale", "btn.newPurchase": "+ Stock in", "btn.addProduct": "+ Add product", "btn.addSupplier": "+ Add supplier", "btn.addCustomer": "+ Add customer",
      "btn.receipt": "Receipt", "btn.void": "Void", "btn.view": "View", "btn.edit": "Edit", "btn.delete": "Delete", "btn.adjust": "Adjust", "btn.history": "History",
      "btn.save": "Save", "btn.cancel": "Cancel", "btn.close": "Close", "btn.print": "Print", "btn.complete": "Complete sale", "btn.receive": "Receive stock",
      "btn.addLine": "+ Add item", "btn.stockIn": "Stock in", "btn.export": "Export CSV", "btn.exportStock": "Export stock CSV", "btn.clearFilter": "Show all",
      "r.today": "Today", "r.7d": "Last 7 days", "r.month": "This month", "r.lastmonth": "Last month", "r.year": "This year", "r.all": "All time", "r.custom": "Custom", "r.from": "From", "r.to": "To",
      "c.invoice": "Invoice", "c.date": "Date", "c.customer": "Customer", "c.items": "Items", "c.payment": "Payment", "c.total": "Total", "c.profit": "Profit", "c.status": "Status",
      "c.po": "PO", "c.supplier": "Supplier", "c.sku": "SKU", "c.name": "Name", "c.brand": "Brand", "c.category": "Category", "c.cost": "Cost", "c.avgCost": "Avg cost", "c.price": "Price",
      "c.margin": "Margin", "c.stock": "Stock", "c.reorder": "Reorder at", "c.value": "Stock value", "c.type": "Type", "c.qty": "Qty", "c.ref": "Reference", "c.note": "Note",
      "c.contact": "Contact person", "c.phone": "Phone", "c.email": "Email", "c.count": "Count", "c.revenue": "Revenue", "c.spent": "Total spent", "c.purchased": "Total purchased", "c.last": "Last purchase",
      "st.ok": "OK", "st.low": "Low", "st.out": "Out", "st.void": "Voided", "st.done": "Completed", "st.received": "Received",
      "mv.in": "Stock in", "mv.sale": "Sale", "mv.adj": "Adjustment", "mv.void": "Void",
      "cat.phones": "Smartphones", "cat.laptops": "Laptops", "cat.tablets": "Tablets", "cat.audio": "Audio", "cat.wear": "Wearables", "cat.gaming": "Gaming", "cat.acc": "Accessories", "cat.all": "All",
      "pay.cash": "Cash", "pay.card": "Card", "pay.ewallet": "E-wallet", "pay.transfer": "Bank transfer",
      "rs.count": "Stock count correction", "rs.damaged": "Damaged", "rs.lost": "Lost / missing", "rs.return": "Customer return", "rs.other": "Other",
      "walkin": "Walk-in customer", "opening": "Opening stock",
      "inv.title": "Stock on hand", "inv.moves": "Stock movements", "inv.allProducts": "All products", "inv.showing": "Showing latest {n} movements",
      "m.sale": "New sale", "m.purchase": "Stock in (purchase)", "m.product": "Product", "m.newProduct": "Add product", "m.supplier": "Supplier", "m.customer": "Customer",
      "m.adjust": "Adjust stock", "m.receipt": "Receipt", "m.poView": "Purchase order",
      "f.customer": "Customer", "f.product": "Product", "f.qty": "Qty", "f.unitPrice": "Unit price", "f.unitCost": "Unit cost", "f.lineTotal": "Total",
      "f.discount": "Discount (RM)", "f.payment": "Payment method", "f.note": "Note", "f.supplier": "Supplier", "f.ref": "Supplier invoice no.",
      "f.sku": "SKU", "f.name": "Product name", "f.brand": "Brand", "f.category": "Category", "f.cost": "Cost price (RM)", "f.price": "Selling price (RM)", "f.reorder": "Reorder level",
      "f.opening": "Opening stock", "f.openingHint": "Only used when the product is first created. Later changes go through Stock in or Adjust.",
      "f.change": "Change (+ add / − remove)", "f.reason": "Reason", "f.contact": "Contact person", "f.phone": "Phone", "f.email": "Email",
      "f.inStock": "in stock", "f.after": "Stock after: {n}", "f.subtotal": "Subtotal", "f.total": "Total",
      "s.store": "Store details", "s.storeHint": "Printed on receipts.", "s.name": "Store name", "s.reg": "Registration no.", "s.address": "Address", "s.phone": "Phone", "s.email": "Email", "s.footer": "Receipt footer",
      "s.data": "Data & backup", "s.dataNote": "All records are stored in this browser on this device. Clearing browser data will delete them. Export a backup regularly and keep it somewhere safe.",
      "s.counts": "{p} products · {s} sales · {pu} purchases", "s.exportBk": "Export backup (.json)", "s.importBk": "Import backup…", "s.sample": "Load sample data", "s.clear": "Clear all data",
      "s.lang": "Language",
      "msg.saved": "Saved.", "msg.saleDone": "Sale {id} completed.", "msg.poDone": "Stock received ({id}).", "msg.voided": "{id} voided and stock reversed.",
      "msg.adjusted": "Stock adjusted.", "msg.deleted": "Deleted.", "msg.required": "Please fill in the required fields.", "msg.noLines": "Add at least one item.",
      "msg.badQty": "Quantities must be whole numbers of 1 or more.", "msg.badPrice": "Prices must be 0 or more.", "msg.noStock": "Not enough stock for {name} (available: {n}).",
      "msg.skuExists": "This SKU is already used by another product.", "msg.inUse": "This record is used in past transactions and cannot be deleted.",
      "msg.hasStock": "Only products with no stock and no history can be deleted.", "msg.negStock": "Stock cannot go below zero.", "msg.zero": "Enter a change other than 0.",
      "msg.noProducts": "Add a product first.", "msg.noSuppliers": "Add a supplier first.", "msg.importOk": "Backup imported.", "msg.importBad": "This file is not a valid backup.",
      "msg.sampleOk": "Sample data loaded.", "msg.cleared": "All data cleared.", "msg.storage": "Could not save — browser storage is full or blocked.",
      "msg.voidPoStock": "Cannot void: {name} only has {n} in stock.", "msg.exported": "File downloaded.",
      "cf.void": "Void {id}? Stock will be reversed. This cannot be undone.", "cf.delete": "Delete this record?",
      "cf.sample": "Replace ALL current data with sample data?", "cf.clear": "Delete ALL data in this system? Export a backup first if you need it.", "cf.import": "Replace ALL current data with this backup?",
      "rp.revenue": "Revenue", "rp.cogs": "Cost of goods", "rp.profit": "Gross profit", "rp.margin": "Gross margin", "rp.count": "Sales", "rp.avg": "Average sale", "rp.discount": "discounts given",
      "rp.chart": "Sales over time", "rp.byCat": "By category", "rp.top": "Top products", "rp.byPay": "By payment method",
      "rc.invoice": "INVOICE", "rc.date": "Date", "rc.customer": "Customer", "rc.item": "Item", "rc.amt": "Amount", "rc.subtotal": "Subtotal", "rc.discount": "Discount", "rc.total": "TOTAL", "rc.paid": "Paid by", "rc.void": "*** VOIDED ***", "rc.reg": "Reg. no.",
      "empty": "No records found.", "none": "—", "items": "{n} item(s)"
    },
    zh: {
      "app.sub": "进销存系统", "grp.ops": "日常操作", "grp.data": "基础资料", "grp.insight": "分析",
      "nav.dashboard": "总览", "nav.sales": "销售", "nav.purchases": "采购入库", "nav.inventory": "库存",
      "nav.products": "商品", "nav.suppliers": "供应商", "nav.customers": "客户", "nav.reports": "报表", "nav.settings": "设置与备份",
      "foot.local": "数据保存在本浏览器中。", "foot.backup": "请定期备份", "top.site": "← 返回网站", "search": "搜索…",
      "welcome.title": "欢迎使用门店系统",
      "welcome.text": "本系统用于记录 ZA Gadget House 的采购（入库）、销售（出库）与库存。数据保存在这台设备的浏览器中。",
      "welcome.sample": "使用示例数据开始", "welcome.sampleD": "用示例商品、采购和销售记录体验系统，之后可以清除。",
      "welcome.empty": "从空白开始", "welcome.emptyD": "不带任何数据，直接录入您自己的商品和供应商。",
      "d.todaySales": "今日销售额", "d.monthSales": "本月销售额", "d.monthProfit": "本月毛利", "d.stockValue": "库存价值（成本）", "d.low": "低库存 / 缺货",
      "d.sales": "笔销售", "d.margin": "毛利率", "d.units": "件", "d.items": "个商品需要补货", "d.allOk": "库存充足",
      "d.chart": "近 14 天销售额", "d.top": "本月畅销商品", "d.recent": "最新销售", "d.lowList": "需要补货",
      "d.noneLow": "所有商品都高于补货点。", "d.noSales": "还没有销售记录。",
      "btn.newSale": "+ 新建销售", "btn.newPurchase": "+ 采购入库", "btn.addProduct": "+ 新增商品", "btn.addSupplier": "+ 新增供应商", "btn.addCustomer": "+ 新增客户",
      "btn.receipt": "收据", "btn.void": "作废", "btn.view": "查看", "btn.edit": "编辑", "btn.delete": "删除", "btn.adjust": "调整", "btn.history": "记录",
      "btn.save": "保存", "btn.cancel": "取消", "btn.close": "关闭", "btn.print": "打印", "btn.complete": "完成销售", "btn.receive": "确认入库",
      "btn.addLine": "+ 添加商品", "btn.stockIn": "入库", "btn.export": "导出 CSV", "btn.exportStock": "导出库存 CSV", "btn.clearFilter": "显示全部",
      "r.today": "今天", "r.7d": "近 7 天", "r.month": "本月", "r.lastmonth": "上月", "r.year": "今年", "r.all": "全部", "r.custom": "自定义", "r.from": "从", "r.to": "到",
      "c.invoice": "单号", "c.date": "日期", "c.customer": "客户", "c.items": "商品", "c.payment": "付款方式", "c.total": "金额", "c.profit": "毛利", "c.status": "状态",
      "c.po": "采购单", "c.supplier": "供应商", "c.sku": "编号", "c.name": "名称", "c.brand": "品牌", "c.category": "类别", "c.cost": "成本", "c.avgCost": "平均成本", "c.price": "售价",
      "c.margin": "毛利率", "c.stock": "库存", "c.reorder": "补货点", "c.value": "库存价值", "c.type": "类型", "c.qty": "数量", "c.ref": "单据", "c.note": "备注",
      "c.contact": "联系人", "c.phone": "电话", "c.email": "邮箱", "c.count": "笔数", "c.revenue": "销售额", "c.spent": "累计消费", "c.purchased": "累计采购", "c.last": "最近购买",
      "st.ok": "正常", "st.low": "偏低", "st.out": "缺货", "st.void": "已作废", "st.done": "已完成", "st.received": "已入库",
      "mv.in": "入库", "mv.sale": "销售", "mv.adj": "调整", "mv.void": "作废",
      "cat.phones": "手机", "cat.laptops": "笔记本电脑", "cat.tablets": "平板", "cat.audio": "音频", "cat.wear": "穿戴设备", "cat.gaming": "游戏", "cat.acc": "配件", "cat.all": "全部",
      "pay.cash": "现金", "pay.card": "刷卡", "pay.ewallet": "电子钱包", "pay.transfer": "银行转账",
      "rs.count": "盘点修正", "rs.damaged": "损坏", "rs.lost": "遗失", "rs.return": "客户退货", "rs.other": "其他",
      "walkin": "散客", "opening": "期初库存",
      "inv.title": "当前库存", "inv.moves": "库存流水", "inv.allProducts": "全部商品", "inv.showing": "显示最近 {n} 条流水",
      "m.sale": "新建销售", "m.purchase": "采购入库", "m.product": "商品", "m.newProduct": "新增商品", "m.supplier": "供应商", "m.customer": "客户",
      "m.adjust": "库存调整", "m.receipt": "收据", "m.poView": "采购单",
      "f.customer": "客户", "f.product": "商品", "f.qty": "数量", "f.unitPrice": "单价", "f.unitCost": "进价", "f.lineTotal": "小计",
      "f.discount": "折扣（RM）", "f.payment": "付款方式", "f.note": "备注", "f.supplier": "供应商", "f.ref": "供应商发票号",
      "f.sku": "编号 SKU", "f.name": "商品名称", "f.brand": "品牌", "f.category": "类别", "f.cost": "成本价（RM）", "f.price": "售价（RM）", "f.reorder": "补货点",
      "f.opening": "期初库存", "f.openingHint": "只在新建商品时使用。之后的库存变动请通过“采购入库”或“库存调整”。",
      "f.change": "变动数量（+ 增加 / − 减少）", "f.reason": "原因", "f.contact": "联系人", "f.phone": "电话", "f.email": "邮箱",
      "f.inStock": "件库存", "f.after": "调整后库存：{n}", "f.subtotal": "小计", "f.total": "合计",
      "s.store": "门店资料", "s.storeHint": "会打印在收据上。", "s.name": "门店名称", "s.reg": "注册号", "s.address": "地址", "s.phone": "电话", "s.email": "邮箱", "s.footer": "收据底部文字",
      "s.data": "数据与备份", "s.dataNote": "所有记录都保存在这台设备的浏览器中。清除浏览器数据会把它们删除。请定期导出备份，并妥善保存。",
      "s.counts": "{p} 个商品 · {s} 笔销售 · {pu} 张采购单", "s.exportBk": "导出备份（.json）", "s.importBk": "导入备份…", "s.sample": "载入示例数据", "s.clear": "清除全部数据",
      "s.lang": "语言",
      "msg.saved": "已保存。", "msg.saleDone": "销售 {id} 已完成。", "msg.poDone": "已入库（{id}）。", "msg.voided": "{id} 已作废，库存已冲回。",
      "msg.adjusted": "库存已调整。", "msg.deleted": "已删除。", "msg.required": "请填写必填项目。", "msg.noLines": "请至少添加一件商品。",
      "msg.badQty": "数量必须是 1 或以上的整数。", "msg.badPrice": "价格不能小于 0。", "msg.noStock": "{name} 库存不足（可用：{n}）。",
      "msg.skuExists": "这个编号已被其他商品使用。", "msg.inUse": "这条记录已用于过往交易，不能删除。",
      "msg.hasStock": "只有没有库存、也没有任何记录的商品才能删除。", "msg.negStock": "库存不能小于 0。", "msg.zero": "请输入不为 0 的变动数量。",
      "msg.noProducts": "请先新增商品。", "msg.noSuppliers": "请先新增供应商。", "msg.importOk": "备份已导入。", "msg.importBad": "这个文件不是有效的备份。",
      "msg.sampleOk": "示例数据已载入。", "msg.cleared": "全部数据已清除。", "msg.storage": "无法保存——浏览器存储空间已满或被阻止。",
      "msg.voidPoStock": "无法作废：{name} 目前只有 {n} 件库存。", "msg.exported": "文件已下载。",
      "cf.void": "确定作废 {id}？库存会被冲回，且无法撤销。", "cf.delete": "确定删除这条记录？",
      "cf.sample": "用示例数据替换当前全部数据？", "cf.clear": "确定删除系统中的全部数据？如有需要，请先导出备份。", "cf.import": "用这个备份替换当前全部数据？",
      "rp.revenue": "销售额", "rp.cogs": "销售成本", "rp.profit": "毛利", "rp.margin": "毛利率", "rp.count": "销售笔数", "rp.avg": "平均客单价", "rp.discount": "折扣总额",
      "rp.chart": "销售趋势", "rp.byCat": "按类别", "rp.top": "畅销商品", "rp.byPay": "按付款方式",
      "rc.invoice": "销售单", "rc.date": "日期", "rc.customer": "客户", "rc.item": "商品", "rc.amt": "金额", "rc.subtotal": "小计", "rc.discount": "折扣", "rc.total": "合计", "rc.paid": "付款方式", "rc.void": "*** 已作废 ***", "rc.reg": "注册号",
      "empty": "没有找到记录。", "none": "—", "items": "{n} 件商品"
    }
  };

  let lang = "en";
  try {
    const saved = localStorage.getItem("za-lang");
    if (saved === "en" || saved === "zh") lang = saved;
    else if ((navigator.language || "").toLowerCase().startsWith("zh")) lang = "zh";
  } catch (e) { /* storage blocked */ }
  const t = (k, vars) => {
    let s = (T[lang] && T[lang][k]) || T.en[k] || k;
    if (vars) Object.keys(vars).forEach((v) => { s = s.split("{" + v + "}").join(vars[v]); });
    return s;
  };

  /* ======================================================
     Helpers
     ====================================================== */
  const $ = (id) => document.getElementById(id);
  const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const round2 = (n) => Math.round(n * 100) / 100;
  const money = (n) => "RM " + (Number(n) || 0).toLocaleString("en-MY", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const pad = (n, w) => String(n).padStart(w, "0");
  const locale = () => (lang === "zh" ? "zh-CN" : "en-MY");
  const dayKey = (d) => { const x = new Date(d); return `${x.getFullYear()}-${pad(x.getMonth() + 1, 2)}-${pad(x.getDate(), 2)}`; };
  const fmtDate = (d) => new Date(d).toLocaleDateString(locale(), { day: "numeric", month: "short", year: "numeric" });
  const fmtDateTime = (d) => new Date(d).toLocaleString(locale(), { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const pct = (n) => (isFinite(n) ? (n * 100).toFixed(1) + "%" : "—");
  const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const endOfDay = (d) => { const x = new Date(d); x.setHours(23, 59, 59, 999); return x; };

  let toastTimer;
  function toast(msg, isErr) {
    const el = $("toast");
    el.textContent = msg;
    el.className = "toast show" + (isErr ? " err" : "");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = "toast"; }, 2800);
  }

  function download(name, content, type) {
    const blob = new Blob([content], { type });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }
  const csv = (rows) => "\uFEFF" + rows.map((r) => r.map((c) => {
    const s = String(c == null ? "" : c);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(",")).join("\r\n");

  /* ======================================================
     Data store
     ====================================================== */
  const STORE_DEFAULT = {
    name: "ZA Gadget House", reg: "202603136229 (MA0347248-H)",
    address: "2B 27-02, Melaka Mall, Jalan Kesidang 3/6, 75250 Melaka, Malaysia",
    phone: "", email: "ai@zagadgethouse.com", footer: "Thank you for shopping with us!"
  };
  const blank = () => ({
    version: 1, store: { ...STORE_DEFAULT },
    seq: { sale: 1, pur: 1, adj: 1, prod: 1, sup: 1, cus: 1 },
    products: [], suppliers: [], customers: [], purchases: [], sales: [], moves: []
  });
  const valid = (d) => d && typeof d === "object" && d.store && d.seq &&
    ["products", "suppliers", "customers", "purchases", "sales", "moves"].every((k) => Array.isArray(d[k]));

  let db = null;
  function load() {
    try { const d = JSON.parse(localStorage.getItem(KEY)); return valid(d) ? d : null; } catch (e) { return null; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); return true; } catch (e) { toast(t("msg.storage"), true); return false; }
  }

  const prod = (id) => db.products.find((p) => p.id === id);
  const sup = (id) => db.suppliers.find((s) => s.id === id);
  const cus = (id) => db.customers.find((c) => c.id === id);
  const pName = (id) => { const p = prod(id); return p ? p.name : t("none"); };
  const sName = (id) => { const s = sup(id); return s ? s.name : t("none"); };
  const cName = (id) => { const c = cus(id); return c ? c.name : t("walkin"); };
  const stockState = (p) => (p.stock <= 0 ? "out" : p.stock <= p.reorder ? "low" : "ok");
  const liveSales = () => db.sales.filter((s) => !s.void);
  const saleCost = (s) => s.items.reduce((a, it) => a + it.cost * it.qty, 0);
  const saleProfit = (s) => s.total - saleCost(s);

  function addMove(product, qty, type, ref, note, date) {
    db.moves.push({ date: date || new Date().toISOString(), product, qty, type, ref: ref || "", note: note || "" });
  }

  /* ---------- Core operations ---------- */
  function createPurchase({ supplier, items, ref, note, date }) {
    const id = "PO-" + pad(db.seq.pur++, 5);
    const when = date || new Date().toISOString();
    items.forEach((it) => {
      const p = prod(it.product);
      const newStock = p.stock + it.qty;
      // weighted average cost
      p.cost = newStock > 0 ? round2((Math.max(p.stock, 0) * p.cost + it.qty * it.cost) / (Math.max(p.stock, 0) + it.qty)) : it.cost;
      p.stock = newStock;
      addMove(p.id, it.qty, "in", id, sName(supplier), when);
    });
    const total = round2(items.reduce((a, it) => a + it.qty * it.cost, 0));
    db.purchases.push({ id, date: when, supplier, items: items.map((it) => ({ ...it })), ref: ref || "", note: note || "", total, void: false });
    return id;
  }

  function stockProblem(items) {
    const need = {};
    items.forEach((it) => { need[it.product] = (need[it.product] || 0) + it.qty; });
    for (const pid of Object.keys(need)) {
      const p = prod(pid);
      if (!p || need[pid] > p.stock) return t("msg.noStock", { name: p ? p.name : pid, n: p ? p.stock : 0 });
    }
    return null;
  }

  function createSale({ customer, items, discount, payment, note, date }) {
    const id = "INV-" + pad(db.seq.sale++, 5);
    const when = date || new Date().toISOString();
    const lines = items.map((it) => {
      const p = prod(it.product);
      p.stock -= it.qty;
      addMove(p.id, -it.qty, "sale", id, "", when);
      return { product: p.id, qty: it.qty, price: it.price, cost: p.cost };
    });
    const subtotal = round2(lines.reduce((a, it) => a + it.qty * it.price, 0));
    const disc = round2(Math.min(Math.max(discount || 0, 0), subtotal));
    db.sales.push({ id, date: when, customer: customer || "", items: lines, subtotal, discount: disc, total: round2(subtotal - disc), payment, note: note || "", void: false });
    return id;
  }

  function voidSale(id) {
    const s = db.sales.find((x) => x.id === id);
    if (!s || s.void) return;
    s.items.forEach((it) => { const p = prod(it.product); if (p) { p.stock += it.qty; addMove(p.id, it.qty, "void", id, ""); } });
    s.void = true; s.voidedAt = new Date().toISOString();
  }

  function voidPurchase(id) {
    const po = db.purchases.find((x) => x.id === id);
    if (!po || po.void) return null;
    const need = {};
    po.items.forEach((it) => { need[it.product] = (need[it.product] || 0) + it.qty; });
    for (const pid of Object.keys(need)) {
      const p = prod(pid);
      if (p && p.stock < need[pid]) return t("msg.voidPoStock", { name: p.name, n: p.stock });
    }
    po.items.forEach((it) => { const p = prod(it.product); if (p) { p.stock -= it.qty; addMove(p.id, -it.qty, "void", id, ""); } });
    po.void = true; po.voidedAt = new Date().toISOString();
    return null;
  }

  /* ======================================================
     Sample data
     ====================================================== */
  function sampleData() {
    db = blank();
    const P = [
      ["ZA-PH-001", "Galaxy A55 5G 8/256GB", "Samsung", "phones", 1450, 1699, 3],
      ["ZA-PH-002", "Redmi Note 13 Pro 8/256GB", "Xiaomi", "phones", 980, 1199, 3],
      ["ZA-PH-003", "iPhone 15 128GB", "Apple", "phones", 3650, 3999, 2],
      ["ZA-LT-001", "IdeaPad Slim 5 14\" Ryzen 7", "Lenovo", "laptops", 2850, 3299, 2],
      ["ZA-LT-002", "Vivobook 15 i5 16GB", "ASUS", "laptops", 2350, 2699, 2],
      ["ZA-TB-001", "Galaxy Tab A9+ 128GB", "Samsung", "tablets", 720, 899, 2],
      ["ZA-AU-001", "Liberty 4 NC Earbuds", "Soundcore", "audio", 260, 349, 4],
      ["ZA-AU-002", "Tune 520BT Headphones", "JBL", "audio", 150, 219, 4],
      ["ZA-WR-001", "Redmi Watch 4", "Xiaomi", "wear", 330, 429, 3],
      ["ZA-GM-001", "DualSense Wireless Controller", "Sony", "gaming", 250, 319, 3],
      ["ZA-AC-001", "65W GaN Charger", "Anker", "acc", 85, 139, 8],
      ["ZA-AC-002", "USB-C Cable 1.5m", "Ugreen", "acc", 12, 29, 15],
      ["ZA-AC-003", "20,000mAh Power Bank", "Xiaomi", "acc", 70, 119, 6],
      ["ZA-AC-004", "Tempered Glass Protector", "Generic", "acc", 4, 25, 20],
      ["ZA-AC-005", "Wireless Mouse M331", "Logitech", "acc", 45, 75, 5]
    ];
    P.forEach(([sku, name, brand, cat, cost, price, reorder]) => {
      db.products.push({ id: "P" + pad(db.seq.prod++, 4), sku, name, brand, cat, cost, price, stock: 0, reorder });
    });
    [["MegaTech Distribution", "Mr. Wong", "06-••• 2201", "sales@example.com"],
     ["Prime Accessories Trading", "Ms. Nur", "03-••• 7781", "orders@example.com"],
     ["Nova Computer Supply", "Mr. Raj", "07-••• 4410", "hello@example.com"]].forEach(([name, contact, phone, email]) => {
      db.suppliers.push({ id: "S" + pad(db.seq.sup++, 3), name, contact, phone, email });
    });
    [["Aisyah Rahman", "012-••• 4821", ""], ["Daniel Tan", "016-••• 1180", ""], ["Kumar Electrical Works", "06-••• 3392", ""], ["Lee Mei Xin", "017-••• 6604", ""]].forEach(([name, phone, email]) => {
      db.customers.push({ id: "C" + pad(db.seq.cus++, 3), name, phone, email });
    });

    let s = 11;
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
    const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
    const now = Date.now();
    const at = (daysAgo, hour) => {
      const d = new Date(now - daysAgo * 86400000);
      d.setHours(hour, Math.floor(rnd() * 60), 0, 0);
      if (d.getTime() > now) d.setTime(now - Math.floor(rnd() * 3 * 3600000)); // never in the future
      return d.toISOString();
    };
    const firstQty = { phones: 8, laptops: 4, tablets: 4, audio: 10, wear: 6, gaming: 6, acc: 40 };
    const bySup = { phones: "S001", tablets: "S001", wear: "S001", laptops: "S003", gaming: "S003", audio: "S002", acc: "S002" };

    // Opening purchases ~60 days ago
    ["S001", "S002", "S003"].forEach((sid, i) => {
      const items = db.products.filter((p) => bySup[p.cat] === sid).map((p) => ({ product: p.id, qty: firstQty[p.cat], cost: p.cost }));
      createPurchase({ supplier: sid, items, ref: "SUP-" + (5100 + i), date: at(60 - i, 11) });
    });

    // Daily sales over the last 45 days, with a restock 25 days ago
    const weighted = db.products.flatMap((p) => Array(p.cat === "acc" ? 5 : p.cat === "audio" ? 3 : 2).fill(p.id));
    for (let d = 45; d >= 0; d--) {
      if (d === 25) {
        createPurchase({ supplier: "S002", items: db.products.filter((p) => p.cat === "acc" || p.cat === "audio").map((p) => ({ product: p.id, qty: p.cat === "acc" ? 25 : 6, cost: p.cost })), ref: "SUP-5188", date: at(25, 10) });
        createPurchase({ supplier: "S001", items: db.products.filter((p) => p.cat === "phones").map((p) => ({ product: p.id, qty: 4, cost: p.cost })), ref: "SUP-5190", date: at(25, 15) });
      }
      const n = Math.floor(rnd() * 4) + (d % 7 === 0 || d % 7 === 6 ? 2 : 0);
      for (let k = 0; k < n; k++) {
        const items = [];
        const lines = rnd() < .35 ? 2 : 1;
        for (let l = 0; l < lines; l++) {
          const p = prod(pick(weighted));
          const qty = p.cat === "acc" ? 1 + Math.floor(rnd() * 2) : 1;
          if (p.stock - qty >= 0 && !items.find((x) => x.product === p.id)) items.push({ product: p.id, qty, price: p.price });
        }
        if (!items.length) continue;
        const sub = items.reduce((a, it) => a + it.qty * it.price, 0);
        createSale({
          customer: rnd() < .3 ? pick(db.customers).id : "",
          items, discount: sub > 1000 && rnd() < .3 ? 50 : 0,
          payment: pick(["cash", "card", "card", "ewallet", "ewallet", "transfer"]),
          date: at(d, 11 + Math.floor(rnd() * 9))
        });
      }
    }
    const glass = db.products.find((p) => p.sku === "ZA-AC-004");
    if (glass.stock > 1) { glass.stock -= 1; addMove(glass.id, -1, "adj", "ADJ-" + pad(db.seq.adj++, 5), t("rs.damaged"), at(9, 14)); }
    db.moves.sort((a, b) => a.date.localeCompare(b.date));
  }

  /* ======================================================
     Modal
     ====================================================== */
  const modal = $("modal");
  let submitFn = null;
  function openModal({ title, body, ok, wide, onSubmit, cancel, hideOk, extraButtons }) {
    $("modalTitle").textContent = title;
    $("modalBody").innerHTML = body;
    $("modalErr").textContent = "";
    $("modalOk").textContent = ok || t("btn.save");
    $("modalOk").hidden = !!hideOk;
    $("modalCancel").textContent = cancel || t("btn.cancel");
    modal.classList.toggle("wide", !!wide);
    document.querySelectorAll(".modal-extra").forEach((b) => b.remove());
    (extraButtons || []).forEach((b) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "btn sec modal-extra"; btn.textContent = b.label;
      btn.addEventListener("click", b.onClick);
      $("modalActions").insertBefore(btn, $("modalCancel"));
    });
    submitFn = onSubmit || null;
    if (!modal.open) { if (modal.showModal) modal.showModal(); else modal.setAttribute("open", ""); }
    const first = $("modalBody").querySelector("input:not([type=hidden]), select, textarea");
    if (first) first.focus();
  }
  const closeModal = () => { if (modal.close) modal.close(); else modal.removeAttribute("open"); };
  $("modalCancel").addEventListener("click", closeModal);
  $("modalForm").addEventListener("input", () => { $("modalErr").textContent = ""; });
  $("modalForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!submitFn) { closeModal(); return; }
    const err = submitFn(new FormData($("modalForm")));
    if (err) { $("modalErr").textContent = err; return; }
    closeModal();
  });
  const fail = (msg) => msg; // readability helper for submit handlers

  const optList = (items, val, lab, selected) => items.map((x) => `<option value="${esc(val(x))}"${val(x) === selected ? " selected" : ""}>${esc(lab(x))}</option>`).join("");
  const catOpts = (sel) => CATS.map((c) => `<option value="${c}"${c === sel ? " selected" : ""}>${esc(t("cat." + c))}</option>`).join("");
  const payOpts = (sel) => PAYS.map((p) => `<option value="${p}"${p === sel ? " selected" : ""}>${esc(t("pay." + p))}</option>`).join("");

  /* ---------- Line-item editor (sales & purchases) ---------- */
  function lineEditor(host, kind, initial, onChange) {
    const products = db.products.slice().sort((a, b) => a.name.localeCompare(b.name));
    const defPrice = (pid) => { const p = prod(pid); return p ? (kind === "sale" ? p.price : p.cost) : 0; };
    const state = initial.length ? initial.map((l) => ({ ...l })) : [{ product: products[0].id, qty: 1, price: defPrice(products[0].id) }];

    const rowHtml = (l, i) => {
      const p = prod(l.product);
      const opts = products.map((x) => `<option value="${x.id}"${x.id === l.product ? " selected" : ""}>${esc(x.name)}${kind === "sale" ? ` (${x.stock} ${esc(t("f.inStock"))})` : ""}</option>`).join("");
      return `<div class="line" data-i="${i}">
        <select data-k="product" aria-label="${esc(t("f.product"))}">${opts}</select>
        <input data-k="qty" type="number" min="1" step="1" inputmode="numeric" value="${l.qty}" aria-label="${esc(t("f.qty"))}">
        <input data-k="price" type="number" min="0" step="0.01" inputmode="decimal" value="${l.price}" aria-label="${esc(kind === "sale" ? t("f.unitPrice") : t("f.unitCost"))}">
        <span class="lt"></span>
        <button type="button" class="rm" data-rm aria-label="${esc(t("btn.delete"))}" ${state.length === 1 ? "disabled" : ""}>×</button>
        <span class="stock-hint">${p ? `${esc(p.sku)} · ${esc(t("c.stock"))}: ${p.stock}${kind === "purchase" ? ` · ${esc(t("c.avgCost"))}: ${money(p.cost)}` : ""}` : ""}</span>
      </div>`;
    };
    const render = () => {
      host.innerHTML = `<div class="line head"><span>${esc(t("f.product"))}</span><span>${esc(t("f.qty"))}</span><span>${esc(kind === "sale" ? t("f.unitPrice") : t("f.unitCost"))}</span><span class="num">${esc(t("f.lineTotal"))}</span><span></span></div>` + state.map(rowHtml).join("");
      update();
    };
    const update = () => {
      const need = {};
      state.forEach((l) => { need[l.product] = (need[l.product] || 0) + (l.qty || 0); });
      host.querySelectorAll(".line[data-i]").forEach((row) => {
        const l = state[+row.dataset.i];
        row.querySelector(".lt").textContent = money((l.qty || 0) * (l.price || 0));
        if (kind === "sale") {
          const p = prod(l.product);
          row.querySelector(".stock-hint").classList.toggle("bad", !!p && need[l.product] > p.stock);
        }
      });
      onChange(state);
    };
    host.addEventListener("change", (e) => {
      const row = e.target.closest(".line[data-i]");
      if (!row || e.target.dataset.k !== "product") return;
      const l = state[+row.dataset.i];
      l.product = e.target.value;
      l.price = defPrice(l.product);
      render();
    });
    host.addEventListener("input", (e) => {
      const row = e.target.closest(".line[data-i]");
      if (!row) return;
      const l = state[+row.dataset.i];
      if (e.target.dataset.k === "qty") l.qty = parseFloat(e.target.value);
      if (e.target.dataset.k === "price") l.price = parseFloat(e.target.value);
      update();
    });
    host.addEventListener("click", (e) => {
      if (!e.target.closest("[data-rm]")) return;
      const row = e.target.closest(".line[data-i]");
      if (state.length > 1) { state.splice(+row.dataset.i, 1); render(); }
    });
    render();
    return {
      state,
      add() {
        const used = new Set(state.map((l) => l.product));
        const next = products.find((p) => !used.has(p.id)) || products[0];
        state.push({ product: next.id, qty: 1, price: defPrice(next.id) });
        render();
        const sels = host.querySelectorAll("select");
        sels[sels.length - 1].focus();
      }
    };
  }

  function checkLines(lines) {
    if (!lines.length) return t("msg.noLines");
    if (lines.some((l) => !Number.isInteger(l.qty) || l.qty < 1)) return t("msg.badQty");
    if (lines.some((l) => !(l.price >= 0))) return t("msg.badPrice");
    return null;
  }

  /* ======================================================
     Actions
     ====================================================== */
  function saleModal() {
    if (!db.products.length) { toast(t("msg.noProducts"), true); location.hash = "#products"; return; }
    let editor;
    openModal({
      title: t("m.sale"), wide: true, ok: t("btn.complete"),
      body: `
        <div class="f-row">
          <label class="f"><span>${esc(t("f.customer"))}</span><select name="customer"><option value="">${esc(t("walkin"))}</option>${optList(db.customers, (c) => c.id, (c) => c.name)}</select></label>
          <label class="f"><span>${esc(t("f.payment"))}</span><select name="payment">${payOpts("cash")}</select></label>
        </div>
        <div class="lines" id="lineHost"></div>
        <button type="button" class="btn sec mini" id="addLine">${esc(t("btn.addLine"))}</button>
        <div class="f-row" style="margin-top:14px">
          <label class="f"><span>${esc(t("f.note"))}</span><input name="note" maxlength="120"></label>
          <div class="summary">
            <div><span>${esc(t("f.subtotal"))}</span><b id="sSub"></b></div>
            <label class="f" style="margin:6px 0"><span>${esc(t("f.discount"))}</span><input name="discount" type="number" min="0" step="0.01" value="0" id="sDisc"></label>
            <div class="total"><span>${esc(t("f.total"))}</span><span id="sTotal"></span></div>
          </div>
        </div>`,
      onSubmit(fd) {
        const lines = editor.state.map((l) => ({ product: l.product, qty: l.qty, price: round2(l.price) }));
        const bad = checkLines(lines) || stockProblem(lines);
        if (bad) return fail(bad);
        const disc = parseFloat(fd.get("discount")) || 0;
        if (disc < 0) return fail(t("msg.badPrice"));
        const id = createSale({ customer: fd.get("customer"), items: lines, discount: disc, payment: fd.get("payment"), note: (fd.get("note") || "").trim() });
        if (!save()) return null;
        render();
        toast(t("msg.saleDone", { id }));
        setTimeout(() => receiptModal(id), 50);
        return null;
      }
    });
    const refresh = () => {
      const sub = editor ? editor.state.reduce((a, l) => a + (l.qty || 0) * (l.price || 0), 0) : 0;
      const disc = Math.min(Math.max(parseFloat($("sDisc").value) || 0, 0), sub);
      $("sSub").textContent = money(sub);
      $("sTotal").textContent = money(sub - disc);
    };
    editor = lineEditor($("lineHost"), "sale", [], refresh);
    $("addLine").addEventListener("click", () => editor.add());
    $("sDisc").addEventListener("input", refresh);
    refresh();
  }

  function purchaseModal(preProduct) {
    if (!db.products.length) { toast(t("msg.noProducts"), true); location.hash = "#products"; return; }
    if (!db.suppliers.length) { toast(t("msg.noSuppliers"), true); location.hash = "#suppliers"; return; }
    let editor;
    openModal({
      title: t("m.purchase"), wide: true, ok: t("btn.receive"),
      body: `
        <div class="f-row">
          <label class="f"><span>${esc(t("f.supplier"))} *</span><select name="supplier">${optList(db.suppliers, (s) => s.id, (s) => s.name)}</select></label>
          <label class="f"><span>${esc(t("f.ref"))}</span><input name="ref" maxlength="40"></label>
        </div>
        <div class="lines" id="lineHost"></div>
        <button type="button" class="btn sec mini" id="addLine">${esc(t("btn.addLine"))}</button>
        <div class="f-row" style="margin-top:14px">
          <label class="f"><span>${esc(t("f.note"))}</span><input name="note" maxlength="120"></label>
          <div class="summary"><div class="total"><span>${esc(t("f.total"))}</span><span id="pTotal"></span></div></div>
        </div>`,
      onSubmit(fd) {
        const lines = editor.state.map((l) => ({ product: l.product, qty: l.qty, cost: round2(l.price), price: l.price }));
        const bad = checkLines(lines);
        if (bad) return fail(bad);
        const id = createPurchase({ supplier: fd.get("supplier"), items: lines.map(({ product, qty, cost }) => ({ product, qty, cost })), ref: (fd.get("ref") || "").trim(), note: (fd.get("note") || "").trim() });
        if (!save()) return null;
        render();
        toast(t("msg.poDone", { id }));
        return null;
      }
    });
    const refresh = (state) => { $("pTotal").textContent = money(state.reduce((a, l) => a + (l.qty || 0) * (l.price || 0), 0)); };
    const p = preProduct && prod(preProduct);
    const init = p ? [{ product: p.id, qty: Math.max(p.reorder * 2 - p.stock, 1), price: p.cost }] : [];
    editor = lineEditor($("lineHost"), "purchase", init, refresh);
    $("addLine").addEventListener("click", () => editor.add());
  }

  function receiptHtml(s) {
    const st = db.store;
    const rows = s.items.map((it) => `<tr><td>${esc(pName(it.product))}<br><span>${it.qty} × ${money(it.price)}</span></td><td class="r">${money(it.qty * it.price)}</td></tr>`).join("");
    return `<div class="receipt">
      <h3>${esc(st.name)}</h3>
      <p class="c">${esc(st.address)}${st.phone ? "<br>" + esc(st.phone) : ""}${st.email ? "<br>" + esc(st.email) : ""}${st.reg ? `<br>${esc(t("rc.reg"))}: ${esc(st.reg)}` : ""}</p>
      <hr>
      <p>${esc(t("rc.invoice"))}: <b>${esc(s.id)}</b><br>${esc(t("rc.date"))}: ${esc(new Date(s.date).toLocaleString(locale()))}<br>${esc(t("rc.customer"))}: ${esc(cName(s.customer))}</p>
      ${s.void ? `<p class="c"><b>${esc(t("rc.void"))}</b></p>` : ""}
      <hr>
      <table><thead><tr><th>${esc(t("rc.item"))}</th><th class="r">${esc(t("rc.amt"))}</th></tr></thead><tbody>${rows}</tbody></table>
      <hr>
      <table>
        <tr><td>${esc(t("rc.subtotal"))}</td><td class="r">${money(s.subtotal)}</td></tr>
        ${s.discount ? `<tr><td>${esc(t("rc.discount"))}</td><td class="r">-${money(s.discount)}</td></tr>` : ""}
        <tr class="tot"><td>${esc(t("rc.total"))}</td><td class="r">${money(s.total)}</td></tr>
        <tr><td>${esc(t("rc.paid"))}</td><td class="r">${esc(t("pay." + s.payment))}</td></tr>
      </table>
      ${s.note ? `<hr><p>${esc(s.note)}</p>` : ""}
      <hr>
      <p class="c">${esc(st.footer)}</p>
    </div>`;
  }

  function receiptModal(id) {
    const s = db.sales.find((x) => x.id === id);
    if (!s) return;
    const html = receiptHtml(s);
    openModal({
      title: t("m.receipt") + " · " + s.id, body: html, hideOk: true, cancel: t("btn.close"),
      extraButtons: [{ label: t("btn.print"), onClick: () => { $("printArea").innerHTML = html; window.print(); } }]
    });
  }

  function purchaseView(id) {
    const po = db.purchases.find((x) => x.id === id);
    if (!po) return;
    const rows = po.items.map((it) => `<tr><td>${esc(pName(it.product))}</td><td class="num">${it.qty}</td><td class="num">${money(it.cost)}</td><td class="num">${money(it.qty * it.cost)}</td></tr>`).join("");
    openModal({
      title: t("m.poView") + " · " + po.id, wide: true, hideOk: true, cancel: t("btn.close"),
      body: `<p class="muted">${esc(fmtDateTime(po.date))} · ${esc(sName(po.supplier))}${po.ref ? " · " + esc(po.ref) : ""}${po.void ? ` · <span class="badge b-void">${esc(t("st.void"))}</span>` : ""}</p>
        <div class="table-wrap"><table><thead><tr><th>${esc(t("f.product"))}</th><th class="num">${esc(t("c.qty"))}</th><th class="num">${esc(t("f.unitCost"))}</th><th class="num">${esc(t("c.total"))}</th></tr></thead>
        <tbody>${rows}<tr><td colspan="3"><b>${esc(t("f.total"))}</b></td><td class="num"><b>${money(po.total)}</b></td></tr></tbody></table></div>
        ${po.note ? `<p style="margin-top:12px">${esc(po.note)}</p>` : ""}`
    });
  }

  function productModal(id) {
    const p = id ? prod(id) : null;
    const nextSku = "ZA-" + pad(db.seq.prod, 4);
    openModal({
      title: p ? t("m.product") + " · " + p.sku : t("m.newProduct"),
      body: `
        <div class="f-row">
          <label class="f"><span>${esc(t("f.sku"))} *</span><input name="sku" maxlength="30" value="${esc(p ? p.sku : nextSku)}"></label>
          <label class="f"><span>${esc(t("f.category"))}</span><select name="cat">${catOpts(p ? p.cat : "phones")}</select></label>
        </div>
        <label class="f"><span>${esc(t("f.name"))} *</span><input name="name" maxlength="80" value="${esc(p ? p.name : "")}"></label>
        <label class="f"><span>${esc(t("f.brand"))}</span><input name="brand" maxlength="40" value="${esc(p ? p.brand : "")}"></label>
        <div class="f-row r3">
          <label class="f"><span>${esc(t("f.cost"))}</span><input name="cost" type="number" min="0" step="0.01" value="${p ? p.cost : 0}"></label>
          <label class="f"><span>${esc(t("f.price"))}</span><input name="price" type="number" min="0" step="0.01" value="${p ? p.price : 0}"></label>
          <label class="f"><span>${esc(t("f.reorder"))}</span><input name="reorder" type="number" min="0" step="1" value="${p ? p.reorder : 2}"></label>
        </div>
        ${p ? "" : `<label class="f"><span>${esc(t("f.opening"))}</span><input name="opening" type="number" min="0" step="1" value="0"></label><p class="f-hint">${esc(t("f.openingHint"))}</p>`}`,
      onSubmit(fd) {
        const sku = (fd.get("sku") || "").trim();
        const name = (fd.get("name") || "").trim();
        if (!sku || !name) return fail(t("msg.required"));
        if (db.products.some((x) => x.sku.toLowerCase() === sku.toLowerCase() && (!p || x.id !== p.id))) return fail(t("msg.skuExists"));
        const cost = parseFloat(fd.get("cost")), price = parseFloat(fd.get("price")), reorder = parseInt(fd.get("reorder"), 10);
        if (!(cost >= 0) || !(price >= 0)) return fail(t("msg.badPrice"));
        const rec = { sku, name, brand: (fd.get("brand") || "").trim(), cat: fd.get("cat"), cost: round2(cost), price: round2(price), reorder: reorder >= 0 ? reorder : 0 };
        if (p) {
          Object.assign(p, rec);
        } else {
          const opening = parseInt(fd.get("opening"), 10) || 0;
          if (opening < 0) return fail(t("msg.badQty"));
          const np = { id: "P" + pad(db.seq.prod++, 4), ...rec, stock: opening };
          db.products.push(np);
          if (opening) addMove(np.id, opening, "adj", "ADJ-" + pad(db.seq.adj++, 5), t("opening"));
        }
        if (save()) { render(); toast(t("msg.saved")); }
        return null;
      }
    });
  }

  function partyModal(kind, id) {
    const list = kind === "sup" ? db.suppliers : db.customers;
    const r = id ? list.find((x) => x.id === id) : null;
    openModal({
      title: kind === "sup" ? t("m.supplier") : t("m.customer"),
      body: `
        <label class="f"><span>${esc(t("c.name"))} *</span><input name="name" maxlength="80" value="${esc(r ? r.name : "")}"></label>
        ${kind === "sup" ? `<label class="f"><span>${esc(t("f.contact"))}</span><input name="contact" maxlength="60" value="${esc(r ? r.contact : "")}"></label>` : ""}
        <div class="f-row">
          <label class="f"><span>${esc(t("f.phone"))}</span><input name="phone" maxlength="30" value="${esc(r ? r.phone : "")}"></label>
          <label class="f"><span>${esc(t("f.email"))}</span><input name="email" type="email" maxlength="80" value="${esc(r ? r.email : "")}"></label>
        </div>`,
      onSubmit(fd) {
        const name = (fd.get("name") || "").trim();
        if (!name) return fail(t("msg.required"));
        const rec = { name, phone: (fd.get("phone") || "").trim(), email: (fd.get("email") || "").trim() };
        if (kind === "sup") rec.contact = (fd.get("contact") || "").trim();
        if (r) Object.assign(r, rec);
        else list.push({ id: kind === "sup" ? "S" + pad(db.seq.sup++, 3) : "C" + pad(db.seq.cus++, 3), ...rec });
        if (save()) { render(); toast(t("msg.saved")); }
        return null;
      }
    });
  }

  function adjustModal(id) {
    const p = prod(id);
    if (!p) return;
    openModal({
      title: t("m.adjust") + " · " + p.name,
      body: `
        <p class="muted">${esc(p.sku)} · ${esc(t("c.stock"))}: <b>${p.stock}</b></p>
        <div class="f-row">
          <label class="f"><span>${esc(t("f.change"))}</span><input name="qty" type="number" step="1" value="-1" id="adjQty"></label>
          <label class="f"><span>${esc(t("f.reason"))}</span><select name="reason">${REASONS.map((r) => `<option value="${r}">${esc(t("rs." + r))}</option>`).join("")}</select></label>
        </div>
        <p class="f-hint" id="adjAfter"></p>
        <label class="f"><span>${esc(t("f.note"))}</span><input name="note" maxlength="120"></label>`,
      onSubmit(fd) {
        const q = parseInt(fd.get("qty"), 10);
        if (!q) return fail(t("msg.zero"));
        if (p.stock + q < 0) return fail(t("msg.negStock"));
        p.stock += q;
        const note = [t("rs." + fd.get("reason")), (fd.get("note") || "").trim()].filter(Boolean).join(" · ");
        addMove(p.id, q, "adj", "ADJ-" + pad(db.seq.adj++, 5), note);
        if (save()) { render(); toast(t("msg.adjusted")); }
        return null;
      }
    });
    const upd = () => { $("adjAfter").textContent = t("f.after", { n: p.stock + (parseInt($("adjQty").value, 10) || 0) }); };
    $("adjQty").addEventListener("input", upd);
    upd();
  }

  function welcomeModal() {
    openModal({
      title: t("welcome.title"), hideOk: true, cancel: t("btn.close"),
      body: `<div class="welcome"><p>${esc(t("welcome.text"))}</p>
        <div class="choices">
          <button type="button" data-w="sample"><b>${esc(t("welcome.sample"))}</b><span>${esc(t("welcome.sampleD"))}</span></button>
          <button type="button" data-w="empty"><b>${esc(t("welcome.empty"))}</b><span>${esc(t("welcome.emptyD"))}</span></button>
        </div></div>`
    });
    $("modalBody").querySelectorAll("[data-w]").forEach((b) => b.addEventListener("click", () => {
      if (b.dataset.w === "sample") { sampleData(); toast(t("msg.sampleOk")); } else { db = blank(); }
      save(); closeModal(); render();
    }));
  }

  /* ======================================================
     Range helper (sales list & reports)
     ====================================================== */
  const RANGES = ["today", "7d", "month", "lastmonth", "year", "all", "custom"];
  function rangeBounds(r) {
    const now = new Date();
    if (r.key === "today") return [startOfDay(now), endOfDay(now)];
    if (r.key === "7d") { const f = startOfDay(now); f.setDate(f.getDate() - 6); return [f, endOfDay(now)]; }
    if (r.key === "month") return [new Date(now.getFullYear(), now.getMonth(), 1), endOfDay(now)];
    if (r.key === "lastmonth") return [new Date(now.getFullYear(), now.getMonth() - 1, 1), endOfDay(new Date(now.getFullYear(), now.getMonth(), 0))];
    if (r.key === "year") return [new Date(now.getFullYear(), 0, 1), endOfDay(now)];
    if (r.key === "custom") return [startOfDay(r.from || dayKey(now)), endOfDay(r.to || dayKey(now))];
    return [new Date(0), endOfDay(now)];
  }
  const inRange = (r) => { const [f, to] = rangeBounds(r); return (s) => { const d = new Date(s.date); return d >= f && d <= to; }; };
  const rangeBar = (r, act) => `<div class="chips">${RANGES.map((k) => `<button class="chip" data-act="${act}" data-id="${k}" aria-pressed="${r.key === k}">${esc(t("r." + k))}</button>`).join("")}</div>
    ${r.key === "custom" ? `<label class="small muted">${esc(t("r.from"))} <input class="input" type="date" data-range="from" data-for="${act}" value="${r.from || dayKey(new Date())}"></label><label class="small muted">${esc(t("r.to"))} <input class="input" type="date" data-range="to" data-for="${act}" value="${r.to || dayKey(new Date())}"></label>` : ""}`;

  /* ======================================================
     Views
     ====================================================== */
  let view = "dashboard";
  const ui = { salesRange: { key: "month" }, reportRange: { key: "month" }, prodCat: "all", invFilter: "all", moveProduct: "" };
  const q = () => ($("search").value || "").trim().toLowerCase();
  const match = (...f) => { const s = q(); return !s || f.join(" ").toLowerCase().includes(s); };
  const table = (head, rows, foot) => rows.length
    ? `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows.join("")}</tbody>${foot || ""}</table></div>`
    : `<div class="table-wrap"><p class="empty">${esc(t("empty"))}</p></div>`;
  const badge = (cls, label) => `<span class="badge b-${cls}">${esc(label)}</span>`;

  function chartHtml(buckets) {
    const max = Math.max(...buckets.map((b) => b.v), 1);
    return `<div class="chart">${buckets.map((b) => `<div class="col${b.hi ? " today" : ""}" data-tip="${esc(b.label + " · " + money(b.v))}"><i style="height:${Math.round((b.v / max) * 82) + 1}%"></i><span>${esc(b.short)}</span></div>`).join("")}</div>`;
  }

  function vDashboard() {
    const sales = liveSales();
    const today = dayKey(new Date());
    const now = new Date();
    const mStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const todayS = sales.filter((s) => dayKey(s.date) === today);
    const monthS = sales.filter((s) => new Date(s.date) >= mStart);
    const mRev = monthS.reduce((a, s) => a + s.total, 0);
    const mProfit = monthS.reduce((a, s) => a + saleProfit(s), 0);
    const stockVal = db.products.reduce((a, p) => a + Math.max(p.stock, 0) * p.cost, 0);
    const units = db.products.reduce((a, p) => a + Math.max(p.stock, 0), 0);
    const low = db.products.filter((p) => stockState(p) !== "ok").sort((a, b) => a.stock - b.stock);

    const days = [];
    for (let i = 13; i >= 0; i--) {
      const d = new Date(); d.setDate(d.getDate() - i);
      const k = dayKey(d);
      days.push({ v: sales.filter((s) => dayKey(s.date) === k).reduce((a, s) => a + s.total, 0), label: d.toLocaleDateString(locale(), { day: "numeric", month: "short" }), short: String(d.getDate()), hi: i === 0 });
    }
    const top = {};
    monthS.forEach((s) => s.items.forEach((it) => { top[it.product] = (top[it.product] || 0) + it.qty * it.price; }));
    const topList = Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 5);
    const recent = sales.slice().sort((a, b) => b.date.localeCompare(a.date)).slice(0, 6);

    return `
      <div class="bar"><span class="spacer"></span><button class="btn sec" data-act="newPurchase">${esc(t("btn.newPurchase"))}</button><button class="btn" data-act="newSale">${esc(t("btn.newSale"))}</button></div>
      <div class="kpis">
        <div class="kpi accent"><small>${esc(t("d.todaySales"))}</small><b>${money(todayS.reduce((a, s) => a + s.total, 0))}</b><em>${todayS.length} ${esc(t("d.sales"))}</em></div>
        <div class="kpi"><small>${esc(t("d.monthSales"))}</small><b>${money(mRev)}</b><em>${monthS.length} ${esc(t("d.sales"))}</em></div>
        <div class="kpi"><small>${esc(t("d.monthProfit"))}</small><b>${money(mProfit)}</b><em>${pct(mRev ? mProfit / mRev : NaN)} ${esc(t("d.margin"))}</em></div>
        <div class="kpi"><small>${esc(t("d.stockValue"))}</small><b>${money(stockVal)}</b><em>${units} ${esc(t("d.units"))}</em></div>
        <div class="kpi ${low.length ? "bad" : ""}"><small>${esc(t("d.low"))}</small><b>${low.length}</b><em>${esc(low.length ? t("d.items") : t("d.allOk"))}</em></div>
      </div>
      <div class="grid g-2">
        <div class="card"><h2>${esc(t("d.chart"))}</h2>${chartHtml(days)}</div>
        <div class="card"><h2>${esc(t("d.top"))}</h2>${topList.length ? `<ul class="list">${topList.map(([pid, v], i) => `<li><span class="mono muted">${i + 1}</span><span class="grow">${esc(pName(pid))}</span><b>${money(v)}</b></li>`).join("")}</ul>` : `<p class="muted">${esc(t("d.noSales"))}</p>`}</div>
      </div>
      <div class="grid g-2">
        <div class="card"><h2>${esc(t("d.recent"))}<a class="btn sec mini" href="#sales">${esc(t("nav.sales"))} →</a></h2>${recent.length ? `<ul class="list">${recent.map((s) => `<li><span class="mono">${esc(s.id)}</span><span class="grow">${esc(cName(s.customer))} <span class="muted small">· ${esc(fmtDateTime(s.date))}</span></span><b>${money(s.total)}</b><button class="btn sec mini" data-act="receipt" data-id="${esc(s.id)}">${esc(t("btn.receipt"))}</button></li>`).join("")}</ul>` : `<p class="muted">${esc(t("d.noSales"))}</p>`}</div>
        <div class="card"><h2>${esc(t("d.lowList"))}</h2>${low.length ? `<ul class="list">${low.slice(0, 8).map((p) => `<li><span class="grow">${esc(p.name)} <span class="muted small">· ${p.stock}/${p.reorder}</span></span>${badge(stockState(p), t("st." + stockState(p)))}<button class="btn mini" data-act="restock" data-id="${esc(p.id)}">${esc(t("btn.stockIn"))}</button></li>`).join("")}</ul>` : `<p class="muted">${esc(t("d.noneLow"))}</p>`}</div>
      </div>`;
  }

  function vSales() {
    const r = ui.salesRange;
    const list = db.sales.filter(inRange(r)).filter((s) => match(s.id, cName(s.customer), t("pay." + s.payment), s.note, s.items.map((it) => pName(it.product)).join(" ")))
      .sort((a, b) => b.date.localeCompare(a.date));
    const live = list.filter((s) => !s.void);
    const rows = list.map((s) => `<tr class="${s.void ? "void" : ""}">
      <td class="mono">${esc(s.id)}</td><td>${esc(fmtDateTime(s.date))}</td><td>${esc(cName(s.customer))}</td>
      <td class="wrap">${s.items.map((it) => `${esc(pName(it.product))} × ${it.qty}`).join(", ")}</td>
      <td>${esc(t("pay." + s.payment))}</td><td class="num">${money(s.total)}</td><td class="num">${s.void ? "—" : money(saleProfit(s))}</td>
      <td>${s.void ? badge("void", t("st.void")) : badge("ok", t("st.done"))}</td>
      <td><div class="actions"><button class="btn sec mini" data-act="receipt" data-id="${esc(s.id)}">${esc(t("btn.receipt"))}</button>${s.void ? "" : `<button class="btn danger mini" data-act="voidSale" data-id="${esc(s.id)}">${esc(t("btn.void"))}</button>`}</div></td></tr>`);
    const foot = `<tfoot><tr><td colspan="5"><b>${live.length} ${esc(t("d.sales"))}</b></td><td class="num"><b>${money(live.reduce((a, s) => a + s.total, 0))}</b></td><td class="num"><b>${money(live.reduce((a, s) => a + saleProfit(s), 0))}</b></td><td colspan="2"></td></tr></tfoot>`;
    return `<div class="bar">${rangeBar(r, "salesRange")}<span class="spacer"></span><button class="btn" data-act="newSale">${esc(t("btn.newSale"))}</button></div>
      ${table(`<th>${esc(t("c.invoice"))}</th><th>${esc(t("c.date"))}</th><th>${esc(t("c.customer"))}</th><th>${esc(t("c.items"))}</th><th>${esc(t("c.payment"))}</th><th class="num">${esc(t("c.total"))}</th><th class="num">${esc(t("c.profit"))}</th><th>${esc(t("c.status"))}</th><th></th>`, rows, foot)}`;
  }

  function vPurchases() {
    const list = db.purchases.filter((p) => match(p.id, sName(p.supplier), p.ref, p.note, p.items.map((it) => pName(it.product)).join(" "))).sort((a, b) => b.date.localeCompare(a.date));
    const rows = list.map((p) => `<tr class="${p.void ? "void" : ""}">
      <td class="mono">${esc(p.id)}</td><td>${esc(fmtDateTime(p.date))}</td><td>${esc(sName(p.supplier))}</td><td>${esc(p.ref || "—")}</td>
      <td>${esc(t("items", { n: p.items.reduce((a, it) => a + it.qty, 0) }))}</td><td class="num">${money(p.total)}</td>
      <td>${p.void ? badge("void", t("st.void")) : badge("in", t("st.received"))}</td>
      <td><div class="actions"><button class="btn sec mini" data-act="viewPo" data-id="${esc(p.id)}">${esc(t("btn.view"))}</button>${p.void ? "" : `<button class="btn danger mini" data-act="voidPo" data-id="${esc(p.id)}">${esc(t("btn.void"))}</button>`}</div></td></tr>`);
    return `<div class="bar"><span class="spacer"></span><button class="btn" data-act="newPurchase">${esc(t("btn.newPurchase"))}</button></div>
      ${table(`<th>${esc(t("c.po"))}</th><th>${esc(t("c.date"))}</th><th>${esc(t("c.supplier"))}</th><th>${esc(t("f.ref"))}</th><th>${esc(t("c.items"))}</th><th class="num">${esc(t("c.total"))}</th><th>${esc(t("c.status"))}</th><th></th>`, rows)}`;
  }

  function vInventory() {
    const list = db.products.filter((p) => ui.invFilter === "all" || stockState(p) === ui.invFilter || (ui.invFilter === "low" && stockState(p) === "out"))
      .filter((p) => match(p.sku, p.name, p.brand, t("cat." + p.cat))).sort((a, b) => a.name.localeCompare(b.name));
    const rows = list.map((p) => `<tr>
      <td class="mono">${esc(p.sku)}</td><td>${esc(p.name)}</td><td>${badge("cat", t("cat." + p.cat))}</td>
      <td class="num"><b>${p.stock}</b></td><td class="num">${p.reorder}</td><td class="num">${money(p.cost)}</td><td class="num">${money(Math.max(p.stock, 0) * p.cost)}</td>
      <td>${badge(stockState(p), t("st." + stockState(p)))}</td>
      <td><div class="actions"><button class="btn sec mini" data-act="history" data-id="${esc(p.id)}">${esc(t("btn.history"))}</button><button class="btn sec mini" data-act="adjust" data-id="${esc(p.id)}">${esc(t("btn.adjust"))}</button><button class="btn mini" data-act="restock" data-id="${esc(p.id)}">${esc(t("btn.stockIn"))}</button></div></td></tr>`);
    const totalVal = list.reduce((a, p) => a + Math.max(p.stock, 0) * p.cost, 0);
    const foot = `<tfoot><tr><td colspan="3"></td><td class="num"><b>${list.reduce((a, p) => a + Math.max(p.stock, 0), 0)}</b></td><td colspan="2"></td><td class="num"><b>${money(totalVal)}</b></td><td colspan="2"></td></tr></tfoot>`;
    const LIMIT = 150;
    const moves = db.moves.filter((m) => !ui.moveProduct || m.product === ui.moveProduct).slice().reverse().slice(0, LIMIT);
    const mvRows = moves.map((m) => `<tr><td>${esc(fmtDateTime(m.date))}</td><td>${esc(pName(m.product))}</td><td>${badge(m.type === "in" ? "in" : m.type === "sale" ? "sale" : m.type === "void" ? "void" : "adj", t("mv." + m.type))}</td>
      <td class="num ${m.qty > 0 ? "pos" : "neg"}">${m.qty > 0 ? "+" : ""}${m.qty}</td><td class="mono">${esc(m.ref)}</td><td class="wrap">${esc(m.note)}</td></tr>`);
    const chip = (k, label) => `<button class="chip" data-act="invFilter" data-id="${k}" aria-pressed="${ui.invFilter === k}">${esc(label)}</button>`;
    return `<div class="bar"><h2>${esc(t("inv.title"))}</h2><div class="chips">${chip("all", t("cat.all"))}${chip("low", t("st.low") + " / " + t("st.out"))}${chip("out", t("st.out"))}</div><span class="spacer"></span><button class="btn sec" data-act="exportStock">${esc(t("btn.exportStock"))}</button><button class="btn" data-act="newPurchase">${esc(t("btn.newPurchase"))}</button></div>
      ${table(`<th>${esc(t("c.sku"))}</th><th>${esc(t("c.name"))}</th><th>${esc(t("c.category"))}</th><th class="num">${esc(t("c.stock"))}</th><th class="num">${esc(t("c.reorder"))}</th><th class="num">${esc(t("c.avgCost"))}</th><th class="num">${esc(t("c.value"))}</th><th>${esc(t("c.status"))}</th><th></th>`, rows, foot)}
      <div class="bar" style="margin-top:26px" id="movesBar"><h2>${esc(t("inv.moves"))}</h2>
        <select class="select" data-act="moveProduct" aria-label="${esc(t("f.product"))}"><option value="">${esc(t("inv.allProducts"))}</option>${optList(db.products.slice().sort((a, b) => a.name.localeCompare(b.name)), (p) => p.id, (p) => p.name, ui.moveProduct)}</select>
        <span class="muted small">${esc(t("inv.showing", { n: moves.length }))}</span></div>
      ${table(`<th>${esc(t("c.date"))}</th><th>${esc(t("f.product"))}</th><th>${esc(t("c.type"))}</th><th class="num">${esc(t("c.qty"))}</th><th>${esc(t("c.ref"))}</th><th>${esc(t("c.note"))}</th>`, mvRows)}`;
  }

  function vProducts() {
    const list = db.products.filter((p) => ui.prodCat === "all" || p.cat === ui.prodCat).filter((p) => match(p.sku, p.name, p.brand, t("cat." + p.cat))).sort((a, b) => a.sku.localeCompare(b.sku));
    const rows = list.map((p) => `<tr>
      <td class="mono">${esc(p.sku)}</td><td>${esc(p.name)}</td><td>${esc(p.brand || "—")}</td><td>${badge("cat", t("cat." + p.cat))}</td>
      <td class="num">${money(p.cost)}</td><td class="num">${money(p.price)}</td><td class="num">${pct(p.price ? (p.price - p.cost) / p.price : NaN)}</td><td class="num">${p.stock}</td>
      <td><div class="actions"><button class="btn sec mini" data-act="editProduct" data-id="${esc(p.id)}">${esc(t("btn.edit"))}</button><button class="btn danger mini" data-act="delProduct" data-id="${esc(p.id)}">${esc(t("btn.delete"))}</button></div></td></tr>`);
    const chips = ["all", ...CATS].map((c) => `<button class="chip" data-act="prodCat" data-id="${c}" aria-pressed="${ui.prodCat === c}">${esc(t("cat." + c))}<span class="muted"> ${c === "all" ? db.products.length : db.products.filter((p) => p.cat === c).length}</span></button>`).join("");
    return `<div class="bar"><div class="chips">${chips}</div><span class="spacer"></span><button class="btn" data-act="addProduct">${esc(t("btn.addProduct"))}</button></div>
      ${table(`<th>${esc(t("c.sku"))}</th><th>${esc(t("c.name"))}</th><th>${esc(t("c.brand"))}</th><th>${esc(t("c.category"))}</th><th class="num">${esc(t("c.cost"))}</th><th class="num">${esc(t("c.price"))}</th><th class="num">${esc(t("c.margin"))}</th><th class="num">${esc(t("c.stock"))}</th><th></th>`, rows)}`;
  }

  function vSuppliers() {
    const rows = db.suppliers.filter((s) => match(s.name, s.contact, s.phone, s.email)).map((s) => {
      const pos = db.purchases.filter((p) => p.supplier === s.id && !p.void);
      return `<tr><td><b>${esc(s.name)}</b></td><td>${esc(s.contact || "—")}</td><td>${esc(s.phone || "—")}</td><td>${esc(s.email || "—")}</td>
        <td class="num">${pos.length}</td><td class="num">${money(pos.reduce((a, p) => a + p.total, 0))}</td>
        <td><div class="actions"><button class="btn sec mini" data-act="editSup" data-id="${esc(s.id)}">${esc(t("btn.edit"))}</button><button class="btn danger mini" data-act="delSup" data-id="${esc(s.id)}">${esc(t("btn.delete"))}</button></div></td></tr>`;
    });
    return `<div class="bar"><span class="spacer"></span><button class="btn" data-act="addSup">${esc(t("btn.addSupplier"))}</button></div>
      ${table(`<th>${esc(t("c.name"))}</th><th>${esc(t("c.contact"))}</th><th>${esc(t("c.phone"))}</th><th>${esc(t("c.email"))}</th><th class="num">${esc(t("c.count"))}</th><th class="num">${esc(t("c.purchased"))}</th><th></th>`, rows)}`;
  }

  function vCustomers() {
    const rows = db.customers.filter((c) => match(c.name, c.phone, c.email)).map((c) => {
      const ss = liveSales().filter((s) => s.customer === c.id).sort((a, b) => b.date.localeCompare(a.date));
      return `<tr><td><b>${esc(c.name)}</b></td><td>${esc(c.phone || "—")}</td><td>${esc(c.email || "—")}</td>
        <td class="num">${ss.length}</td><td class="num">${money(ss.reduce((a, s) => a + s.total, 0))}</td><td>${ss.length ? esc(fmtDate(ss[0].date)) : "—"}</td>
        <td><div class="actions"><button class="btn sec mini" data-act="editCus" data-id="${esc(c.id)}">${esc(t("btn.edit"))}</button><button class="btn danger mini" data-act="delCus" data-id="${esc(c.id)}">${esc(t("btn.delete"))}</button></div></td></tr>`;
    });
    return `<div class="bar"><span class="spacer"></span><button class="btn" data-act="addCus">${esc(t("btn.addCustomer"))}</button></div>
      ${table(`<th>${esc(t("c.name"))}</th><th>${esc(t("c.phone"))}</th><th>${esc(t("c.email"))}</th><th class="num">${esc(t("c.count"))}</th><th class="num">${esc(t("c.spent"))}</th><th>${esc(t("c.last"))}</th><th></th>`, rows)}`;
  }

  function reportData() {
    const r = ui.reportRange;
    const sales = liveSales().filter(inRange(r));
    const rev = sales.reduce((a, s) => a + s.total, 0);
    const cogs = sales.reduce((a, s) => a + saleCost(s), 0);
    const disc = sales.reduce((a, s) => a + s.discount, 0);
    const byCat = {}, byProd = {}, byPay = {};
    sales.forEach((s) => {
      // spread each sale's discount across its lines so category/product revenue adds up to the total
      const ratio = s.subtotal ? s.total / s.subtotal : 1;
      s.items.forEach((it) => {
        const p = prod(it.product);
        const cat = p ? p.cat : "acc";
        const lr = it.qty * it.price * ratio, lc = it.qty * it.cost;
        byCat[cat] = byCat[cat] || { q: 0, r: 0, c: 0 }; byCat[cat].q += it.qty; byCat[cat].r += lr; byCat[cat].c += lc;
        byProd[it.product] = byProd[it.product] || { q: 0, r: 0, c: 0 }; byProd[it.product].q += it.qty; byProd[it.product].r += lr; byProd[it.product].c += lc;
      });
      byPay[s.payment] = byPay[s.payment] || { n: 0, r: 0 }; byPay[s.payment].n++; byPay[s.payment].r += s.total;
    });
    return { r, sales, rev, cogs, disc, byCat, byProd, byPay };
  }

  function vReports() {
    const d = reportData();
    const [from, to] = rangeBounds(d.r);
    const realFrom = d.r.key !== "all" ? from
      : d.sales.length ? startOfDay(d.sales.reduce((m, s) => (s.date < m ? s.date : m), d.sales[0].date)) : startOfDay(new Date());
    const spanDays = Math.round((to - realFrom) / 86400000) + 1;
    const buckets = [];
    if (spanDays <= 62) {
      for (let i = 0; i < spanDays; i++) {
        const day = new Date(realFrom); day.setDate(day.getDate() + i);
        const k = dayKey(day);
        buckets.push({ v: d.sales.filter((s) => dayKey(s.date) === k).reduce((a, s) => a + s.total, 0), label: day.toLocaleDateString(locale(), { day: "numeric", month: "short" }), short: spanDays > 16 ? (day.getDate() % 5 === 1 ? String(day.getDate()) : "") : String(day.getDate()), hi: k === dayKey(new Date()) });
      }
    } else {
      const m = new Date(realFrom.getFullYear(), realFrom.getMonth(), 1);
      while (m <= to) {
        const y = m.getFullYear(), mo = m.getMonth();
        buckets.push({ v: d.sales.filter((s) => { const x = new Date(s.date); return x.getFullYear() === y && x.getMonth() === mo; }).reduce((a, s) => a + s.total, 0), label: m.toLocaleDateString(locale(), { month: "short", year: "numeric" }), short: m.toLocaleDateString(locale(), { month: "short" }) });
        m.setMonth(m.getMonth() + 1);
      }
    }
    const profit = d.rev - d.cogs;
    const catRows = Object.entries(d.byCat).sort((a, b) => b[1].r - a[1].r).map(([c, v]) => `<tr><td>${esc(t("cat." + c))}</td><td class="num">${v.q}</td><td class="num">${money(v.r)}</td><td class="num">${money(v.r - v.c)}</td><td class="num">${pct(v.r ? (v.r - v.c) / v.r : NaN)}</td></tr>`);
    const prodRows = Object.entries(d.byProd).sort((a, b) => b[1].r - a[1].r).slice(0, 10).map(([pid, v], i) => `<tr><td class="muted">${i + 1}</td><td>${esc(pName(pid))}</td><td class="num">${v.q}</td><td class="num">${money(v.r)}</td><td class="num">${money(v.r - v.c)}</td></tr>`);
    const payRows = Object.entries(d.byPay).sort((a, b) => b[1].r - a[1].r).map(([p, v]) => `<tr><td>${esc(t("pay." + p))}</td><td class="num">${v.n}</td><td class="num">${money(v.r)}</td><td class="num">${pct(d.rev ? v.r / d.rev : NaN)}</td></tr>`);
    return `<div class="bar">${rangeBar(d.r, "reportRange")}<span class="spacer"></span><button class="btn sec" data-act="exportSales">${esc(t("btn.export"))}</button></div>
      <div class="kpis">
        <div class="kpi accent"><small>${esc(t("rp.revenue"))}</small><b>${money(d.rev)}</b><em>${money(d.disc)} ${esc(t("rp.discount"))}</em></div>
        <div class="kpi"><small>${esc(t("rp.cogs"))}</small><b>${money(d.cogs)}</b></div>
        <div class="kpi"><small>${esc(t("rp.profit"))}</small><b>${money(profit)}</b><em>${pct(d.rev ? profit / d.rev : NaN)} ${esc(t("rp.margin"))}</em></div>
        <div class="kpi"><small>${esc(t("rp.count"))}</small><b>${d.sales.length}</b></div>
        <div class="kpi"><small>${esc(t("rp.avg"))}</small><b>${money(d.sales.length ? d.rev / d.sales.length : 0)}</b></div>
      </div>
      <div class="grid"><div class="card"><h2>${esc(t("rp.chart"))}</h2>${chartHtml(buckets)}</div></div>
      <div class="grid g-2e">
        <div><div class="bar"><h2>${esc(t("rp.byCat"))}</h2></div>${table(`<th>${esc(t("c.category"))}</th><th class="num">${esc(t("c.qty"))}</th><th class="num">${esc(t("c.revenue"))}</th><th class="num">${esc(t("c.profit"))}</th><th class="num">${esc(t("c.margin"))}</th>`, catRows)}</div>
        <div><div class="bar"><h2>${esc(t("rp.byPay"))}</h2></div>${table(`<th>${esc(t("c.payment"))}</th><th class="num">${esc(t("c.count"))}</th><th class="num">${esc(t("c.revenue"))}</th><th class="num">%</th>`, payRows)}</div>
      </div>
      <div class="grid"><div><div class="bar"><h2>${esc(t("rp.top"))}</h2></div>${table(`<th>#</th><th>${esc(t("f.product"))}</th><th class="num">${esc(t("c.qty"))}</th><th class="num">${esc(t("c.revenue"))}</th><th class="num">${esc(t("c.profit"))}</th>`, prodRows)}</div></div>`;
  }

  function vSettings() {
    const st = db.store;
    return `<div class="settings-grid">
      <form class="card" id="storeForm">
        <h2>${esc(t("s.store"))}</h2>
        <p class="muted small" style="margin:-6px 0 14px">${esc(t("s.storeHint"))}</p>
        <label class="f"><span>${esc(t("s.name"))}</span><input name="name" maxlength="80" value="${esc(st.name)}"></label>
        <label class="f"><span>${esc(t("s.reg"))}</span><input name="reg" maxlength="60" value="${esc(st.reg)}"></label>
        <label class="f"><span>${esc(t("s.address"))}</span><textarea name="address" rows="2" maxlength="200">${esc(st.address)}</textarea></label>
        <div class="f-row">
          <label class="f"><span>${esc(t("s.phone"))}</span><input name="phone" maxlength="30" value="${esc(st.phone)}"></label>
          <label class="f"><span>${esc(t("s.email"))}</span><input name="email" maxlength="80" value="${esc(st.email)}"></label>
        </div>
        <label class="f"><span>${esc(t("s.footer"))}</span><input name="footer" maxlength="120" value="${esc(st.footer)}"></label>
        <button class="btn" type="submit">${esc(t("btn.save"))}</button>
      </form>
      <div class="card">
        <h2>${esc(t("s.data"))}</h2>
        <p class="note-box">${esc(t("s.dataNote"))}</p>
        <p class="muted small">${esc(t("s.counts", { p: db.products.length, s: db.sales.length, pu: db.purchases.length }))}</p>
        <div class="stack">
          <button class="btn" data-act="exportBackup">${esc(t("s.exportBk"))}</button>
          <label class="btn sec" style="cursor:pointer">${esc(t("s.importBk"))}<input type="file" accept="application/json,.json" id="importFile" hidden></label>
          <button class="btn sec" data-act="loadSample">${esc(t("s.sample"))}</button>
          <button class="btn danger" data-act="clearAll">${esc(t("s.clear"))}</button>
        </div>
      </div>
    </div>`;
  }

  const VIEWS = { dashboard: vDashboard, sales: vSales, purchases: vPurchases, inventory: vInventory, products: vProducts, suppliers: vSuppliers, customers: vCustomers, reports: vReports, settings: vSettings };
  const SEARCHABLE = ["sales", "purchases", "inventory", "products", "suppliers", "customers"];

  /* ======================================================
     Render
     ====================================================== */
  function renderShell() {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    $("search").placeholder = t("search");
    $("searchBox").hidden = !SEARCHABLE.includes(view);
    const low = db ? db.products.filter((p) => stockState(p) !== "ok").length : 0;
    $("badgeLow").hidden = !low;
    $("badgeLow").textContent = low;
    document.querySelectorAll(".side-nav a").forEach((a) => {
      const on = a.dataset.view === view;
      a.classList.toggle("active", on);
      if (on) { a.setAttribute("aria-current", "page"); if (window.matchMedia("(max-width: 860px)").matches) a.scrollIntoView({ block: "nearest", inline: "center" }); }
      else a.removeAttribute("aria-current");
    });
    $("viewTitle").textContent = t("nav." + view);
    document.title = t("nav." + view) + " · ZA Gadget House";
  }
  function render() {
    renderShell();
    if (!db) { $("view").innerHTML = ""; return; }
    $("view").innerHTML = VIEWS[view]();
  }
  function route() {
    const h = location.hash.replace("#", "");
    view = VIEWS[h] ? h : "dashboard";
    $("search").value = "";
    render();
    window.scrollTo(0, 0);
  }

  /* ======================================================
     Events
     ====================================================== */
  function confirmDo(msg, fn) { if (window.confirm(msg)) fn(); }

  $("view").addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el || el.tagName === "SELECT" || el.tagName === "INPUT") return;
    const id = el.dataset.id;
    switch (el.dataset.act) {
      case "newSale": saleModal(); break;
      case "newPurchase": purchaseModal(); break;
      case "restock": purchaseModal(id); break;
      case "receipt": receiptModal(id); break;
      case "viewPo": purchaseView(id); break;
      case "voidSale": confirmDo(t("cf.void", { id }), () => { voidSale(id); if (save()) { render(); toast(t("msg.voided", { id })); } }); break;
      case "voidPo": confirmDo(t("cf.void", { id }), () => { const err = voidPurchase(id); if (err) { toast(err, true); return; } if (save()) { render(); toast(t("msg.voided", { id })); } }); break;
      case "salesRange": ui.salesRange = { ...ui.salesRange, key: id }; render(); break;
      case "reportRange": ui.reportRange = { ...ui.reportRange, key: id }; render(); break;
      case "invFilter": ui.invFilter = id; render(); break;
      case "prodCat": ui.prodCat = id; render(); break;
      case "history": ui.moveProduct = id; render(); document.getElementById("movesBar").scrollIntoView({ behavior: "smooth" }); break;
      case "adjust": adjustModal(id); break;
      case "addProduct": productModal(); break;
      case "editProduct": productModal(id); break;
      case "delProduct": {
        const p = prod(id);
        if (p.stock !== 0 || db.moves.some((m) => m.product === id)) { toast(t("msg.hasStock"), true); break; }
        confirmDo(t("cf.delete"), () => { db.products = db.products.filter((x) => x.id !== id); if (save()) { render(); toast(t("msg.deleted")); } });
        break;
      }
      case "addSup": partyModal("sup"); break;
      case "editSup": partyModal("sup", id); break;
      case "delSup":
        if (db.purchases.some((p) => p.supplier === id)) { toast(t("msg.inUse"), true); break; }
        confirmDo(t("cf.delete"), () => { db.suppliers = db.suppliers.filter((x) => x.id !== id); if (save()) { render(); toast(t("msg.deleted")); } });
        break;
      case "addCus": partyModal("cus"); break;
      case "editCus": partyModal("cus", id); break;
      case "delCus":
        if (db.sales.some((s) => s.customer === id)) { toast(t("msg.inUse"), true); break; }
        confirmDo(t("cf.delete"), () => { db.customers = db.customers.filter((x) => x.id !== id); if (save()) { render(); toast(t("msg.deleted")); } });
        break;
      case "exportSales": {
        const d = reportData();
        const rows = [["Invoice", "Date", "Customer", "Payment", "SKU", "Product", "Category", "Qty", "Unit price", "Line total", "Unit cost", "Line cost", "Sale discount", "Sale total"]];
        d.sales.slice().sort((a, b) => a.date.localeCompare(b.date)).forEach((s) => s.items.forEach((it, i) => {
          const p = prod(it.product) || {};
          rows.push([s.id, new Date(s.date).toLocaleString("en-MY"), cName(s.customer), t("pay." + s.payment), p.sku || "", p.name || "", t("cat." + (p.cat || "acc")), it.qty, it.price.toFixed(2), (it.qty * it.price).toFixed(2), it.cost.toFixed(2), (it.qty * it.cost).toFixed(2), i === 0 ? s.discount.toFixed(2) : "", i === 0 ? s.total.toFixed(2) : ""]);
        }));
        download(`za-sales-${dayKey(new Date())}.csv`, csv(rows), "text/csv;charset=utf-8");
        toast(t("msg.exported"));
        break;
      }
      case "exportStock": {
        const rows = [["SKU", "Product", "Brand", "Category", "Stock", "Reorder level", "Avg cost", "Selling price", "Stock value"]];
        db.products.forEach((p) => rows.push([p.sku, p.name, p.brand, t("cat." + p.cat), p.stock, p.reorder, p.cost.toFixed(2), p.price.toFixed(2), (Math.max(p.stock, 0) * p.cost).toFixed(2)]));
        download(`za-stock-${dayKey(new Date())}.csv`, csv(rows), "text/csv;charset=utf-8");
        toast(t("msg.exported"));
        break;
      }
      case "exportBackup":
        download(`za-gadget-house-backup-${dayKey(new Date())}.json`, JSON.stringify(db, null, 2), "application/json");
        toast(t("msg.exported"));
        break;
      case "loadSample": confirmDo(t("cf.sample"), () => { sampleData(); if (save()) { render(); toast(t("msg.sampleOk")); } }); break;
      case "clearAll": confirmDo(t("cf.clear"), () => { db = blank(); if (save()) { render(); toast(t("msg.cleared")); } }); break;
    }
  });

  $("view").addEventListener("change", (e) => {
    const el = e.target;
    if (el.dataset.act === "moveProduct") { ui.moveProduct = el.value; render(); document.getElementById("movesBar").scrollIntoView(); return; }
    if (el.dataset.range) {
      const key = el.dataset.for === "salesRange" ? "salesRange" : "reportRange";
      ui[key] = { ...ui[key], key: "custom", [el.dataset.range]: el.value };
      render();
      return;
    }
    if (el.id === "importFile" && el.files && el.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        let data = null;
        try { data = JSON.parse(reader.result); } catch (err) { data = null; }
        if (!valid(data)) { toast(t("msg.importBad"), true); return; }
        confirmDo(t("cf.import"), () => { db = data; if (save()) { render(); toast(t("msg.importOk")); } });
      };
      reader.readAsText(el.files[0]);
      el.value = "";
    }
  });

  $("view").addEventListener("submit", (e) => {
    if (e.target.id !== "storeForm") return;
    e.preventDefault();
    const fd = new FormData(e.target);
    ["name", "reg", "address", "phone", "email", "footer"].forEach((k) => { db.store[k] = (fd.get(k) || "").trim(); });
    if (save()) toast(t("msg.saved"));
  });

  let searchTimer;
  $("search").addEventListener("input", () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { if (db) $("view").innerHTML = VIEWS[view](); }, 120);
  });

  $("langToggle").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("za-lang", lang); } catch (e) { /* ignore */ }
    render();
  });

  window.addEventListener("afterprint", () => { $("printArea").innerHTML = ""; });
  window.addEventListener("hashchange", route);

  /* ======================================================
     Start
     ====================================================== */
  db = load();
  route();
  if (!db) { db = blank(); render(); welcomeModal(); }
})();
