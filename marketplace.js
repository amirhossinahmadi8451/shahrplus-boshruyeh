/* ShahrPlus moderated local classifieds */
(function () {
  "use strict";
  const styles = `
  .sp-market{margin:0 0 30px;padding:clamp(18px,3vw,28px);border:1px solid #e4dfd0;border-radius:25px;background:#fffefa;box-shadow:0 14px 38px #102f2809}
  .sp-market-head{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;margin-bottom:15px}
  .sp-market-kicker{font-size:10px;font-weight:800;letter-spacing:1.5px;color:#98783c}
  .sp-market h2{font-size:clamp(22px,3vw,29px);color:#173d30;margin:5px 0}
  .sp-market p{color:#77847d;font-size:13px;margin:0}
  .sp-market-actions{display:flex;gap:8px;flex-wrap:wrap}
  .sp-market .btn{margin:0;white-space:nowrap}
  .sp-market-tools{display:grid;grid-template-columns:1fr 190px;gap:9px;margin:16px 0 12px}
  .sp-market .field{width:100%;margin:0;background:#fff}
  .sp-market-filters{display:flex;gap:7px;overflow:auto;padding:4px 0 13px}
  .sp-market-filter{white-space:nowrap;border:1px solid #e5e5dc;border-radius:99px;background:#fff;padding:7px 13px;color:#385344;font:inherit;font-size:12px;cursor:pointer}
  .sp-market-filter.active{background:#173d30;color:white;border-color:#173d30}
  .sp-ad-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
  .sp-ad{border:1px solid #e9e6dc;border-radius:18px;padding:16px;background:#fff;min-width:0}
  .sp-ad-top{display:flex;justify-content:space-between;gap:8px;align-items:center}
  .sp-ad-type{font-size:10px;border-radius:99px;background:#edf3ec;color:#315b45;padding:5px 9px}
  .sp-ad-date{font-size:10px;color:#8a928b}
  .sp-ad h3{font-size:15px;line-height:1.8;margin:11px 0 5px;color:#203b30}
  .sp-ad-desc{font-size:12px!important;line-height:1.9!important;min-height:46px;color:#65736a!important;white-space:pre-line}
  .sp-ad-meta{display:flex;justify-content:space-between;gap:8px;align-items:center;margin:12px 0;font-size:11px;color:#6d7b71}
  .sp-ad-price{font-weight:800;color:#98783c;font-size:13px}
  .sp-ad-contact{display:flex;gap:7px;margin-top:10px}
  .sp-ad-contact a{flex:1;text-align:center;text-decoration:none;border-radius:99px;padding:9px 8px;font-size:11px;font-weight:bold;background:#edf4ed;color:#28563e}
  .sp-ad-contact a:first-child{background:#173d30;color:#fff}
  .sp-ad-contact button{flex:1;border:0;border-radius:99px;padding:9px 8px;font:inherit;font-size:11px;font-weight:800;background:#edf4ed;color:#28563e;cursor:pointer}
  .sp-ad-contact button[data-sp-delete]{background:#fff0ed;color:#9a493e}
  .sp-ad-contact button:disabled{opacity:.55;cursor:wait}
  .sp-market-note{font-size:11px!important;line-height:1.8;margin-top:13px!important}
  .sp-market-empty{grid-column:1/-1;text-align:center;border:1px dashed #d9ded5;border-radius:17px;padding:26px;color:#78847b;font-size:13px}
  .sp-ad-form{display:grid;gap:9px;margin-top:14px}
  .sp-ad-form label{font-size:12px;color:#405a4b}
  .sp-ad-form .field{display:block;margin:5px 0 0}
  .sp-ad-form textarea.field{min-height:100px;resize:vertical}
  .sp-ad-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  .sp-ad-modal{max-width:560px}
  .sp-ad-modal .modal{max-width:560px}
  .sp-ad-admin{margin:12px 0}
  .sp-ad-details{margin-top:12px;border-top:1px solid #edf0e9;padding-top:9px;color:#52645a;font-size:12px}
  .sp-ad-details summary{cursor:pointer;color:#28563e;font-weight:800;padding:5px}
  .sp-ad-detail-btn{width:100%;border:1px solid #dce6dc;border-radius:12px;background:#f7faf6;color:#234b37;padding:9px;font:inherit;font-size:11px;font-weight:800;cursor:pointer}
  @media(max-width:720px){.sp-market-head{display:block}.sp-market-actions{margin-top:13px}.sp-market-actions .btn{flex:1}.sp-market-tools{grid-template-columns:1fr}.sp-ad-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  @media(max-width:420px){.sp-ad-grid{grid-template-columns:1fr}.sp-ad-form-grid{grid-template-columns:1fr}}
  `;
  const style = document.createElement("style");
  style.textContent = styles;
  document.head.appendChild(style);

  const spotlight = document.getElementById("homeBusinesses");
  if (!spotlight || document.getElementById("localMarketplace")) return;
  spotlight.insertAdjacentHTML("afterend", `
    <section class="sp-market" id="localMarketplace" aria-labelledby="spMarketTitle">
      <div class="sp-market-head">
        <div><span class="sp-market-kicker">BOSHRUYEH LOCAL MARKET</span><h2 id="spMarketTitle">نیازمندی‌های بشرویه</h2><p>خریدوفروش، خدمات و درخواست‌های همشهری‌ها؛ ساده، محلی و قابل پیگیری.</p></div>
        <div class="sp-market-actions"><button class="btn" id="spCreateAd" type="button">＋ ثبت آگهی رایگان</button><button class="member-btn" id="spMyAds" type="button">آگهی‌های من</button></div>
      </div>
      <div class="sp-market-tools">
        <input class="field" id="spAdSearch" type="search" placeholder="مثلاً مبل، تعمیر کولر، اجاره خانه..." aria-label="جست‌وجوی آگهی">
        <select class="field" id="spAdCategory" aria-label="دسته‌بندی آگهی">
          <option value="">همه دسته‌ها</option><option>وسایل خانه</option><option>موبایل و دیجیتال</option><option>خودرو و قطعات</option><option>املاک</option><option>کار و استخدام</option><option>خدمات فنی</option><option>غذا و محصولات خانگی</option><option>پوشاک</option><option>آموزش</option><option>سایر</option>
        </select>
      </div>
      <div class="sp-market-filters" id="spAdTypeFilters">
        <button class="sp-market-filter active" data-kind="">همه آگهی‌ها</button>
        <button class="sp-market-filter" data-kind="sell">برای فروش</button>
        <button class="sp-market-filter" data-kind="service">خدمات</button>
        <button class="sp-market-filter" data-kind="wanted">خریدارم</button>
        <button class="sp-market-filter" data-kind="rent">اجاره</button>
      </div>
      <div class="sp-ad-grid" id="spAdList"><div class="sp-market-empty">در حال دریافت آگهی‌های بشرویه...</div></div>
      <p class="sp-market-note">ثبت آگهی رایگان است. هر آگهی پیش از انتشار بررسی می‌شود و پس از ۳۰ روز از ویترین عمومی خارج خواهد شد.</p>
    </section>
    <div class="modal-bg" id="spAdModal" role="dialog" aria-modal="true" aria-labelledby="spAdModalTitle">
      <div class="modal sp-ad-modal">
        <button class="close" type="button" id="spAdClose" aria-label="بستن">×</button>
        <h3 id="spAdModalTitle">ثبت آگهی در بشرویه</h3>
        <p class="muted">فقط اطلاعات ضروری را وارد کن؛ آگهی پس از بررسی منتشر می‌شود.</p>
        <form class="sp-ad-form" id="spAdForm">
          <div><label for="spAdTitle">عنوان آگهی</label><input class="field" id="spAdTitle" maxlength="90" minlength="5" required placeholder="مثلاً فروش یخچال سالم"></div>
          <div class="sp-ad-form-grid">
            <div><label for="spAdKind">نوع آگهی</label><select class="field" id="spAdKind" required><option value="sell">برای فروش</option><option value="service">ارائه خدمات</option><option value="wanted">درخواست خرید</option><option value="rent">اجاره</option></select></div>
            <div><label for="spAdCategoryInput">دسته‌بندی</label><select class="field" id="spAdCategoryInput" required><option>وسایل خانه</option><option>موبایل و دیجیتال</option><option>خودرو و قطعات</option><option>املاک</option><option>کار و استخدام</option><option>خدمات فنی</option><option>غذا و محصولات خانگی</option><option>پوشاک</option><option>آموزش</option><option>سایر</option></select></div>
          </div>
          <div><label for="spAdDescription">توضیحات</label><textarea class="field" id="spAdDescription" maxlength="1200" minlength="15" required placeholder="وضعیت کالا یا جزئیات خدمت را کوتاه و روشن بنویس..."></textarea></div>
          <div class="sp-ad-form-grid">
            <div><label for="spAdPrice">قیمت به تومان (اختیاری)</label><input class="field" id="spAdPrice" inputmode="numeric" type="text" pattern="[0-9۰-۹٠-٩]*" autocomplete="off" placeholder="مثلاً ۲۵۰۰۰۰۰"></div>
            <div><label for="spAdPhone">شماره تماس</label><input class="field" id="spAdPhone" inputmode="tel" maxlength="20" required placeholder="۰۹۱۵۱۲۳۴۵۶۷"></div>
          </div>
          <div><label for="spAdWhatsapp">شماره واتساپ (اختیاری)</label><input class="field" id="spAdWhatsapp" inputmode="tel" maxlength="20" placeholder="در صورت متفاوت بودن"></div>
          <button class="btn" id="spAdSubmit" type="submit">ارسال برای بررسی</button>
          <div class="data-status" id="spAdFormStatus" aria-live="polite">آگهی پس از تأیید مدیریت نمایش داده می‌شود.</div>
        </form>
      </div>
    </div>
  `);

  const $id = id => document.getElementById(id);
  const types = {sell:"برای فروش",service:"خدمات",wanted:"خریدارم",rent:"اجاره"};
  const statuses = {pending:"در انتظار بررسی",approved:"منتشرشده",rejected:"ردشده",archived:"بایگانی‌شده"};
  let ads = [];
  let activeKind = "";
  let myAdsMode = false;
  let editingAdId = null;

  function digits(value) {
    return String(value || "").replace(/[۰-۹٠-٩]/g, d => {
      const fa = "۰۱۲۳۴۵۶۷۸۹".indexOf(d);
      return String(fa >= 0 ? fa : "٠١٢٣٤٥٦٧٨٩".indexOf(d));
    });
  }
  function phoneHref(value) {
    const p = digits(value).replace(/[^0-9+]/g, "");
    return p.length >= 10 ? "tel:" + p : "";
  }
  function money(value) {
    return value === null || value === "" || value === undefined ? "توافقی" : Number(value).toLocaleString("fa-IR") + " تومان";
  }
  function renderAds() {
    const q = $id("spAdSearch").value.trim().toLowerCase();
    const category = $id("spAdCategory").value;
    const shown = ads.filter(ad => {
      const matchText = !q || [ad.title,ad.description,ad.category].some(v => String(v || "").toLowerCase().includes(q));
      return matchText && (!category || ad.category === category) && (!activeKind || ad.ad_type === activeKind);
    });
    $id("spAdList").innerHTML = shown.length ? shown.map(ad => {
      const phone = phoneHref(ad.contact_phone);
      const wa = digits(ad.whatsapp_phone || ad.contact_phone).replace(/[^0-9]/g, "").replace(/^0/,"98");
      const waHref = wa.length >= 10 ? "https://wa.me/" + wa : "";
      const date = new Date(ad.created_at).toLocaleDateString("fa-IR");
      return '<article class="sp-ad"><div class="sp-ad-top"><span class="sp-ad-type">' + safe(types[ad.ad_type] || "آگهی") + ' · ' + safe(ad.category) + (myAdsMode ? ' · ' + safe(statuses[ad.status] || ad.status) : '') + '</span><span class="sp-ad-date">' + safe(date) + '</span></div><h3>' + safe(ad.title) + '</h3><p class="sp-ad-desc">' + safe(ad.description) + '</p><div class="sp-ad-meta"><span>' + safe(ad.city) + '</span><strong class="sp-ad-price">' + safe(money(ad.price_toman)) + '</strong></div><div class="sp-ad-contact">' + (phone ? '<a href="' + safe(phone) + '">تماس</a>' : '') + (waHref ? '<a href="' + safe(waHref) + '" target="_blank" rel="noopener noreferrer">واتساپ</a>' : '') + '</div><details class="sp-ad-details" id="sp-ad-' + safe(ad.id) + '"><summary>جزئیات و اشتراک‌گذاری</summary><p class="sp-ad-desc">' + safe(ad.description) + '</p><button class="sp-ad-detail-btn" type="button" data-sp-share="' + safe(ad.id) + '">کپی لینک آگهی</button></details>' + (myAdsMode && ad.status === "pending" ? '<div class="sp-ad-contact"><button type="button" data-sp-edit="' + safe(ad.id) + '">ویرایش</button><button type="button" data-sp-delete="' + safe(ad.id) + '">حذف آگهی</button></div>' : '') + '</article>';
    }).join("") : '<div class="sp-market-empty">' + (myAdsMode ? "هنوز آگهی‌ای در حساب شما ثبت نشده است." : "آگهی منطبق پیدا نشد. اولین آگهی این دسته را ثبت کن.") + '</div>';
  }

  function openSharedAdFromHash() {
    const match = location.hash.match(/^#agahi-([0-9a-f-]{36})$/i);
    if (!match) return;
    const ad = ads.find(item => item.id === match[1] && item.status === "approved");
    const details = ad && $id("sp-ad-" + ad.id);
    if (details) { details.open = true; details.scrollIntoView({behavior:"smooth",block:"center"}); }
  }
  window.addEventListener("hashchange",openSharedAdFromHash);

  async function loadAds(own = false) {
    $id("spAdList").innerHTML = '<div class="sp-market-empty">در حال دریافت آگهی‌ها...</div>';
    let query = client.from("marketplace_ads").select("id,title,description,category,ad_type,price_toman,city,contact_phone,whatsapp_phone,status,created_at,expires_at").order("created_at",{ascending:false});
    if (own) {
      const {data,error} = await client.auth.getUser();
      if (error || !data.user) { openMemberAuth(); $id("spAdList").innerHTML = '<div class="sp-market-empty">برای دیدن آگهی‌های خودت وارد حساب شو.</div>'; return; }
      query = query.eq("owner_id",data.user.id);
    } else {
      query = query.eq("status","approved").gt("expires_at",new Date().toISOString());
    }
    const {data,error} = await query;
    if (error) {
      console.error(error);
      $id("spAdList").innerHTML = '<div class="sp-market-empty"><p>دریافت آگهی‌ها فعلاً ممکن نیست. اتصال اینترنت را بررسی کن.</p><button class="member-btn" id="spRetryAds" type="button">تلاش دوباره</button></div>';
      return;
    }
    ads = data || [];
    myAdsMode = own;
    $id("spMyAds").textContent = own ? "بازگشت به همه آگهی‌ها" : "آگهی‌های من";
    renderAds();
    openSharedAdFromHash();
  }

  $id("spAdList").addEventListener("click",async event => {
    if (event.target.closest("#spRetryAds")) loadAds(myAdsMode);
    const edit = event.target.closest("[data-sp-edit]");
    if (edit) {
      const ad = ads.find(item => item.id === edit.dataset.spEdit && item.status === "pending");
      if (ad && myAdsMode) {
        editingAdId = ad.id;
        $id("spAdTitle").value = ad.title;
        $id("spAdDescription").value = ad.description;
        $id("spAdCategoryInput").value = ad.category;
        $id("spAdKind").value = ad.ad_type;
        $id("spAdPrice").value = ad.price_toman == null ? "" : String(ad.price_toman);
        $id("spAdPhone").value = ad.contact_phone;
        $id("spAdWhatsapp").value = ad.whatsapp_phone || "";
        $id("spAdModalTitle").textContent = "ویرایش آگهی";
        $id("spAdSubmit").textContent = "ذخیره تغییرات";
        $id("spAdFormStatus").textContent = "تا پیش از تأیید مدیریت می‌توانی آگهی را ویرایش کنی.";
        $id("spAdFormStatus").style.background = "#e8f1e9";
        $id("spAdModal").style.display = "flex";
      }
      return;
    }
    const del = event.target.closest("[data-sp-delete]");
    if (del) {
      const ad = ads.find(item => item.id === del.dataset.spDelete && item.status === "pending");
      if (!ad || !myAdsMode || !confirm("این آگهی در انتظار بررسی حذف شود؟")) return;
      del.disabled = true;
      try {
        const {data:deletedAd,error} = await client.from("marketplace_ads").delete().eq("id",ad.id).eq("status","pending").select("id").maybeSingle();
        if (error) throw error;
        if (!deletedAd) throw new Error("این آگهی دیگر در وضعیت قابل حذف نیست؛ فهرست را تازه‌سازی کن.");
        await loadAds(true);
      } catch (error) {
        console.error(error);
        alert("حذف آگهی انجام نشد. اتصال را بررسی و دوباره تلاش کن.");
        del.disabled = false;
      }
      return;
    }
    const share = event.target.closest("[data-sp-share]");
    if (share) {
      const ad = ads.find(item => item.id === share.dataset.spShare);
      if (!ad || ad.status !== "approved") return;
      const url = new URL(window.location.href);
      url.hash = "agahi-" + ad.id;
      try {
        if (navigator.share) await navigator.share({title:ad.title,text:"آگهی در نیازمندی‌های بشرویه · شهرپلاس",url:url.toString()});
        else if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(url.toString()); share.textContent = "لینک کپی شد"; }
        else window.prompt("لینک آگهی را کپی کنید:",url.toString());
      } catch (error) { if (error.name !== "AbortError") window.prompt("لینک آگهی:",url.toString()); }
    }
  });

  async function openAdModal() {
    editingAdId = null;
    $id("spAdForm").reset();
    $id("spAdModalTitle").textContent = "ثبت آگهی در بشرویه";
    $id("spAdSubmit").textContent = "ارسال برای بررسی";
    try {
      const {data,error} = await client.auth.getUser();
      if (error) throw error;
      if (!data.user) { openMemberAuth(); return; }
      $id("spAdModal").style.display = "flex";
      $id("spAdFormStatus").textContent = "آگهی پس از تأیید مدیریت نمایش داده می‌شود.";
      $id("spAdFormStatus").style.background = "#e8f1e9";
    } catch (error) {
      console.error(error);
      alert("بررسی ورود ناموفق بود. اتصال اینترنت را بررسی و دوباره تلاش کن.");
    }
  }
  function closeAdModal() { $id("spAdModal").style.display = "none"; editingAdId = null; $id("spAdForm").reset(); $id("spAdModalTitle").textContent = "ثبت آگهی در بشرویه"; $id("spAdSubmit").textContent = "ارسال برای بررسی"; }

  $id("spCreateAd").addEventListener("click",openAdModal);
  $id("spMyAds").addEventListener("click",() => loadAds(!myAdsMode));
  $id("spAdClose").addEventListener("click",closeAdModal);
  $id("spAdModal").addEventListener("click",e => { if (e.target === $id("spAdModal")) closeAdModal(); });
  $id("spAdSearch").addEventListener("input",renderAds);
  $id("spAdCategory").addEventListener("change",renderAds);
  $id("spAdTypeFilters").addEventListener("click",e => {
    const button = e.target.closest("[data-kind]");
    if (!button) return;
    activeKind = button.dataset.kind;
    $id("spAdTypeFilters").querySelectorAll("button").forEach(b => b.classList.toggle("active",b === button));
    renderAds();
  });
  $id("spAdForm").addEventListener("submit",async e => {
    e.preventDefault();
    const submit = $id("spAdSubmit");
    const wasEditing = Boolean(editingAdId);
    submit.disabled = true;
    submit.textContent = "در حال ارسال...";
    try {
      const {data:auth,error:authError} = await client.auth.getUser();
      if (authError || !auth.user) throw new Error("ابتدا وارد حساب شهروندی شو.");
      const rawPrice = digits($id("spAdPrice").value).replace(/[^0-9]/g,"");
      const parsedPrice = rawPrice ? Number(rawPrice) : null;
      if (parsedPrice !== null && (!Number.isSafeInteger(parsedPrice) || parsedPrice < 0)) throw new Error("قیمت واردشده معتبر نیست.");
      const phone = digits($id("spAdPhone").value).replace(/[\s()-]/g,"");
      const whatsapp = digits($id("spAdWhatsapp").value).replace(/[\s()-]/g,"");
      if (!/^\+?[0-9]{10,15}$/.test(phone)) throw new Error("شماره تماس را با ۱۰ تا ۱۵ رقم وارد کن.");
      if (whatsapp && !/^\+?[0-9]{10,15}$/.test(whatsapp)) throw new Error("شماره واتساپ معتبر نیست.");
      const payload = {
        owner_id:auth.user.id,
        title:$id("spAdTitle").value.trim(),
        description:$id("spAdDescription").value.trim(),
        category:$id("spAdCategoryInput").value,
        ad_type:$id("spAdKind").value,
        price_toman:parsedPrice,
        contact_phone:phone,
        whatsapp_phone:whatsapp || null,
        city:"بشرویه",
        status:"pending"
      };
      let saveQuery;
      if (editingAdId) {
        const updatePayload = {...payload};
        delete updatePayload.owner_id;
        delete updatePayload.city;
        delete updatePayload.status;
        saveQuery = client.from("marketplace_ads").update(updatePayload).eq("id",editingAdId).eq("status","pending").select("id").maybeSingle();
      } else saveQuery = client.from("marketplace_ads").insert(payload);
      const {data:savedAd,error} = await saveQuery;
      if (error) throw error;
      if (wasEditing && !savedAd) throw new Error("این آگهی دیگر در وضعیت قابل ویرایش نیست؛ فهرست را تازه‌سازی کن.");
      editingAdId = null;
      $id("spAdForm").reset();
      $id("spAdFormStatus").textContent = wasEditing ? "تغییرات آگهی ذخیره شد." : "آگهی ثبت شد و برای بررسی مدیریت ارسال شد. پس از تأیید در بازار بشرویه نمایش داده می‌شود.";
      $id("spAdFormStatus").style.background = "#e8f1e9";
      closeAdModal();
      await loadAds(true);
    } catch (error) {
      console.error(error);
      $id("spAdFormStatus").textContent = (wasEditing ? "ویرایش آگهی انجام نشد: " : "ثبت آگهی انجام نشد: ") + error.message;
      $id("spAdFormStatus").style.background = "#fbe5e5";
    } finally {
      submit.disabled = false;
      submit.textContent = editingAdId ? "ذخیره تغییرات" : "ارسال برای بررسی";
    }
  });

  // Add a clear entry point to the existing daily hub.
  const dailyGrid = document.querySelector(".daily-hub-grid");
  if (dailyGrid) {
    const link = document.createElement("a");
    link.className = "daily-hub-card";
    link.href = "#localMarketplace";
    link.innerHTML = '<span class="daily-hub-icon" aria-hidden="true">▤</span><span><strong>نیازمندی‌های بشرویه</strong><span>خریدوفروش و خدمات همشهری‌ها</span></span>';
    dailyGrid.insertBefore(link,dailyGrid.children[2] || null);
    const headerNav = document.querySelector(".header-actions");
    if (headerNav && !document.getElementById("spMarketNav")) {
      const navLink = document.createElement("a");
      navLink.id = "spMarketNav"; navLink.href = "#localMarketplace"; navLink.textContent = "نیازمندی‌ها";
      headerNav.insertBefore(navLink, headerNav.querySelector(".member-btn"));
    }
  }

  // Admin review tab, integrated with the existing admin workspace.
  const tabs = document.querySelector(".tabs");
  if (tabs && !$id("spMarketplaceAdminTab")) {
    const tab = document.createElement("button");
    tab.id = "spMarketplaceAdminTab";
    tab.className = "tab";
    tab.type = "button";
    tab.textContent = "نیازمندی‌ها";
    tab.title = "بررسی و انتشار آگهی‌های محلی";
    tab.addEventListener("click",() => window.showAdminTab("marketplaceAds",tab));
    tabs.appendChild(tab);
  }
  const baseShowAdminTab = window.showAdminTab;
  if (typeof baseShowAdminTab === "function") {
    window.showAdminTab = function(tab,button) {
      if (tab !== "marketplaceAds") { window.__spAdminTab = null; return baseShowAdminTab(tab,button); }
      document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
      (button || $id("spMarketplaceAdminTab")).classList.add("active");
      renderAdminAds();
    };
  }
  const baseLoadAdminData = window.loadAdminData;
  if (typeof baseLoadAdminData === "function") {
    window.loadAdminData = async function() {
      await baseLoadAdminData();
      if (typeof adminUser !== "undefined" && adminUser && window.__spAdminTab === "marketplaceAds") await renderAdminAds();
    };
  }
  async function renderAdminAds() {
    window.__spAdminTab = "marketplaceAds";
    const host = $id("adminContent");
    host.innerHTML = '<div class="empty">در حال دریافت آگهی‌ها...</div>';
    const {data,error} = await client.from("marketplace_ads").select("*").order("created_at",{ascending:false});
    if (error) { host.innerHTML = '<div class="empty">دریافت آگهی‌ها ناموفق بود: ' + safe(error.message) + '</div>'; return; }
    const pending = data || [];
    if (!pending.length) { host.innerHTML = '<div class="empty">هنوز آگهی‌ای ثبت نشده است.</div>'; return; }
    host.innerHTML = pending.map(ad => '<article class="admin-item sp-ad-admin"><h3>' + safe(ad.title) + '</h3><p>نوع: ' + safe(types[ad.ad_type] || ad.ad_type) + ' · دسته: ' + safe(ad.category) + ' · وضعیت: ' + safe(statuses[ad.status] || ad.status) + '</p><p>' + safe(ad.description) + '</p><p>قیمت: ' + safe(money(ad.price_toman)) + ' · شهر: ' + safe(ad.city) + '</p><p>تماس: ' + safe(ad.contact_phone) + ' · واتساپ: ' + safe(ad.whatsapp_phone || "ثبت نشده") + '</p><p>تاریخ: ' + safe(new Date(ad.created_at).toLocaleString("fa-IR")) + '</p><div class="actions">' + (ad.status === "pending" ? '<button class="approve" data-sp-ad-id="' + safe(ad.id) + '" data-sp-ad-status="approved">تأیید و انتشار</button><button class="reject" data-sp-ad-id="' + safe(ad.id) + '" data-sp-ad-status="rejected">رد آگهی</button>' : ad.status === "approved" ? '<button class="reject" data-sp-ad-id="' + safe(ad.id) + '" data-sp-ad-status="archived">خروج از انتشار</button>' : '<button class="approve" data-sp-ad-id="' + safe(ad.id) + '" data-sp-ad-status="approved">انتشار مجدد</button>') + '</div></article>').join("");
  }
  $id("adminContent").addEventListener("click",async e => {
    const button = e.target.closest("[data-sp-ad-id]");
    if (!button) return;
    const id = button.dataset.spAdId;
    const status = button.dataset.spAdStatus;
    if (!id || !["approved","rejected","archived"].includes(status)) return;
    if (!confirm(status === "approved" ? "این آگهی منتشر شود؟" : status === "rejected" ? "این آگهی رد شود؟" : "این آگهی از انتشار خارج شود؟")) return;
    button.disabled = true;
    try {
      const {error} = await client.from("marketplace_ads").update({status}).eq("id",id);
      if (error) throw error;
      await renderAdminAds();
    } catch (error) {
      console.error("Marketplace moderation failed:",error);
      alert("ثبت تغییر انجام نشد. اتصال را بررسی کن و دوباره تلاش کن.\n" + (error.message || "خطای نامشخص"));
      button.disabled = false;
    }
  });

  loadAds(false);
})();
