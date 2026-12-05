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
  .sp-market-tools{display:grid;grid-template-columns:minmax(0,1fr) 190px 160px;gap:9px;margin:16px 0 12px}
  .sp-market-quick{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin:0 0 8px}
  .sp-market-quick-label{font-size:10px;color:#829087}
  .sp-market-quick button{border:1px solid #e5e5dc;border-radius:99px;background:#f8f8f3;color:#45604f;padding:6px 11px;font:inherit;font-size:11px;cursor:pointer}
  .sp-market-quick button:hover{border-color:#c9b47f;background:#f6f1e4}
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
  .sp-safety{margin-top:14px;padding:13px 15px;border:1px solid #eadfc5;border-radius:15px;background:#fbf7ed;color:#62543a;font-size:12px;line-height:1.9}
  .sp-safety summary{cursor:pointer;font-weight:800;color:#765c2c}
  .sp-safety ul{margin:9px 0;padding-right:20px}
  .sp-safety p{font-size:11px!important;color:#76694f!important;margin:8px 0}
  .sp-safety a{color:#315b45;font-size:11px}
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
        <select class="field" id="spAdSort" aria-label="مرتب‌سازی آگهی‌ها"><option value="newest">جدیدترین</option><option value="price-low">ارزان‌ترین</option><option value="price-high">گران‌ترین</option></select>
      </div>
      <div class="sp-market-quick" aria-label="جست‌وجوهای سریع"><span class="sp-market-quick-label">جست‌وجوی سریع:</span><button type="button" data-sp-query="تعمیر کولر">تعمیر کولر</button><button type="button" data-sp-query="محصولات خانگی">محصولات خانگی</button><button type="button" data-sp-query="اجاره خانه">اجاره خانه</button><button type="button" data-sp-query="استخدام">استخدام</button></div>
      <div class="sp-market-filters" id="spAdTypeFilters">
        <button class="sp-market-filter active" data-kind="">همه آگهی‌ها</button>
        <button class="sp-market-filter" data-kind="sell">برای فروش</button>
        <button class="sp-market-filter" data-kind="service">خدمات</button>
        <button class="sp-market-filter" data-kind="wanted">خریدارم</button>
        <button class="sp-market-filter" data-kind="rent">اجاره</button>
      </div>
      <div class="sp-ad-grid" id="spAdList"><div class="sp-market-empty">در حال دریافت آگهی‌های بشرویه...</div></div>
      <details class="sp-safety" id="spSafetyTips">
        <summary>نکات مهم برای معامله امن</summary>
        <ul>
          <li>پیش از دیدن کالا و بررسی آن، بیعانه یا پیش‌پرداخت واریز نکن.</li>
          <li>کد پیامکی، رمز پویا، تصویر کارت بانکی یا مدارک هویتی را برای افراد ناشناس نفرست.</li>
          <li>رسید ارسالی طرف مقابل کافی نیست؛ واریز وجه را در حساب بانکی خودت بررسی کن.</li>
          <li>تا حد امکان معامله را حضوری و در محل امن انجام بده.</li>
        </ul>
        <p>شهرپلاس واسطه پرداخت یا ضامن معامله نیست؛ پیش از هر پرداخت، هویت طرف مقابل و کالا را بررسی کن.</p>
        <a href="https://www.tasnimnews.ir/fa/news/1405/02/06/3575356/" target="_blank" rel="noopener noreferrer">منبع: هشدار پلیس فتا درباره کلاهبرداری بیعانه</a>
      </details>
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
  let pendingAfterLogin = null;

  // Called by the member sign-in flow only after its account panel is ready.
  // Return the citizen to the marketplace, then resume the exact action requested.
  window.__shahrplusResumeMarketplaceAction = async function () {
    if (!pendingAfterLogin) return;
    const action = pendingAfterLogin;
    pendingAfterLogin = null;
    const publicSite = document.getElementById("publicSite");
    const memberPanel = document.getElementById("memberPanel");
    const sellerPanel = document.getElementById("sellerPanel");
    if (publicSite) publicSite.style.display = "block";
    if (memberPanel) memberPanel.style.display = "none";
    if (sellerPanel) sellerPanel.style.display = "none";
    if (action === "myAds") await loadAds(true);
    if (action === "createAd") await openAdModal();
  };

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
  function normalizeSearch(value) {
    return String(value || "").toLocaleLowerCase("fa-IR")
      .replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/[\u064B-\u065F\u0670]/g,"")
      .replace(/[\u200c\u200f\u200e]/g," ").replace(/\s+/g," ").trim();
  }
  function renderAds() {
    const q = normalizeSearch($id("spAdSearch").value);
    const terms = q.split(" ").filter(Boolean);
    const category = $id("spAdCategory").value;
    const shown = ads.filter(ad => {
      const searchable = normalizeSearch([ad.title,ad.description,ad.category,ad.city].join(" "));
      const matchText = !terms.length || terms.every(term => searchable.includes(term));
      return matchText && (!category || ad.category === category) && (!activeKind || ad.ad_type === activeKind);
    }).sort((a,b) => {
      const mode = $id("spAdSort").value;
      if (mode === "price-low" || mode === "price-high") {
        const ap = a.price_toman == null ? Number.POSITIVE_INFINITY : Number(a.price_toman);
        const bp = b.price_toman == null ? Number.POSITIVE_INFINITY : Number(b.price_toman);
        if (ap !== bp) {
          if (!Number.isFinite(ap)) return 1;
          if (!Number.isFinite(bp)) return -1;
          return mode === "price-low" ? ap-bp : bp-ap;
        }
      }
      return new Date(b.created_at)-new Date(a.created_at);
    });
    $id("spAdList").innerHTML = shown.length ? shown.map(ad => {
      const phone = phoneHref(ad.contact_phone);
      const wa = digits(ad.whatsapp_phone || ad.contact_phone).replace(/[^0-9]/g, "").replace(/^0/,"98");
      const waHref = wa.length >= 10 ? "https://wa.me/" + wa : "";
      const date = new Date(ad.created_at).toLocaleDateString("fa-IR");
      return '<article class="sp-ad"><div class="sp-ad-top"><span class="sp-ad-type">' + safe(types[ad.ad_type] || "آگهی") + ' · ' + safe(ad.category) + (myAdsMode ? ' · ' + safe(statuses[ad.status] || ad.status) : '') + '</span><span class="sp-ad-date">' + safe(date) + '</span></div><h3>' + safe(ad.title) + '</h3><p class="sp-ad-desc">' + safe(ad.description) + '</p><div class="sp-ad-meta"><span>' + safe(ad.city) + '</span><strong class="sp-ad-price">' + safe(money(ad.price_toman)) + '</strong></div><div class="sp-ad-contact">' + (phone ? '<a href="' + safe(phone) + '">تماس</a>' : '') + (waHref ? '<a href="' + safe(waHref) + '" target="_blank" rel="noopener noreferrer">واتساپ</a>' : '') + (ad.status === "approved" ? '<button class="sp-ad-share-btn" type="button" data-sp-share="' + safe(ad.id) + '" aria-label="اشتراک‌گذاری آگهی ' + safe(ad.title) + '">اشتراک‌گذاری</button>' : '') + '</div><details class="sp-ad-details" id="sp-ad-' + safe(ad.id) + '"><summary>مشاهده جزئیات بیشتر</summary><p class="sp-ad-desc">' + safe(ad.description) + '</p></details>' + (myAdsMode && ad.status === "pending" ? '<div class="sp-ad-contact"><button type="button" data-sp-edit="' + safe(ad.id) + '">ویرایش</button><button type="button" data-sp-delete="' + safe(ad.id) + '">حذف آگهی</button></div>' : '') + '</article>';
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
      if (error || !data.user) { pendingAfterLogin = "myAds"; openMemberAuth(); $id("spAdList").innerHTML = '<div class="sp-market-empty">بعد از ورود، آگهی‌های خودت به‌صورت خودکار نمایش داده می‌شوند.</div>'; return; }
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
      const url = new URL(window.location.pathname || "/", window.location.origin);
      url.hash = "agahi-" + ad.id;
      try {
        const shareText = ad.title + " | " + money(ad.price_toman) + " · نیازمندی‌های بشرویه در شهرپلاس";
        if (navigator.share) await navigator.share({title:ad.title,text:shareText,url:url.toString()});
        else if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(url.toString());
          share.textContent = "لینک کپی شد ✓";
          share.disabled = true;
          window.setTimeout(() => { if (share.isConnected) { share.textContent = "اشتراک‌گذاری"; share.disabled = false; } }, 2200);
        } else window.prompt("لینک آگهی را کپی کنید:",url.toString());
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
      if (!data.user) { pendingAfterLogin = "createAd"; openMemberAuth(); return; }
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
  $id("spAdSort").addEventListener("change",renderAds);
  document.querySelector(".sp-market-quick").addEventListener("click",event => {
    const button = event.target.closest("[data-sp-query]");
    if (!button) return;
    $id("spAdSearch").value = button.dataset.spQuery;
    $id("spAdSearch").focus();
    renderAds();
  });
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
      const {data:ownedStore,error:storeError} = await client.from("stores")
        .select("id").eq("owner_id",auth.user.id).eq("status","approved").maybeSingle();
      if (storeError) throw storeError;
      const payload = {
        owner_id:auth.user.id,
        store_id:ownedStore ? ownedStore.id : null,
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


/* Community newsroom: citizen submissions with admin-only publishing. */
(function () {
  "use strict";
  const root = document.getElementById("localNews");
  if (!root || document.getElementById("communityReports")) return;
  const css = document.createElement("style");
  css.textContent = `
    .sp-community{margin:0 0 28px;padding:clamp(17px,3vw,25px);border:1px solid #dfe7dd;border-radius:23px;background:#f9fbf7}
    .sp-community-head{display:flex;align-items:flex-start;justify-content:space-between;gap:14px;flex-wrap:wrap}
    .sp-community-kicker{font-size:10px;font-weight:800;letter-spacing:1.4px;color:#98783c}
    .sp-community h2{margin:5px 0;color:#173d30;font-size:clamp(21px,3vw,27px)}
    .sp-community p{margin:0;color:#718076;font-size:12px}
    .sp-community-actions{display:flex;gap:8px;flex-wrap:wrap}
    .sp-community-actions button{margin:0}
    .sp-community-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-top:16px}
    .sp-community-item{padding:14px;border:1px solid #e4e9e0;border-radius:16px;background:white;min-width:0}
    .sp-community-item h3{margin:8px 0 5px;font-size:14px;color:#203d30}
    .sp-community-photo{display:block;width:100%;max-height:230px;object-fit:cover;border-radius:12px;margin:10px 0;background:#f1f4ef}
    .sp-community-item p{font-size:12px;line-height:1.9;white-space:pre-line;color:#637268}
    .sp-community-meta{display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;color:#879087;font-size:10px}
    .sp-community-tag{padding:3px 8px;border-radius:99px;background:#edf4ec;color:#315b45}
    .sp-community-item a{display:inline-block;margin-top:8px;color:#286044;font-size:11px;font-weight:bold}
    .sp-community-empty{grid-column:1/-1;padding:22px;text-align:center;border:1px dashed #d8e0d5;border-radius:15px;color:#7b887e;font-size:12px;background:#fff}
    .sp-community-form{margin-top:15px;padding:15px;border:1px solid #e3e9df;border-radius:16px;background:#fff}
    .sp-community-form[hidden]{display:none}
    .sp-community-form label{display:block;margin:8px 0 4px;color:#425c4c;font-size:12px}
    .sp-community-form input,.sp-community-form select,.sp-community-form textarea{width:100%;padding:11px;border:1px solid #dce5dc;border-radius:11px;background:#fff;font:inherit;font-size:13px}
    .sp-community-form textarea{min-height:105px;resize:vertical}
    .sp-community-form input[type=file]{padding:9px;background:#f8faf7}
    .sp-community-preview{display:block;max-width:100%;max-height:220px;object-fit:contain;margin:9px 0;border-radius:12px}
    .sp-community-preview[hidden]{display:none}
    .sp-community-form .sp-community-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .sp-community-note{margin-top:10px!important;font-size:11px!important;line-height:1.9}
    .sp-community-status{margin-top:10px!important;padding:9px 11px;border-radius:10px;background:#edf4ec;color:#315b45;min-height:0}
    .sp-community-admin{margin:12px 0;padding:15px;border:1px solid #e5e8e1;border-radius:14px;background:#fff}
    .sp-community-admin .actions{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
    .sp-community-admin button{border:0;border-radius:10px;padding:8px 12px;font:inherit;font-size:11px;cursor:pointer}
    .sp-community-admin button:disabled{opacity:.5}
    @media(max-width:560px){.sp-community-list{grid-template-columns:1fr}.sp-community-form .sp-community-grid{grid-template-columns:1fr}}
  `;
  document.head.appendChild(css);
  root.insertAdjacentHTML("afterend", `
    <section class="sp-community" id="communityReports" aria-labelledby="spCommunityTitle">
      <div class="sp-community-head">
        <div><span class="sp-community-kicker">CITIZEN NEWSROOM</span><h2 id="spCommunityTitle">صدای مردم بشرویه</h2><p>خبر، اطلاعیه یا مسئله‌ای در شهر دیدی؟ برای بررسی به تحریریه شهرپلاس بفرست.</p></div>
        <div class="sp-community-actions">
          <button class="btn" id="spCommunityOpenForm" type="button">＋ ارسال گزارش</button>
          <button class="member-btn" id="spCommunityMine" type="button">گزارش‌های من</button>
        </div>
      </div>
      <div class="sp-community-form" id="spCommunityFormWrap" hidden>
        <form id="spCommunityForm">
          <label for="spCommunityTitleInput">عنوان گزارش</label>
          <input id="spCommunityTitleInput" maxlength="120" minlength="8" required placeholder="مثلاً قطعی آب در یکی از محله‌های بشرویه">
          <div class="sp-community-grid">
            <div><label for="spCommunityCategory">دسته‌بندی</label><select id="spCommunityCategory" required>
              <option value="خبر محلی">خبر محلی</option><option value="اطلاعیه">اطلاعیه</option><option value="گزارش مردمی">گزارش مردمی</option><option value="مشکلات شهری">مشکلات شهری</option><option value="فرهنگ و رویداد">فرهنگ و رویداد</option><option value="هواشناسی و محیط‌زیست">هواشناسی و محیط‌زیست</option><option value="سایر">سایر</option>
            </select></div>
            <div><label for="spCommunityPhone">شماره تماس (اختیاری)</label><input id="spCommunityPhone" type="tel" inputmode="tel" maxlength="16" placeholder="برای پیگیری تحریریه"></div>
          </div>
          <label for="spCommunitySummary">شرح گزارش</label>
          <textarea id="spCommunitySummary" minlength="20" maxlength="1800" required placeholder="چه اتفاقی افتاده؟ کجا و چه زمانی؟ لطفاً تا جای ممکن دقیق و بی‌طرفانه بنویس."></textarea>
          <label for="spCommunitySource">لینک منبع یا اطلاعیه (اختیاری)</label>
          <input id="spCommunitySource" type="url" maxlength="500" placeholder="https://...">
          <label for="spCommunityPhoto">عکس گزارش (اختیاری، حداکثر ۵ مگابایت)</label>
          <input id="spCommunityPhoto" type="file" accept="image/jpeg,image/png,image/webp">
          <img id="spCommunityPhotoPreview" class="sp-community-preview" alt="پیش‌نمایش عکس گزارش" hidden>
          <button class="btn" id="spCommunitySubmit" type="submit">ارسال برای بررسی</button>
          <p class="sp-community-note">گزارش شما ابتدا خصوصی و در انتظار بررسی می‌ماند. فقط پس از تأیید تحریریه منتشر می‌شود. از ارسال اطلاعات خصوصی، اتهام اثبات‌نشده یا تصویر و مشخصات افراد بدون رضایت خودداری کنید.</p>
          <p class="sp-community-status" id="spCommunityFormStatus" role="status" aria-live="polite"></p>
        </form>
      </div>
      <div class="sp-community-list" id="spCommunityList"><div class="sp-community-empty">در حال دریافت گزارش‌های تأییدشده...</div></div>
      <p class="sp-community-note" id="spCommunityFoot">گزارش‌های این بخش پس از بررسی منتشر می‌شوند؛ شهرپلاس جایگزین مراجع رسمی و امدادی نیست.</p>
    </section>
  `);

  const byId = id => document.getElementById(id);
  const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const digits = value => String(value || "").replace(/[۰-۹٠-٩]/g, c => "۰۱۲۳۴۵۶۷۸۹".indexOf(c) >= 0 ? String("۰۱۲۳۴۵۶۷۸۹".indexOf(c)) : String("٠١٢٣٤٥٦٧٨٩".indexOf(c)));
  const dateText = value => new Date(value).toLocaleDateString("fa-IR",{timeZone:"Asia/Tehran"});
  const statuses = {pending:"در انتظار بررسی",approved:"منتشرشده",rejected:"ردشده",archived:"بایگانی‌شده"};
  let mineMode = false;
  let communityPhotoPreviewUrl = null;

  async function withCommunityPhotoUrls(reports) {
    const rows = reports || [];
    if (!rows.length) return rows;
    const paths = rows.map(report => report.id + "/photo");
    const {data,error} = await client.storage.from("community-report-photos").createSignedUrls(paths,600);
    if (error) {
      console.warn("Community report photo URLs unavailable:",error);
      return rows;
    }
    const urls = new Map((data || []).filter(item => item.signedUrl).map(item => [item.path,item.signedUrl]));
    return rows.map(report => ({...report,photo_url:urls.get(report.id + "/photo") || null}));
  }

  byId("spCommunityPhoto").addEventListener("change",() => {
    const file = byId("spCommunityPhoto").files?.[0] || null;
    const preview = byId("spCommunityPhotoPreview");
    if (communityPhotoPreviewUrl) URL.revokeObjectURL(communityPhotoPreviewUrl);
    communityPhotoPreviewUrl = null;
    preview.hidden = true;
    preview.removeAttribute("src");
    if (!file) return;
    if (!["image/jpeg","image/png","image/webp"].includes(file.type) || file.size > 5 * 1024 * 1024) {
      byId("spCommunityPhoto").value = "";
      byId("spCommunityFormStatus").textContent = "فقط عکس JPG، PNG یا WebP تا حجم ۵ مگابایت پذیرفته می‌شود.";
      return;
    }
    communityPhotoPreviewUrl = URL.createObjectURL(file);
    preview.src = communityPhotoPreviewUrl;
    preview.hidden = false;
  });

  async function loadCommunityReports(own) {
    const host = byId("spCommunityList");
    host.innerHTML = '<div class="sp-community-empty">در حال دریافت گزارش‌ها...</div>';
    let query = client.from("community_reports")
      .select("id,title,summary,category,source_url,city,status,created_at,user_id")
      .order("created_at",{ascending:false}).limit(own ? 30 : 6);
    if (own) {
      const {data:userData,error:userError} = await client.auth.getUser();
      if (userError || !userData.user) {
        host.innerHTML = '<div class="sp-community-empty">برای مشاهده گزارش‌های خودت وارد حساب شهرپلاس شو.</div>';
        if (typeof window.openMemberAuth === "function") window.openMemberAuth();
        return;
      }
      query = query.eq("user_id",userData.user.id);
    } else {
      query = query.eq("status","approved");
    }
    const {data,error} = await query;
    if (error) {
      console.error("Community reports load failed:",error);
      host.innerHTML = '<div class="sp-community-empty">دریافت گزارش‌ها ممکن نشد. اتصال را بررسی و دوباره تلاش کن.</div>';
      return;
    }
    if (!data || !data.length) {
      host.innerHTML = '<div class="sp-community-empty">' + (own ? "هنوز گزارشی ثبت نکرده‌ای." : "هنوز گزارشی برای انتشار تأیید نشده است؛ اولین گزارش محلی را تو بفرست.") + '</div>';
      return;
    }
    const reportsWithPhotos = await withCommunityPhotoUrls(data);
    host.innerHTML = reportsWithPhotos.map(report => `
      <article class="sp-community-item">
        <div class="sp-community-meta"><span class="sp-community-tag">${escapeHtml(report.category)}</span><span>${escapeHtml(dateText(report.created_at))}</span></div>
        <h3>${escapeHtml(report.title)}</h3>
        ${report.photo_url ? '<img class="sp-community-photo" src="' + escapeHtml(report.photo_url) + '" alt="عکس گزارش: ' + escapeHtml(report.title) + '" loading="lazy">' : ""}
        <p>${escapeHtml(report.summary)}</p>
        <div class="sp-community-meta"><span>${escapeHtml(report.city)}</span>${own ? "<strong>" + escapeHtml(statuses[report.status] || report.status) + "</strong>" : ""}</div>
        ${report.source_url ? '<a href="' + escapeHtml(report.source_url) + '" target="_blank" rel="noopener noreferrer">مشاهده منبع گزارش ←</a>' : ""}
      </article>
    `).join("");
  }

  byId("spCommunityOpenForm").addEventListener("click",async () => {
    const {data,error} = await client.auth.getUser();
    if (error || !data.user) {
      if (typeof window.openMemberAuth === "function") window.openMemberAuth();
      byId("spCommunityFormStatus").textContent = "برای ارسال گزارش ابتدا وارد حساب شهروندی شو؛ سپس دوباره دکمه ارسال گزارش را بزن.";
      return;
    }
    byId("spCommunityFormWrap").hidden = !byId("spCommunityFormWrap").hidden;
    if (!byId("spCommunityFormWrap").hidden) byId("spCommunityTitleInput").focus();
  });

  byId("spCommunityMine").addEventListener("click",async () => {
    mineMode = !mineMode;
    byId("spCommunityMine").textContent = mineMode ? "گزارش‌های منتشرشده" : "گزارش‌های من";
    byId("spCommunityTitle").textContent = mineMode ? "پیگیری گزارش‌های من" : "صدای مردم بشرویه";
    await loadCommunityReports(mineMode);
  });

  byId("spCommunityForm").addEventListener("submit",async event => {
    event.preventDefault();
    const button = byId("spCommunitySubmit");
    const status = byId("spCommunityFormStatus");
    const {data:userData,error:userError} = await client.auth.getUser();
    if (userError || !userData.user) {
      status.textContent = "نشست حساب کاربری پیدا نشد؛ دوباره وارد شو.";
      if (typeof window.openMemberAuth === "function") window.openMemberAuth();
      return;
    }
    const title = byId("spCommunityTitleInput").value.trim();
    const summary = byId("spCommunitySummary").value.trim();
    const photoFile = byId("spCommunityPhoto").files?.[0] || null;
    if (photoFile && (!["image/jpeg","image/png","image/webp"].includes(photoFile.type) || photoFile.size > 5 * 1024 * 1024)) {
      status.textContent = "فقط عکس JPG، PNG یا WebP تا حجم ۵ مگابایت پذیرفته می‌شود.";
      return;
    }
    const rawUrl = byId("spCommunitySource").value.trim();
    const phone = digits(byId("spCommunityPhone").value).replace(/[\s()-]/g,"");
    let sourceUrl = null;
    if (rawUrl) {
      try {
        const parsed = new URL(rawUrl);
        if (!["http:","https:"].includes(parsed.protocol)) throw new Error("bad protocol");
        sourceUrl = parsed.href;
      } catch (_) {
        status.textContent = "لینک منبع معتبر نیست؛ باید با https:// یا http:// شروع شود.";
        return;
      }
    }
    if (phone && !/^\+?[0-9]{10,15}$/.test(phone)) {
      status.textContent = "شماره تماس را با ۱۰ تا ۱۵ رقم وارد کن.";
      return;
    }
    button.disabled = true;
    status.textContent = "در حال ارسال امن گزارش...";
    const {data:createdReport,error} = await client.from("community_reports").insert({
      user_id:userData.user.id,
      title,
      summary,
      category:byId("spCommunityCategory").value,
      source_url:sourceUrl,
      contact_phone:phone || null,
      city:"بشرویه",
      status:"pending"
    }).select("id").single();
    if (error) {
      button.disabled = false;
      console.error("Community report submission failed:",error);
      status.textContent = "ارسال انجام نشد. اطلاعات را بررسی کن و دوباره تلاش کن.";
      return;
    }
    let photoWarning = "";
    if (photoFile) {
      const {error:photoError} = await client.storage.from("community-report-photos").upload(createdReport.id + "/photo",photoFile,{
        cacheControl:"600",contentType:photoFile.type,upsert:false
      });
      if (photoError) {
        console.error("Community report photo upload failed:",photoError);
        photoWarning = " متن گزارش ثبت شد، اما عکس بارگذاری نشد؛ می‌توانی بعداً گزارش دیگری با عکس بفرستی.";
      }
    }
    button.disabled = false;
    byId("spCommunityForm").reset();
    if (communityPhotoPreviewUrl) URL.revokeObjectURL(communityPhotoPreviewUrl);
    communityPhotoPreviewUrl = null;
    byId("spCommunityPhotoPreview").hidden = true;
    byId("spCommunityPhotoPreview").removeAttribute("src");
    status.textContent = "گزارش ثبت شد و در انتظار بررسی تحریریه است." + photoWarning + " از بخش «گزارش‌های من» می‌توانی وضعیتش را ببینی.";
    mineMode = true;
    byId("spCommunityMine").textContent = "گزارش‌های منتشرشده";
    byId("spCommunityTitle").textContent = "پیگیری گزارش‌های من";
    await loadCommunityReports(true);
  });

  // Add an unobtrusive shortcut to the daily hub.
  const dailyGrid = document.querySelector(".daily-hub-grid");
  if (dailyGrid && !document.getElementById("spCommunityShortcut")) {
    const link = document.createElement("a");
    link.id = "spCommunityShortcut";
    link.className = "daily-hub-card";
    link.href = "#communityReports";
    link.innerHTML = '<span class="daily-hub-icon" aria-hidden="true">✎</span><span><strong>صدای مردم</strong><span>ارسال خبر و گزارش محلی</span></span>';
    dailyGrid.appendChild(link);
  }

  // Admin-only moderation tab; publishing remains explicit.
  const adminTabs = document.querySelector(".tabs");
  if (adminTabs && !document.getElementById("spCommunityAdminTab")) {
    const tab = document.createElement("button");
    tab.id = "spCommunityAdminTab";
    tab.className = "tab";
    tab.type = "button";
    tab.textContent = "گزارش‌های مردمی";
    tab.addEventListener("click",() => window.showAdminTab("communityReports",tab));
    adminTabs.appendChild(tab);
  }

  async function renderCommunityAdmin() {
    const host = byId("adminContent");
    host.innerHTML = '<div class="empty">در حال دریافت گزارش‌های مردمی...</div>';
    const {data,error} = await client.from("community_reports")
      .select("id,user_id,title,summary,category,source_url,contact_phone,city,status,created_at")
      .order("created_at",{ascending:false}).limit(100);
    if (error) {
      console.error("Community moderation load failed:",error);
      host.innerHTML = '<div class="empty">دریافت گزارش‌ها ناموفق بود؛ دسترسی مدیر و اتصال را بررسی کن.</div>';
      return;
    }
    if (!data || !data.length) {
      host.innerHTML = '<div class="empty">هنوز گزارشی ارسال نشده است.</div>';
      return;
    }
    const reportsWithPhotos = await withCommunityPhotoUrls(data);
    host.innerHTML = reportsWithPhotos.map(report => `
      <article class="sp-community-admin">
        <div class="sp-community-meta"><span class="sp-community-tag">${escapeHtml(report.category)}</span><strong>${escapeHtml(statuses[report.status] || report.status)}</strong><span>${escapeHtml(dateText(report.created_at))}</span></div>
        <h3>${escapeHtml(report.title)}</h3>
        ${report.photo_url ? '<img class="sp-community-photo" src="' + escapeHtml(report.photo_url) + '" alt="عکس گزارش: ' + escapeHtml(report.title) + '" loading="lazy">' : ""}
        <p>${escapeHtml(report.summary)}</p>
        <p>شهر: ${escapeHtml(report.city)} · تماس پیگیری: ${escapeHtml(report.contact_phone || "ثبت نشده")}</p>
        ${report.source_url ? '<p><a href="' + escapeHtml(report.source_url) + '" target="_blank" rel="noopener noreferrer">بازکردن منبع گزارش</a></p>' : ""}
        <div class="actions">
          ${report.status !== "approved" ? '<button class="approve" data-sp-community-id="' + escapeHtml(report.id) + '" data-sp-community-status="approved">تأیید و انتشار</button>' : ""}
          ${report.status !== "rejected" ? '<button class="reject" data-sp-community-id="' + escapeHtml(report.id) + '" data-sp-community-status="rejected">رد گزارش</button>' : ""}
          ${report.status !== "archived" ? '<button data-sp-community-id="' + escapeHtml(report.id) + '" data-sp-community-status="archived">بایگانی</button>' : ""}
        </div>
      </article>
    `).join("");
  }

  const baseShowAdminTab = window.showAdminTab;
  if (typeof baseShowAdminTab === "function") {
    window.showAdminTab = function(tab,button) {
      if (tab !== "communityReports") return baseShowAdminTab.apply(this,arguments);
      document.querySelectorAll(".tab").forEach(item => item.classList.remove("active"));
      if (button) button.classList.add("active");
      renderCommunityAdmin();
    };
  }

  byId("adminContent").addEventListener("click",async event => {
    const button = event.target.closest("[data-sp-community-id]");
    if (!button) return;
    const id = button.dataset.spCommunityId;
    const status = button.dataset.spCommunityStatus;
    if (!id || !["approved","rejected","archived"].includes(status)) return;
    const prompt = status === "approved" ? "این گزارش پس از بررسی منتشر شود؟" : status === "rejected" ? "این گزارش رد شود؟" : "این گزارش بایگانی شود؟";
    if (!confirm(prompt)) return;
    button.disabled = true;
    const {data:userData,error:userError} = await client.auth.getUser();
    if (userError || !userData.user) {
      button.disabled = false;
      alert("نشست مدیر معتبر نیست؛ دوباره وارد پنل مدیریت شو.");
      return;
    }
    const {error} = await client.from("community_reports").update({
      status,
      reviewed_at:new Date().toISOString(),
      reviewed_by:userData.user.id
    }).eq("id",id);
    if (error) {
      console.error("Community moderation update failed:",error);
      button.disabled = false;
      alert("تغییر وضعیت انجام نشد. مجوز مدیر و اتصال را بررسی کن.");
      return;
    }
    await renderCommunityAdmin();
    if (status === "approved" && !mineMode) await loadCommunityReports(false);
  });

  loadCommunityReports(false);
})();
