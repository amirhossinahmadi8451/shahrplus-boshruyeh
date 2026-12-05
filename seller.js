// ShahrPlus seller onboarding module
(function () {
  const $ = (id) => document.getElementById(id);
  let applications = [];
  let storeProducts = [];
  let authMode = "signup";

  const header = document.querySelector(".header-actions");
  if (header && !$("openSellerRegistration")) {
    const button = document.createElement("button");
    button.id = "openSellerRegistration";
    button.className = "member-btn";
    button.textContent = "معرفی کسب‌وکار";
    button.setAttribute("aria-label", "ثبت رایگان معرفی کسب‌وکار در شهرپلاس");
    button.addEventListener("click", openModal);
    header.insertBefore(button, header.firstChild);
  }

  const modal = document.createElement("div");
  modal.className = "modal-bg";
  modal.id = "sellerRegistrationModal";
  modal.innerHTML = [
    '<div class="modal">',
    '<button class="close" type="button" id="sellerClose">×</button>',
    '<h3 id="sellerHeading">معرفی کسب‌وکار در شهرپلاس</h3>',
    '<p class="muted" id="sellerIntro">محصول یا خدماتت را به مردم بشرویه معرفی کن؛ حتی اگر مغازه نداری. ثبت درخواست معرفی اولیه رایگان است.</p>',
    '<p class="muted">برای پیگیری درخواست، یک حساب ساده با ایمیل و رمز عبور می‌سازی؛ نام شخصی جداگانه لازم نیست.</p>',
    '<label for="sellerAccountEmail">ایمیل حساب</label><input class="field" id="sellerAccountEmail" type="email" autocomplete="email" placeholder="ایمیل">',
    '<label for="sellerAccountPassword">رمز عبور</label><input class="field" id="sellerAccountPassword" type="password" placeholder="حداقل ۶ کاراکتر">',
    '<div class="notice" style="margin-top:14px">',
    '<h4>معرفی کسب‌وکار</h4><p class="muted">فقط اطلاعات ضروری را وارد کن. داشتن مغازه یا وب‌سایت لازم نیست؛ صفحه اینستاگرام و عکس هم اختیاری است.</p>',
    '<label for="sellerBusinessType">نوع فعالیت</label><select class="field" id="sellerBusinessType"><option value="home">کسب‌وکار خانگی</option><option value="online">فروشگاه یا خدمات آنلاین</option><option value="physical">فروشگاه حضوری</option></select>',
    '<label for="sellerBusinessName">نام کسب‌وکار یا عنوانی که مشتری‌ها می‌شناسند</label><input class="field" id="sellerBusinessName" maxlength="120" placeholder="نام فروشگاه">',
    '<label for="sellerBusinessCategory">دسته‌بندی فعالیت</label><select class="field" id="sellerBusinessCategory"><option value="">انتخاب کنید</option><option>غذا و محصولات خانگی</option><option>کیک و شیرینی</option><option>پوشاک و اکسسوری</option><option>زیبایی و مراقبت</option><option>صنایع‌دستی و هنری</option><option>آموزش و مشاوره</option><option>طراحی و خدمات دیجیتال</option><option>فروش آنلاین</option><option>سوپرمارکت و مواد غذایی</option><option>خدمات فنی</option><option>سلامت و درمان</option><option>خانه و ساختمان</option><option>خدمات خودرو</option><option>سایر</option></select>',
    '<label for="sellerBusinessPhone">شماره تماس یا سفارش <span class="muted">(حداقل یکی از تماس یا واتساپ)</span></label><input class="field" id="sellerBusinessPhone" type="tel" maxlength="30" placeholder="شماره‌ای برای ارتباط مشتری">',
    '<label for="sellerWhatsappPhone">شماره واتساپ (اختیاری)</label><input class="field" id="sellerWhatsappPhone" type="tel" maxlength="30" placeholder="مثلاً ۰۹۱۲...">',
    '<details class="seller-extra-fields"><summary>اطلاعات تکمیلی ویترین <span>اختیاری؛ بعداً هم قابل تکمیل است</span></summary>',
    '<label for="sellerBusinessAddress">نشانی یا محدوده فعالیت <span class="muted">(اختیاری)</span></label><textarea class="field" id="sellerBusinessAddress" rows="2" maxlength="500" placeholder="مثلاً ارسال از منزل در بشرویه یا محدوده تحویل سفارش"></textarea>',
    '<label for="sellerInstagramUrl">صفحه اینستاگرام (اختیاری)</label><input class="field" id="sellerInstagramUrl" maxlength="160" placeholder="@your_page یا لینک صفحه">',
    '<label for="sellerBusinessDescription">معرفی کوتاه (اختیاری)</label><textarea class="field" id="sellerBusinessDescription" rows="3" maxlength="1000" placeholder="کالاها یا خدمات فروشگاه"></textarea>',
    '<label for="sellerBusinessPhoto">عکس فروشگاه یا تابلو (اختیاری، حداکثر ۵ مگابایت)</label><input class="field" id="sellerBusinessPhoto" type="file" accept="image/jpeg,image/png,image/webp">',
    '</details>',
    '<p class="muted">درخواست پس از بررسی مدیریت منتشر می‌شود. ثبت معرفی اولیه رایگان است و به معنی خرید عضویت پولی شهرپلاس نیست.</p>',
    '</div>',
    '<button class="btn" id="sellerApplicationSubmit" style="width:100%">ساخت حساب و ارسال درخواست</button>',
    '<button class="member-btn" id="sellerModeToggle" style="width:100%;margin-top:10px">قبلاً حساب ساخته‌ام؛ ورود</button>',
    '<div id="sellerApplicationMessage" class="data-status" aria-live="polite"></div>',
    '</div>'
  ].join("");
  const onboardingStyle = document.createElement("style");
  onboardingStyle.textContent = ".seller-extra-fields{margin:14px 0;border:1px solid #e8e5dc;border-radius:14px;background:#faf9f5;padding:12px 14px}.seller-extra-fields summary{cursor:pointer;font-weight:700;color:#244b39;font-size:13px;list-style:none}.seller-extra-fields summary::-webkit-details-marker{display:none}.seller-extra-fields summary:after{content:'＋';float:left;color:#98783c}.seller-extra-fields[open] summary:after{content:'−'}.seller-extra-fields summary span{display:block;font-size:10px;font-weight:400;color:#7b887f;margin-top:3px}.seller-extra-fields label{display:block;margin-top:12px}";
  document.head.appendChild(onboardingStyle);
  document.body.appendChild(modal);
  const introduceBusinessButton = $("introduceBusinessButton");
  const founderApplyButton = $("founderApplyButton");
  const heroJoinBusinessButton = $("heroJoinBusinessButton");
  if (introduceBusinessButton) introduceBusinessButton.addEventListener("click", openModal);
  if (founderApplyButton) founderApplyButton.addEventListener("click", openModal);
  if (heroJoinBusinessButton) heroJoinBusinessButton.addEventListener("click", openModal);
  $("sellerClose").addEventListener("click", closeModal);
  modal.addEventListener("click", function (event) { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", function (event) { if (event.key === "Escape" && modal.style.display === "flex") closeModal(); });
  $("sellerModeToggle").addEventListener("click", toggleMode);
  $("sellerApplicationSubmit").addEventListener("click", submitApplication);

  // Referral URLs open the short business-registration flow immediately.
  if (referralStoreId()) {
    openModal();
  }

  function message(text, error) {
    if (typeof showMessage === "function") showMessage("sellerApplicationMessage", text, !!error);
    else $("sellerApplicationMessage").textContent = text;
  }
  function normalizeDigits(value) {
    return String(value || "").replace(/[۰-۹٠-٩]/g, function (digit) {
      const fa = "۰۱۲۳۴۵۶۷۸۹".indexOf(digit);
      return String(fa >= 0 ? fa : "٠١٢٣٤٥٦٧٨٩".indexOf(digit));
    });
  }
  function normalizePhone(value) { return normalizeDigits(value).replace(/[\s()-]/g, ""); }

  function referralStoreId() {
    const value = new URLSearchParams(window.location.search).get("invite") || "";
    const valid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    try {
      if (value) {
        if (valid.test(value)) {
          localStorage.setItem("shahrplus_referral_store", value);
          return value;
        }
        localStorage.removeItem("shahrplus_referral_store");
        return null;
      }
      const saved = localStorage.getItem("shahrplus_referral_store") || "";
      return valid.test(saved) ? saved : null;
    } catch (_) {
      return valid.test(value) ? value : null;
    }
  }

  function openModal() {
    authMode = "signup";
    updateMode();
    const requestedType = new URLSearchParams(window.location.search).get("type") || "";
    if (["home", "online", "physical"].includes(requestedType)) {
      $("sellerBusinessType").value = requestedType;
    }
    $("sellerApplicationMessage").textContent = referralStoreId()
      ? "از طریق دعوت یک کسب‌وکار محلی وارد شده‌اید؛ درخواست شما پس از تأیید به نام معرف ثبت می‌شود."
      : "";
    modal.style.display = "flex";
  }
  function closeModal() { modal.style.display = "none"; }
  function toggleMode() { authMode = authMode === "signup" ? "login" : "signup"; updateMode(); }
  function updateMode() {
    const signup = authMode === "signup";
    $("sellerHeading").textContent = signup ? "ثبت‌نام صاحب فروشگاه" : "ورود صاحب فروشگاه";
    $("sellerIntro").textContent = signup
      ? "حتی بدون مغازه هم می‌توانید رایگان معرفی شوید؛ فقط اطلاعات اولیه و راه ارتباط مشتری را ثبت کنید."
      : "با حساب مخصوص فروشگاه وارد شوید و درخواست همکاری را ثبت کنید.";
    $("sellerApplicationSubmit").textContent = signup ? "ساخت حساب و ارسال درخواست" : "ورود و ارسال درخواست";
    $("sellerModeToggle").textContent = signup ? "قبلاً حساب ساخته‌ام؛ ورود" : "حساب ندارید؟ ثبت‌نام فروشگاه";
    $("sellerAccountPassword").autocomplete = signup ? "new-password" : "current-password";
  }

  async function submitApplication() {
    const email = $("sellerAccountEmail").value.trim();
    const password = $("sellerAccountPassword").value;
    const businessName = $("sellerBusinessName").value.trim();
    const category = $("sellerBusinessCategory").value;
    const businessType = $("sellerBusinessType").value;
    const whatsappPhone = $("sellerWhatsappPhone").value.trim();
    const instagramUrl = $("sellerInstagramUrl").value.trim();
    const address = $("sellerBusinessAddress").value.trim();
    const phone = $("sellerBusinessPhone").value.trim();
    const description = $("sellerBusinessDescription").value.trim();
    const photo = $("sellerBusinessPhoto").files && $("sellerBusinessPhoto").files[0];
    if (!email || !password) return message("ایمیل و رمز عبور را کامل کنید.", true);
    if (password.length < 6) return message("رمز عبور باید حداقل ۶ کاراکتر باشد.", true);

    // Validate the business application before creating an account. This avoids
    // leaving a newly registered user with no submitted application when fields
    // are missing or malformed. Existing seller logins remain unaffected.
    if (authMode === "signup") {
      const normalizedPhone = normalizePhone(phone);
      const normalizedWhatsapp = normalizePhone(whatsappPhone);
      if (businessName.length < 2 || !category) return message("نام کسب‌وکار باید حداقل ۲ نویسه باشد و دسته‌بندی را انتخاب کنید.", true);
      if (address && (address.length < 5 || address.length > 500)) return message("نشانی یا محدوده فعالیت باید بین ۵ تا ۵۰۰ نویسه باشد؛ در صورت نداشتن نشانی، این بخش را خالی بگذارید.", true);
      if (!normalizedPhone && !normalizedWhatsapp) return message("برای ارتباط مشتری، شماره تماس یا واتساپ را وارد کنید.", true);
      if ((normalizedPhone && !/^\+?[0-9]{10,15}$/.test(normalizedPhone)) || (normalizedWhatsapp && !/^\+?[0-9]{10,15}$/.test(normalizedWhatsapp))) return message("شماره تماس و واتساپ باید با ۱۰ تا ۱۵ رقم معتبر وارد شوند.", true);
      if (instagramUrl && !/^(@?[a-zA-Z0-9._]{1,30}|https?:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?$)/i.test(instagramUrl)) return message("آدرس اینستاگرام معتبر نیست؛ نام کاربری یا لینک صفحه را وارد کنید.", true);
      if (photo && (!["image/jpeg","image/png","image/webp"].includes(photo.type) || photo.size > 5 * 1024 * 1024)) return message("عکس باید JPG یا PNG یا WEBP و حداکثر ۵ مگابایت باشد.", true);
    }

    const submit = $("sellerApplicationSubmit");
    submit.disabled = true;
    submit.textContent = "لطفاً صبر کنید...";
    let currentStep = "ورود به حساب";
    try {
      message("در حال ورود به حساب...");
      let user;
      if (authMode === "signup") {
        const result = await client.auth.signUp({ email, password, options: { data: { full_name: businessName || "صاحب کسب‌وکار شهرپلاس" } } });
        if (result.error) throw result.error;
        user = result.data.user;
        if (!result.data.session) {
          authMode = "login";
          updateMode();
          message("حساب ساخته شد. ابتدا ایمیل را تأیید کنید؛ سپس از همین فرم وارد شوید و درخواست فروشگاه را ارسال کنید.");
          return;
        }
      } else {
        const result = await client.auth.signInWithPassword({ email, password });
        if (result.error) throw result.error;
        user = result.data.user;
      }

      currentStep = "خواندن پروفایل حساب";
      message("ورود موفق بود؛ در حال بررسی پروفایل...");
      const profileResult = await client.from("profiles").select("role").eq("id", user.id).maybeSingle();
      if (profileResult.error) throw profileResult.error;
      if (!profileResult.data) throw new Error("پروفایل حساب هنوز ساخته نشده است؛ راه‌اندازی خودکار پروفایل‌ها در Supabase باید انجام شود.");
      if (profileResult.data.role === "admin") throw new Error("با حساب مدیر نمی‌توان درخواست فروشگاه ثبت کرد.");
      if (profileResult.data.role === "seller" && authMode === "login") {
        closeModal();
        await window.showSellerPanel();
        return;
      }

      // Existing applicants can sign in with just email/password and check progress.
      // Do not force them to re-enter the full application or accidentally create duplicates.
      if (authMode === "login") {
        currentStep = "بررسی وضعیت درخواست قبلی";
        const statusResult = await client.from("seller_applications")
          .select("business_name,business_type,category,city,status,created_at")
          .eq("user_id", user.id)
          .maybeSingle();
        if (statusResult.error) throw statusResult.error;
        if (statusResult.data) {
          const application = statusResult.data;
          const statusText = application.status === "pending" ? "در انتظار بررسی مدیریت"
            : application.status === "approved" ? "تأیید و منتشر شده"
            : application.status === "rejected" ? "رد شده؛ برای پیگیری با پشتیبانی شهرپلاس تماس بگیرید"
            : "وضعیت: " + application.status;
          message("وضعیت درخواست «" + application.business_name + "»: " + statusText +
            ". برای این حساب درخواست جدیدی ثبت نکنید.");
          submit.textContent = "وضعیت درخواست نمایش داده شد";
          return;
        }
      }

      if (!businessName || !category) return message("نام کسب‌وکار و دسته‌بندی را وارد کنید.", true);
      const normalizedPhone = normalizePhone(phone);
      const normalizedWhatsapp = normalizePhone(whatsappPhone);
      if (!normalizedPhone && !normalizedWhatsapp) return message("برای ارتباط مشتری، شماره تماس یا واتساپ را وارد کنید.", true);
      if ((normalizedPhone && !/^\+?[0-9]{10,15}$/.test(normalizedPhone)) || (normalizedWhatsapp && !/^\+?[0-9]{10,15}$/.test(normalizedWhatsapp))) return message("شماره تماس و واتساپ باید با ۱۰ تا ۱۵ رقم معتبر وارد شوند.", true);
      if (instagramUrl && !/^(@?[a-zA-Z0-9._]{1,30}|https?:\/\/(www\.)?instagram\.com\/[a-zA-Z0-9._]+\/?$)/i.test(instagramUrl)) return message("آدرس اینستاگرام معتبر نیست؛ نام کاربری یا لینک صفحه را وارد کنید.", true);
      if (photo && (!["image/jpeg","image/png","image/webp"].includes(photo.type) || photo.size > 5 * 1024 * 1024)) return message("عکس باید JPG یا PNG یا WEBP و حداکثر ۵ مگابایت باشد.", true);

      currentStep = "بررسی درخواست قبلی";
      message("پروفایل بررسی شد؛ در حال بررسی درخواست قبلی...");
      const existingResult = await client.from("seller_applications").select("id,status").eq("user_id", user.id).maybeSingle();
      if (existingResult.error) throw existingResult.error;
      if (existingResult.data) throw new Error(existingResult.data.status === "pending" ? "درخواست قبلی شما هنوز در انتظار بررسی است." : "برای این حساب قبلاً درخواست ثبت شده است؛ برای پیگیری با مدیریت تماس بگیرید.");

      let photoPath = null;
      let photoUploadWarning = false;
      if (photo) {
        currentStep = "آپلود عکس فروشگاه";
        message("در حال آپلود عکس فروشگاه...");
        const ext = photo.type === "image/png" ? "png" : photo.type === "image/webp" ? "webp" : "jpg";
        photoPath = user.id + "/" + crypto.randomUUID() + "." + ext;
        try {
          const upload = await client.storage.from("store-photos").upload(photoPath, photo, {
            cacheControl: "3600", upsert: false, contentType: photo.type
          });
          if (upload.error) {
            console.warn("Optional store photo upload failed; continuing without photo:", upload.error);
            photoPath = null;
            photoUploadWarning = true;
          }
        } catch (photoError) {
          console.warn("Optional store photo upload could not complete; continuing without photo:", photoError);
          photoPath = null;
          photoUploadWarning = true;
        }
      }

      currentStep = "ثبت نهایی درخواست فروشگاه";
      message("اطلاعات آماده شد؛ در حال ثبت درخواست فروشگاه...");
      const insert = await client.from("seller_applications").insert({
        user_id: user.id,
        business_name: businessName,
        business_type: businessType,
        category,
        city: "بشرویه",
        address: address || null,
        phone: normalizedPhone || null,
        whatsapp_phone: normalizedWhatsapp || null,
        instagram_url: instagramUrl ? (instagramUrl.startsWith("@") ? "https://instagram.com/" + instagramUrl.slice(1) : instagramUrl.startsWith("http") ? instagramUrl : "https://instagram.com/" + instagramUrl) : null,
        description,
        photo_path: photoPath,
        referred_by_store_id: referralStoreId(),
        status: "pending"
      });
      if (insert.error) throw insert.error;
      try { localStorage.removeItem("shahrplus_referral_store"); } catch (_) {}
      message(photoUploadWarning
        ? "درخواست همکاری با موفقیت ثبت شد؛ فقط بارگذاری عکس انجام نشد. عکس را بعداً می‌توان اضافه کرد."
        : "درخواست همکاری با موفقیت ثبت شد. پس از بررسی مدیریت، نتیجه اعلام می‌شود.");
      submit.textContent = "درخواست ثبت شد";
    } catch (error) {
      console.error(error);
      const detail = error && error.message ? error.message : "خطای نامشخص";
      if (detail.includes("seller_applications") || detail.includes("schema cache")) {
        message("جدول درخواست فروشگاه هنوز در Supabase ساخته نشده است؛ فایل راه‌اندازی این بخش باید اجرا شود.", true);
      } else {
        message("ثبت درخواست انجام نشد (مرحله: " + currentStep + "): " + detail, true);
      }
    } finally {
      submit.disabled = false;
      if (!$("sellerApplicationMessage").textContent.includes("با موفقیت ثبت شد")) updateMode();
    }
  }

  const adminTabs = document.querySelector(".tabs");
  if (adminTabs && !$("sellerApplicationsTab")) {
    const tab = document.createElement("button");
    tab.id = "sellerApplicationsTab";
    tab.className = "tab";
    tab.textContent = "درخواست صاحبان فروشگاه";
    tab.addEventListener("click", function () { window.showAdminTab("sellerApps", tab); });
    adminTabs.appendChild(tab);
  }
  if (adminTabs && !$("storeProductsTab")) {
    const tab = document.createElement("button");
    tab.id = "storeProductsTab";
    tab.className = "tab";
    tab.textContent = "محصولات در انتظار تأیید";
    tab.addEventListener("click", function () { window.showAdminTab("storeProducts", tab); });
    adminTabs.appendChild(tab);
  }

  // Capture approval clicks at document level so dynamic admin cards always work.
  // Stop the older generic admin handler from swallowing this seller-specific action.
  document.addEventListener("click", function (event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const applicationButton = target.closest('[data-action="seller-application"]');
    const productButton = target.closest('[data-action="store-product"]');
    const button = applicationButton || productButton;
    if (!button || button.dataset.reviewBusy === "true") return;
    event.preventDefault();
    event.stopPropagation();
    button.dataset.reviewBusy = "true";
    const task = applicationButton
      ? reviewApplication(button.dataset.id, button.dataset.status, button)
      : reviewStoreProduct(button.dataset.id, button.dataset.status, button);
    task.finally(function () { button.dataset.reviewBusy = "false"; });
  }, true);

  const originalShowAdminTab = window.showAdminTab;
  if (typeof originalShowAdminTab === "function") {
    window.showAdminTab = function (tab, button) {
      if (tab !== "sellerApps" && tab !== "storeProducts") return originalShowAdminTab(tab, button);
      if (typeof currentAdminTab !== "undefined") currentAdminTab = tab;
      document.querySelectorAll(".tab").forEach(function (item) { item.classList.remove("active"); });
      (button || (tab === "sellerApps" ? $("sellerApplicationsTab") : $("storeProductsTab"))).classList.add("active");
      if (tab === "sellerApps") renderApplications();
      else renderStoreProducts();
    };
  }

  const originalLoadAdminData = window.loadAdminData;
  if (typeof originalLoadAdminData === "function") {
    window.loadAdminData = async function () {
      await originalLoadAdminData();
      try {
        const result = await client.from("seller_applications")
          .select("id,user_id,business_name,business_type,category,city,address,phone,whatsapp_phone,instagram_url,description,photo_path,status,created_at,referred_by_store_id")
          .order("created_at", { ascending: false });
        if (result.error) throw result.error;
        applications = result.data || [];
        if (typeof currentAdminTab !== "undefined" && currentAdminTab === "sellerApps") renderApplications();
      } catch (error) {
        console.warn("Seller application table is not ready:", error);
      }
      try {
        const products = await client.from("store_products")
          .select("id,store_id,owner_id,name,description,category,price_toman,price_label,photo_path,status,created_at,stores(name)")
          .eq("status", "pending").order("created_at", {ascending:false});
        if (products.error) throw products.error;
        storeProducts = products.data || [];
        if (typeof currentAdminTab !== "undefined" && currentAdminTab === "storeProducts") renderStoreProducts();
      } catch (error) {
        console.warn("Seller application table is not ready:", error);
      }
    };
  }

  async function renderStoreProducts() {
    const host = $("adminContent");
    if (!host) return;
    const pending = storeProducts.filter(function(item){return item.status==="pending";});
    if (!pending.length) { host.innerHTML = '<div class="empty">محصول یا خدمت تازه‌ای در انتظار تأیید نیست.</div>'; return; }
    host.innerHTML = '<div class="muted">در حال آماده‌سازی تصاویر محصولات...</div>';
    const paths = Array.from(new Set(pending.map(function(item){return item.photo_path;}).filter(Boolean)));
    const photoUrls = new Map();
    if (paths.length) {
      const signed = await client.storage.from("store-photos").createSignedUrls(paths, 600);
      if (signed.error) console.warn("Could not sign product review photos:",signed.error);
      else (signed.data || []).forEach(function(item){if(item.path && item.signedUrl) photoUrls.set(item.path,item.signedUrl);});
    }
    host.innerHTML = pending.map(function(item){
      const storeName = item.stores && (Array.isArray(item.stores) ? item.stores[0] && item.stores[0].name : item.stores.name) || "کسب‌وکار محلی";
      const photoUrl = item.photo_path ? photoUrls.get(item.photo_path) || "" : "";
      const price = item.price_toman !== null ? Number(item.price_toman).toLocaleString("fa-IR")+" تومان" : item.price_label || "قیمت توافقی";
      return '<article class="admin-item">'+
        (photoUrl ? '<img src="'+safe(photoUrl)+'" alt="عکس محصول" style="width:100%;max-height:190px;object-fit:cover;border-radius:12px">' : '')+
        '<h3>'+safe(item.name)+'</h3><p>کسب‌وکار: '+safe(storeName)+'</p>'+
        '<p>دسته‌بندی: '+safe(item.category || "ثبت نشده")+' | قیمت: '+safe(price)+'</p>'+
        '<p>توضیحات: '+safe(item.description || "ثبت نشده")+'</p>'+
        '<p>شناسه صاحب حساب: <small>'+safe(item.owner_id)+'</small></p>'+
        '<p>تاریخ ثبت: '+new Date(item.created_at).toLocaleDateString("fa-IR")+'</p>'+
        '<div class="actions"><button class="approve" data-action="store-product" data-id="'+safe(item.id)+'" data-status="approved">تأیید و انتشار</button>'+
        '<button class="reject" data-action="store-product" data-id="'+safe(item.id)+'" data-status="rejected">رد محصول</button></div></article>';
    }).join("");
  }

  async function reviewStoreProduct(id, status, button) {
    const product = storeProducts.find(function(item){return item.id===id;});
    if (!product || !adminUser || !adminUser.id || !["approved","rejected"].includes(status)) {
      showMessage("adminMessage","درخواست محصول معتبر نیست یا نشست مدیریت منقضی شده است.",true); return;
    }
    if (!confirm(status==="approved" ? "این محصول در ویترین عمومی منتشر شود؟" : "این محصول رد شود؟")) return;
    const oldText = button ? button.textContent : "";
    if(button){button.disabled=true;button.textContent="در حال ثبت...";}
    try {
      const result = await client.from("store_products").update({status})
        .eq("id",id).eq("status","pending").select("id").maybeSingle();
      if(result.error) throw result.error;
      if(!result.data) throw new Error("product_not_pending");
      storeProducts = storeProducts.filter(function(item){return item.id!==id;});
      renderStoreProducts();
      showMessage("adminMessage",status==="approved"?"محصول تأیید و در ویترین منتشر شد.":"محصول رد شد.");
      if(typeof window.loadPublicData==="function" && status==="approved") await window.loadPublicData();
    } catch(error) {
      console.error("Product moderation failed:",error);
      showMessage("adminMessage","بررسی محصول انجام نشد؛ دوباره تلاش کنید.",true);
    } finally { if(button){button.disabled=false;button.textContent=oldText;} }
  }

  async function renderApplications() {
    const host = $("adminContent");
    if (!host) return;
    const pending = applications.filter(function (item) { return item.status === "pending"; });
    if (!pending.length) {
      host.innerHTML = '<div class="empty">درخواست همکاری فروشگاه جدیدی وجود ندارد.</div>';
      return;
    }
    host.innerHTML = '<div class="muted">در حال آماده‌سازی تصاویر درخواست‌ها...</div>';
    const paths = Array.from(new Set(pending.map(function (item) { return item.photo_path; }).filter(Boolean)));
    const photoUrls = new Map();
    if (paths.length) {
      const signed = await client.storage.from("store-photos").createSignedUrls(paths, 600);
      if (signed.error) {
        console.warn("Could not create private seller-photo URLs:", signed.error);
      } else {
        (signed.data || []).forEach(function (item) {
          if (item.path && item.signedUrl) photoUrls.set(item.path, item.signedUrl);
        });
      }
    }
    const referrerIds = Array.from(new Set(pending.map(function (item) { return item.referred_by_store_id; }).filter(Boolean)));
    const referrerNames = new Map();
    if (referrerIds.length) {
      const referrers = await client.from("stores").select("id,name").in("id", referrerIds);
      if (referrers.error) {
        console.warn("Could not load referral business names:", referrers.error);
      } else {
        (referrers.data || []).forEach(function (item) { referrerNames.set(item.id, item.name); });
      }
    }
    host.innerHTML = pending.map(function (app) {
      const photoUrl = app.photo_path ? photoUrls.get(app.photo_path) || "" : "";
      const referrerName = app.referred_by_store_id
        ? referrerNames.get(app.referred_by_store_id) || "کسب‌وکار معرف (نام در دسترس نیست)"
        : "بدون معرف";
      return '<div class="admin-item">' +
        (photoUrl ? '<img src="' + safe(photoUrl) + '" alt="عکس فروشگاه" style="width:100%;max-height:190px;object-fit:cover;border-radius:12px">' : '') +
        '<h3>' + safe(app.business_name) + '</h3>' +
        '<p>شناسه صاحب حساب: <small>' + safe(app.user_id) + '</small></p>' +
        '<p>دسته‌بندی: ' + safe(app.category) + ' | شهر: ' + safe(app.city) + '</p>' +
        '<p>معرف: ' + safe(referrerName) + '</p>' +
        '<p>نوع فعالیت: ' + safe(({home:"کسب‌وکار خانگی",online:"آنلاین",physical:"حضوری"})[app.business_type] || "حضوری") + '</p>' +
        '<p>نشانی/محدوده: ' + safe(app.address || "ثبت نشده") + '</p>' +
        '<p>تلفن: ' + safe(app.phone || "ثبت نشده") + '</p>' +
        '<p>واتساپ: ' + safe(app.whatsapp_phone || "ثبت نشده") + '</p>' +
        '<p>اینستاگرام: ' + safe(app.instagram_url || "ثبت نشده") + '</p>' +
        '<p>معرفی: ' + safe(app.description || "ثبت نشده") + '</p>' +
        '<p>تاریخ درخواست: ' + new Date(app.created_at).toLocaleDateString("fa-IR") + '</p>' +
        '<div class="actions"><button class="approve" data-action="seller-application" data-id="' + safe(app.id) + '" data-status="approved">تأیید و انتشار فروشگاه</button>' +
        '<button class="reject" data-action="seller-application" data-id="' + safe(app.id) + '" data-status="rejected">رد درخواست</button></div></div>';
    }).join("");
  }

  async function reviewApplication(id, status, button) {
    const app = applications.find(function (item) { return item.id === id; });
    if (!app) {
      showMessage("adminMessage", "درخواست پیدا نشد؛ فهرست را دوباره بارگذاری کنید.", true);
      return;
    }
    if (!adminUser || !adminUser.id) {
      showMessage("adminMessage", "نشست مدیریت معتبر نیست؛ خارج شوید و دوباره وارد پنل مدیریت شوید.", true);
      return;
    }
    if (status !== "approved" && status !== "rejected") {
      showMessage("adminMessage", "وضعیت انتخاب‌شده معتبر نیست.", true);
      return;
    }
    const question = status === "approved"
      ? "با تأیید، فروشگاه با مشخصات ثبت‌شده منتشر و حساب به فروشنده تبدیل می‌شود. ادامه می‌دهید؟"
      : "درخواست این فروشگاه رد شود؟";
    if (!confirm(question)) return;

    const originalText = button ? button.textContent : "";
    if (button) {
      button.disabled = true;
      button.textContent = "در حال ثبت...";
    }
    showMessage("adminMessage", "در حال ثبت نتیجه بررسی فروشگاه...");
    try {
      // Review, publish the store, and promote the account in one database transaction.
      // If any step fails, PostgreSQL rolls back the whole operation.
      const reviewed = await client.rpc("review_seller_application", {
        p_application_id: id,
        p_status: status
      });
      if (reviewed.error) throw reviewed.error;

      if (typeof window.loadAdminData === "function") {
        await window.loadAdminData();
      }
      if (status === "approved" && typeof window.loadPublicData === "function") {
        await window.loadPublicData();
      }
      showMessage("adminMessage", status === "approved"
        ? "فروشگاه تأیید و منتشر شد."
        : "درخواست فروشگاه رد شد.");
    } catch (error) {
      console.error(error);
      showMessage("adminMessage", "خطا در بررسی درخواست فروشگاه: " + (error && error.message ? error.message : "خطای نامشخص"), true);
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalText;
      }
    }
  }

  // Approved store photos use expiring signed URLs from the private bucket.
  const storePhotoUrls = new Map();
  const baseRenderStores = window.renderStores;
  if (typeof baseRenderStores === "function") {
    window.renderStores = function () {
      baseRenderStores();
      (typeof allStores !== "undefined" ? allStores : []).forEach(function (store) {
        if (!store.photo_path) return;
        const url = storePhotoUrls.get(store.photo_path);
        if (!url) return;
        const button = Array.from(document.querySelectorAll("#storeList [data-store-id], #homeBusinessList [data-store-id]"))
          .find(function (item) { return item.dataset.storeId === String(store.id); });
        const card = button && button.closest(".store");
        if (!card || card.querySelector(".store-photo")) return;
        const image = document.createElement("img");
        image.className = "store-photo";
        image.src = url;
        image.alt = "تصویر " + store.name;
        image.loading = "lazy";
        image.style.cssText = "width:100%;height:145px;object-fit:cover;border-radius:12px;margin:5px 0";
        card.insertBefore(image, card.firstChild);
      });
    };
  }

  const baseLoadPublicData = window.loadPublicData;
  if (typeof baseLoadPublicData === "function") {
    window.loadPublicData = async function () {
      await baseLoadPublicData();
      try {
        const photos = await client.from("public_store_photos").select("id,photo_path");
        if (photos.error) throw photos.error;
        const photoRows = photos.data || [];
        const byId = new Map(photoRows.map(function (item) { return [String(item.id), item.photo_path]; }));
        const paths = Array.from(new Set(photoRows.map(function (item) { return item.photo_path; }).filter(Boolean)));
        storePhotoUrls.clear();
        if (paths.length) {
          const signed = await client.storage.from("store-photos").createSignedUrls(paths, 3600);
          if (signed.error) throw signed.error;
          (signed.data || []).forEach(function (item) {
            if (item.path && item.signedUrl) storePhotoUrls.set(item.path, item.signedUrl);
          });
        }
        if (typeof allStores !== "undefined") {
          allStores.forEach(function (store) { store.photo_path = byId.get(String(store.id)) || null; });
          window.renderStores();
        }
      } catch (error) {
        console.warn("Public store photos are not available yet:", error);
      }
    };
  }


  // Dedicated seller dashboard and membership QR scanner.
  let sellerScanner = null;
  let sellerScannerRunning = false;

  function sellerText(tag, text, parent) {
    const node = document.createElement(tag);
    node.textContent = text;
    (parent || $("sellerPanel")).appendChild(node);
    return node;
  }

  async function stopSellerScanner() {
    if (sellerScanner && sellerScannerRunning) {
      try { await sellerScanner.stop(); } catch (error) { console.warn("Scanner stop:", error); }
    }
    sellerScannerRunning = false;
  }

  async function showSellerPanel() {
    if (!currentMemberUser) throw new Error("ابتدا وارد حساب فروشگاه شوید.");
    $("publicSite").style.display = "none";
    $("memberPanel").style.display = "none";
    $("adminPanel").style.display = "none";

    let panel = $("sellerPanel");
    if (!panel) {
      panel = document.createElement("section");
      panel.id = "sellerPanel";
      panel.className = "container";
      document.body.insertBefore(panel, document.querySelector("footer"));
    }
    await stopSellerScanner();
    sellerScanner = null;
    panel.style.display = "block";
    panel.replaceChildren();

    const top = document.createElement("div");
    top.className = "admin-top";
    panel.appendChild(top);
    sellerText("h2", "شهرپلاس | حالت صندوق", top);
    sellerText("p", "QR را اسکن کنید، مبلغ خرید را وارد کنید و پس از مشاهده محاسبه، ثبت نهایی را تأیید کنید.", top);
    const logout = sellerText("button", "خروج مدیر فروشگاه", top);
    logout.className = "btn logout";
    logout.type = "button";
    logout.addEventListener("click", async function () {
      await stopSellerScanner();
      sellerScanner = null;
      await client.auth.signOut();
      currentMemberUser = null;
      panel.style.display = "none";
      $("publicSite").style.display = "block";
    });

    const status = sellerText("div", "در حال دریافت اطلاعات فروشگاه...", panel);
    status.className = "data-status";
    const storeResult = await client.from("stores")
      .select("id,name,category,address,phone,description,instagram_url,whatsapp_phone,status")
      .eq("owner_id", currentMemberUser.id)
      .eq("status", "approved")
      .maybeSingle();
    if (storeResult.error) throw storeResult.error;
    if (!storeResult.data) {
      status.textContent = "برای این حساب فروشگاه تأییدشده‌ای پیدا نشد. لطفاً با مدیریت شهرپلاس تماس بگیرید.";
      return;
    }
    const store = storeResult.data;
    status.textContent = "صندوق فعال: " + store.name + " | " + store.category;

    // Give each approved business a shareable invite link; referrals are counted only after approval.
    const referralCard = document.createElement("section");
    referralCard.className = "notice";
    panel.appendChild(referralCard);
    sellerText("h3", "دعوت کسب‌وکارهای دیگر به شهرپلاس", referralCard);
    sellerText("p", "این لینک اختصاصی را برای کسب‌وکارهای خانگی و آنلاین بشرویه بفرستید. لینک مستقیماً صفحه ثبت‌نام شهرپلاس را باز می‌کند و اگر درخواست کسب‌وکار معرفی‌شده تأیید شود، در آمار معرفی‌های شما ثبت خواهد شد.", referralCard);
    // Keep invite links inside the deployed app path, including GitHub Pages subfolders.
    const referralUrl = new URL(window.location.pathname || "/", window.location.origin);
    referralUrl.search = window.location.search;
    referralUrl.searchParams.delete("invite");
    referralUrl.searchParams.delete("type");
    referralUrl.hash = "";
    referralUrl.searchParams.set("invite", store.id);
    const referralTypeLabel = sellerText("label", "نوع کسب‌وکار مخاطب", referralCard);
    referralTypeLabel.style.display = "block";
    referralTypeLabel.style.marginTop = "12px";
    const referralType = document.createElement("select");
    referralType.className = "field";
    referralType.innerHTML = '<option value="home">کسب‌وکار خانگی</option><option value="online">کسب‌وکار آنلاین</option>';
    referralType.value = "home";
    referralTypeLabel.appendChild(referralType);
    referralUrl.searchParams.set("type", referralType.value);
    const referralLink = document.createElement("input");
    referralLink.className = "field";
    referralLink.readOnly = true;
    referralLink.value = referralUrl.href;
    referralLink.setAttribute("aria-label", "لینک اختصاصی دعوت شهرپلاس");
    referralCard.appendChild(referralLink);
    referralType.addEventListener("change", function () {
      referralUrl.searchParams.set("type", referralType.value);
      referralLink.value = referralUrl.href;
      referralMessage.textContent = "لینک دعوت برای " + (referralType.value === "online" ? "کسب‌وکار آنلاین" : "کسب‌وکار خانگی") + " آماده شد.";
    });
    const referralActions = document.createElement("div");
    referralActions.className = "actions";
    referralCard.appendChild(referralActions);
    const copyReferral = sellerText("button", "کپی لینک دعوت", referralActions);
    copyReferral.className = "btn";
    copyReferral.type = "button";
    const shareReferral = sellerText("button", "اشتراک‌گذاری", referralActions);
    shareReferral.className = "member-btn";
    shareReferral.type = "button";
    const referralMessage = sellerText("div", "", referralCard);
    referralMessage.className = "data-status";
    copyReferral.addEventListener("click", async function () {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(referralUrl.href);
        } else {
          referralLink.focus();
          referralLink.select();
          if (!document.execCommand("copy")) throw new Error("copy_unavailable");
        }
        referralMessage.textContent = "لینک دعوت اختصاصی کپی شد؛ می‌توانید آن را برای چند کسب‌وکار بفرستید.";
      } catch (error) {
        referralLink.focus();
        referralLink.select();
        referralMessage.textContent = "لینک را انتخاب کنید و گزینه کپی گوشی را بزنید.";
      }
    });
    shareReferral.addEventListener("click", async function () {
      if (!navigator.share) {
        copyReferral.click();
        return;
      }
      try {
        await navigator.share({
          title: "دعوت به شهرپلاس",
          text: buildBusinessInviteText(),
          url: referralUrl.href
        });
        referralMessage.textContent = "پنجره اشتراک‌گذاری باز شد.";
      } catch (error) {
        if (error && error.name !== "AbortError") referralMessage.textContent = "اشتراک‌گذاری انجام نشد؛ لینک را کپی کنید.";
      }
    });
    const referralCount = sellerText("p", "در حال دریافت آمار معرفی‌ها...", referralCard);
    referralCount.className = "muted";
    const referralAchievement = document.createElement("div");
    referralAchievement.className = "notice";
    referralAchievement.style.marginTop = "12px";
    referralAchievement.setAttribute("aria-live", "polite");
    referralCard.appendChild(referralAchievement);
    function renderReferralAchievement(count) {
      const levels = [
        {min: 10, title: "پیشگام شهرپلاس", next: null},
        {min: 5, title: "سفیر شهرپلاس", next: 10},
        {min: 3, title: "همراه شهرپلاس", next: 5},
        {min: 1, title: "معرف فعال شهرپلاس", next: 3},
        {min: 0, title: "شروع مسیر معرفی", next: 1}
      ];
      const level = levels.find(item => count >= item.min) || levels[levels.length - 1];
      const next = level.next;
      const progress = next === null ? 100 : Math.min(100, Math.round((count / next) * 100));
      referralAchievement.replaceChildren();
      sellerText("strong", "نشان افتخاری شما: " + level.title, referralAchievement);
      const detail = next === null
        ? "شما به جمع پیشگامان معرفی کسب‌وکار در شهرپلاس رسیده‌اید."
        : count === 0
          ? "با تأیید اولین کسب‌وکار معرفی‌شده، نشان معرف فعال را دریافت می‌کنید."
          : "برای رسیدن به نشان بعدی، " + (next - count).toLocaleString("fa-IR") + " معرفی تأییدشده دیگر لازم است.";
      sellerText("p", detail, referralAchievement);
      const track = document.createElement("div");
      track.setAttribute("role", "progressbar");
      track.setAttribute("aria-label", "پیشرفت تا نشان بعدی");
      track.setAttribute("aria-valuemin", "0");
      track.setAttribute("aria-valuemax", "100");
      track.setAttribute("aria-valuenow", String(progress));
      track.style.cssText = "height:9px;background:rgba(120,130,145,.2);border-radius:99px;overflow:hidden;margin:8px 0";
      const fill = document.createElement("div");
      fill.style.cssText = "height:100%;width:" + progress + "%;background:var(--primary,#2878d0);border-radius:99px;transition:width .25s";
      track.appendChild(fill);
      referralAchievement.appendChild(track);
      sellerText("small", next === null ? "بالاترین نشان فعلی" : count.toLocaleString("fa-IR") + " از " + next.toLocaleString("fa-IR") + " معرفی تأییدشده تا نشان بعدی", referralAchievement);
      sellerText("small", "این نشان‌ها فعلاً افتخاری‌اند و به معنی پاداش مالی یا تخفیف نیستند.", referralAchievement).style.display = "block";
    }
    try {
      const referralStats = await client.from("stores")
        .select("id", { count: "exact", head: true })
        .eq("referred_by_store_id", store.id)
        .eq("status", "approved");
      if (referralStats.error) throw referralStats.error;
      const approvedReferralCount = Number(referralStats.count || 0);
      referralCount.textContent = "کسب‌وکارهای تأییدشده‌ای که با معرفی شما پیوسته‌اند: " +
        approvedReferralCount.toLocaleString("fa-IR");
      renderReferralAchievement(approvedReferralCount);
    } catch (error) {
      console.warn("Referral stats unavailable:", error);
      referralCount.textContent = "آمار معرفی‌ها فعلاً در دسترس نیست.";
    }

    // A ready-to-share local promotion kit turns every approved seller into a simple
    // distribution channel for their own storefront and for the ShahrPlus network.
    const promoCard = document.createElement("section");
    promoCard.className = "notice";
    panel.appendChild(promoCard);
    sellerText("h3", "متن آماده معرفی کسب‌وکار شما", promoCard);
    sellerText("p", "بدون نوشتن متن تبلیغاتی، معرفی ویترین خودتان را در واتساپ، تلگرام یا استوری منتشر کنید.", promoCard);
    const publicStoreLink = new URL(window.location.pathname || "/", window.location.origin);
    publicStoreLink.search = window.location.search;
    publicStoreLink.hash = "business-" + store.id;
    const publicStoreUrl = publicStoreLink.href;
    const customerPromoText = "🌟 با کسب‌وکار «" + store.name + "» در شهرپلاس آشنا شوید\n" +
      (store.category ? "دسته‌بندی: " + store.category + "\n" : "") +
      "برای دیدن معرفی و راه‌های سفارش، این لینک را باز کنید:\n" + publicStoreUrl +
      "\n\nبازار محلی بشرویه؛ شهرپلاس";
    // Branded, downloadable SVG poster for seller social sharing.
    function escapePosterText(value) {
      return String(value || "").replace(/[&<>"']/g, function (char) {
        return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[char];
      });
    }
    function posterLine(value, maxLength) {
      const text = String(value || "").replace(/\s+/g, " ").trim();
      return text.length > maxLength ? text.slice(0, maxLength - 1) + "…" : text;
    }
    const posterName = posterLine(store.name, 30);
    const posterCategory = posterLine(store.category || "کسب‌وکار محلی بشرویه", 34);
    const posterDescription = posterLine(store.description || "محصولات و خدمات باکیفیت، نزدیک شما", 52);
    const posterSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1080" viewBox="0 0 1080 1080">' +
      '<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#173f32"/><stop offset="1" stop-color="#286b50"/></linearGradient><linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3d99a"/><stop offset="1" stop-color="#c59a4a"/></linearGradient></defs>' +
      '<rect width="1080" height="1080" rx="72" fill="#f7f5ee"/><rect x="28" y="28" width="1024" height="1024" rx="58" fill="url(#bg)"/>' +
      '<circle cx="900" cy="160" r="210" fill="#ffffff" opacity=".045"/><circle cx="150" cy="900" r="250" fill="#ffffff" opacity=".04"/>' +
      '<path d="M120 270 H960" stroke="url(#gold)" stroke-width="3" opacity=".8"/>' +
      '<text x="540" y="170" text-anchor="middle" direction="rtl" font-family="Tahoma,Arial,sans-serif" font-size="42" font-weight="700" fill="#f4d99c">شهرپلاس | بازار محلی بشرویه</text>' +
      '<text x="540" y="430" text-anchor="middle" direction="rtl" font-family="Tahoma,Arial,sans-serif" font-size="76" font-weight="700" fill="#ffffff">' + escapePosterText(posterName) + '</text>' +
      '<text x="540" y="535" text-anchor="middle" direction="rtl" font-family="Tahoma,Arial,sans-serif" font-size="42" fill="#f3d99a">' + escapePosterText(posterCategory) + '</text>' +
      '<text x="540" y="665" text-anchor="middle" direction="rtl" font-family="Tahoma,Arial,sans-serif" font-size="34" fill="#ffffff">' + escapePosterText(posterDescription) + '</text>' +
      '<rect x="235" y="770" width="610" height="100" rx="50" fill="url(#gold)"/>' +
      '<text x="540" y="835" text-anchor="middle" direction="rtl" font-family="Tahoma,Arial,sans-serif" font-size="36" font-weight="700" fill="#173f32">مشاهده ویترین و راه‌های سفارش</text>' +
      '<text x="540" y="960" text-anchor="middle" direction="rtl" font-family="Tahoma,Arial,sans-serif" font-size="30" fill="#e8eee9">برای دیدن محصولات و خدمات، لینک ویترین را باز کنید</text></svg>';
    const posterPreview = document.createElement("div");
    posterPreview.style.cssText = "max-width:420px;margin:14px auto 4px;padding:10px;border-radius:22px;background:#f4f1e7;border:1px solid #e5dfcf";
    const posterPreviewImage = document.createElement("img");
    posterPreviewImage.alt = "پیش‌نمایش کارت معرفی " + store.name;
    posterPreviewImage.style.cssText = "display:block;width:100%;height:auto;border-radius:15px";
    posterPreviewImage.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(posterSvg);
    posterPreview.appendChild(posterPreviewImage);
    promoCard.appendChild(posterPreview);
    function buildBusinessInviteText() {
      const isOnline = referralType.value === "online";
      const audience = isOnline
        ? "اگر در فضای مجازی محصول می‌فروشید یا خدمات آنلاین ارائه می‌کنید، می‌توانید رایگان در شهرپلاس بشرویه معرفی شوید."
        : "اگر در خانه محصول تولید می‌کنید یا سفارش می‌پذیرید، می‌توانید رایگان در شهرپلاس بشرویه معرفی شوید؛ حتی بدون مغازه.";
      const benefit = isOnline
        ? "یک ویترین محلی برای دیده‌شدن بیشتر و دریافت سفارش از مشتریان بشرویه داشته باشید."
        : "محصولات خانگی‌تان را به مشتریان بیشتری در بشرویه معرفی کنید و راه سفارش را ساده‌تر کنید.";
      return "سلام! 👋\n" + audience + "\n" + benefit +
        "\nثبت درخواست معرفی اولیه رایگان است و پس از بررسی منتشر می‌شود.\n" +
        "برای شروع از لینک اختصاصی من استفاده کنید:\n" + referralUrl.href +
        "\n\nشهرپلاس؛ بازار محلی بشرویه";
    }
    const promoActions = document.createElement("div");
    promoActions.className = "actions";
    promoCard.appendChild(promoActions);
    const shareCustomers = sellerText("button", "معرفی ویترین به مشتری‌ها", promoActions);
    shareCustomers.className = "btn";
    shareCustomers.type = "button";
    const copyCustomers = sellerText("button", "کپی متن استوری و وضعیت", promoActions);
    copyCustomers.className = "member-btn";
    copyCustomers.type = "button";
    const copyBusinessInvite = sellerText("button", "کپی دعوت کسب‌وکارها", promoActions);
    copyBusinessInvite.className = "member-btn";
    copyBusinessInvite.type = "button";
    const downloadPoster = sellerText("button", "دانلود کارت معرفی", promoActions);
    downloadPoster.className = "member-btn";
    downloadPoster.type = "button";
    const sharePoster = sellerText("button", "اشتراک‌گذاری کارت", promoActions);
    sharePoster.className = "member-btn";
    sharePoster.type = "button";
    const promoMessage = sellerText("div", "", promoCard);
    promoMessage.className = "data-status";
    async function copyPromoText(value, successText) {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const helper = document.createElement("textarea");
          helper.value = value;
          helper.style.position = "fixed";
          helper.style.opacity = "0";
          document.body.appendChild(helper);
          helper.select();
          const copied = document.execCommand("copy");
          helper.remove();
          if (!copied) throw new Error("copy_unavailable");
        }
        promoMessage.textContent = successText;
      } catch (_) {
        promoMessage.textContent = "کپی خودکار در دسترس نیست؛ لینک ویترین: " + publicStoreUrl;
      }
    }
    shareCustomers.addEventListener("click", async function () {
      if (navigator.share) {
        try {
          await navigator.share({ title: "معرفی " + store.name + " در شهرپلاس", text: customerPromoText, url: publicStoreUrl });
          promoMessage.textContent = "متن معرفی برای اشتراک‌گذاری آماده شد.";
        } catch (error) {
          if (error && error.name !== "AbortError") promoMessage.textContent = "اشتراک‌گذاری انجام نشد؛ متن آماده را کپی کنید.";
        }
      } else {
        await copyPromoText(customerPromoText, "متن معرفی و لینک ویترین کپی شد؛ آن را در وضعیت یا استوری منتشر کنید.");
      }
    });
    copyCustomers.addEventListener("click", function () {
      copyPromoText(customerPromoText, "متن استوری و وضعیت به همراه لینک ویترین کپی شد.");
    });
    copyBusinessInvite.addEventListener("click", function () {
      copyPromoText(buildBusinessInviteText(), "متن دعوت اختصاصی به همراه لینک معرف کپی شد.");
    });
    async function createPosterPng() {
      const svgBlob = new Blob([posterSvg], {type:"image/svg+xml;charset=utf-8"});
      const svgUrl = URL.createObjectURL(svgBlob);
      try {
        return await new Promise(function (resolve, reject) {
          const image = new Image();
          image.onload = function () {
            const canvas = document.createElement("canvas");
            canvas.width = 1080; canvas.height = 1080;
            const context = canvas.getContext("2d");
            if (!context) { reject(new Error("canvas_unavailable")); return; }
            context.drawImage(image, 0, 0, 1080, 1080);
            canvas.toBlob(function (blob) {
              if (blob) resolve(blob); else reject(new Error("png_export_failed"));
            }, "image/png");
          };
          image.onerror = function () { reject(new Error("poster_render_failed")); };
          image.src = svgUrl;
        });
      } finally {
        URL.revokeObjectURL(svgUrl);
      }
    }
    downloadPoster.addEventListener("click", async function () {
      let blob;
      let extension = "png";
      try { blob = await createPosterPng(); }
      catch (_) { blob = new Blob([posterSvg], {type:"image/svg+xml;charset=utf-8"}); extension = "svg"; }
      const fileUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      const safeName = String(store.name || "shahrplus").replace(/[^\u0600-\u06FF\w-]+/g, "-").replace(/^-+|-+$/g, "").slice(0,48) || "shahrplus";
      link.href = fileUrl;
      link.download = "shahrplus-" + safeName + "-poster." + extension;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(function () { URL.revokeObjectURL(fileUrl); }, 1500);
      promoMessage.textContent = "کارت معرفی ذخیره شد؛ می‌توانید آن را در شبکه‌های اجتماعی منتشر کنید.";
    });
    sharePoster.addEventListener("click", async function () {
      try {
        const blob = await createPosterPng();
        const file = new File([blob], "shahrplus-storefront.png", {type:"image/png"});
        if (navigator.canShare && navigator.canShare({files:[file]}) && navigator.share) {
          await navigator.share({files:[file],title:"معرفی " + store.name + " در شهرپلاس",text:customerPromoText});
          promoMessage.textContent = "کارت تصویری برای اشتراک‌گذاری آماده شد.";
        } else if (navigator.share) {
          await navigator.share({title:"معرفی " + store.name + " در شهرپلاس",text:customerPromoText,url:publicStoreUrl});
          promoMessage.textContent = "لینک معرفی آماده شد؛ برای انتشار تصویر، کارت را دانلود کنید.";
        } else {
          downloadPoster.click();
        }
      } catch (error) {
        if (error && error.name !== "AbortError") promoMessage.textContent = "اشتراک‌گذاری مستقیم تصویر پشتیبانی نشد؛ کارت را دانلود کنید.";
      }
    });

    // Seller-owned public storefront profile editor. RLS keeps status and ownership immutable.
    // A direct public link makes each approved storefront easy to promote outside ShahrPlus.
    const storefrontCard = document.createElement("section");
    storefrontCard.className = "notice";
    panel.appendChild(storefrontCard);
    sellerText("h3", "لینک اختصاصی ویترین شما", storefrontCard);
    sellerText("p", "این لینک را در بیو، استوری، پیام‌رسان‌ها و آگهی‌ها قرار دهید تا مشتری مستقیم وارد صفحه کسب‌وکار شما در شهرپلاس شود.", storefrontCard);
    sellerText("p", "محصولات و خدمات را در بخش مدیریت محصولات همین پنل به ویترین اضافه کنید. آگهی‌های خریدوفروش و درخواست خدمات نیز از مسیر نیازمندی‌ها ثبت می‌شوند.", storefrontCard);
    const addStoreItem = sellerText("button", "＋ ثبت آگهی در نیازمندی‌ها", storefrontCard);
    addStoreItem.className = "btn";
    addStoreItem.type = "button";
    addStoreItem.addEventListener("click", function () {
      const publicSite = $("publicSite");
      if (publicSite) publicSite.style.display = "block";
      panel.style.display = "none";
      const market = document.getElementById("localMarketplace");
      const create = document.getElementById("spCreateAd");
      if (market) market.scrollIntoView({behavior:"smooth",block:"start"});
      if (create) create.click();
    });
    const storefrontUrl = new URL(window.location.pathname || "/", window.location.origin);
    storefrontUrl.search = window.location.search;
    storefrontUrl.hash = "business-" + store.id;
    const storefrontLink = document.createElement("input");
    storefrontLink.className = "field";
    storefrontLink.readOnly = true;
    storefrontLink.value = storefrontUrl.href;
    storefrontLink.setAttribute("aria-label", "لینک عمومی ویترین کسب‌وکار");
    storefrontCard.appendChild(storefrontLink);
    const storefrontActions = document.createElement("div");
    storefrontActions.className = "actions";
    storefrontCard.appendChild(storefrontActions);
    const copyStorefront = sellerText("button", "کپی لینک ویترین", storefrontActions);
    copyStorefront.className = "btn";
    copyStorefront.type = "button";
    const shareStorefront = sellerText("button", "اشتراک‌گذاری ویترین", storefrontActions);
    shareStorefront.className = "member-btn";
    shareStorefront.type = "button";
    const openStorefront = sellerText("a", "مشاهده ویترین عمومی", storefrontActions);
    openStorefront.href = storefrontUrl.href;
    openStorefront.target = "_blank";
    openStorefront.rel = "noopener noreferrer";
    openStorefront.className = "member-btn";
    const storefrontMessage = sellerText("div", "", storefrontCard);
    storefrontMessage.className = "data-status";
    copyStorefront.addEventListener("click", async function () {
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(storefrontUrl.href);
          markStorefrontShared();
          storefrontMessage.textContent = "لینک ویترین کپی شد؛ برای مشتری‌ها بفرستید.";
        } else {
          storefrontLink.focus();
          storefrontLink.select();
          storefrontMessage.textContent = "لینک انتخاب شد؛ گزینه کپی گوشی را بزنید.";
        }
      } catch (_) {
        storefrontLink.focus();
        storefrontLink.select();
        storefrontMessage.textContent = "لینک انتخاب شد؛ گزینه کپی گوشی را بزنید.";
      }
    });
    shareStorefront.addEventListener("click", async function () {
      if (!navigator.share) {
        copyStorefront.click();
        return;
      }
      try {
        await navigator.share({
          title: "ویترین " + store.name + " در شهرپلاس",
          text: "برای مشاهده محصولات و راه‌های ارتباط با " + store.name + " وارد ویترین شهرپلاس شوید:",
          url: storefrontUrl.href
        });
        markStorefrontShared();
        storefrontMessage.textContent = "پنجره اشتراک‌گذاری باز شد.";
      } catch (error) {
        if (error && error.name !== "AbortError") storefrontMessage.textContent = "اشتراک‌گذاری انجام نشد؛ لینک را کپی کنید.";
      }
    });

    const profileCard = document.createElement("section");
    profileCard.className = "notice";
    panel.appendChild(profileCard);
    sellerText("h3", "مدیریت ویترین کسب‌وکار", profileCard);
    sellerText("p", "اطلاعات زیر در صفحه عمومی ویترین شما نمایش داده می‌شود. تغییرات پس از ذخیره در ویترین اعمال می‌شوند.", profileCard);

    function profileField(labelText, value, placeholder, multiline, maxLength) {
      const label = sellerText("label", labelText, profileCard);
      label.style.cssText = "display:block;font-size:13px;font-weight:700;margin:12px 0 5px";
      const field = document.createElement(multiline ? "textarea" : "input");
      field.className = "field";
      field.value = value || "";
      field.placeholder = placeholder || "";
      field.maxLength = maxLength || 300;
      if (multiline) field.rows = 3;
      profileCard.appendChild(field);
      return field;
    }
    const profileName = profileField("نام کسب‌وکار",store.name,"نامی که مشتری می‌شناسد",false,100);
    const profileCategory = profileField("دسته‌بندی",store.category,"مثلاً محصولات خانگی، پوشاک، خدمات",false,80);
    const profileDescription = profileField("معرفی کوتاه",store.description,"چه محصول یا خدمتی ارائه می‌کنید؟",true,700);
    const profileAddress = profileField("نشانی (اختیاری)",store.address,"نشانی یا محدوده فعالیت",false,240);
    const profilePhone = profileField("شماره تماس",store.phone,"مثلاً 0912...",false,20);
    profilePhone.inputMode = "tel";
    const profileWhatsapp = profileField("شماره واتساپ (اختیاری)",store.whatsapp_phone,"در صورت تفاوت با شماره تماس",false,20);
    profileWhatsapp.inputMode = "tel";
    const profileInstagram = profileField("آدرس یا نام کاربری اینستاگرام (اختیاری)",store.instagram_url,"مثلاً yourpage یا https://instagram.com/yourpage",false,240);
    const profileSave = sellerText("button","ذخیره تغییرات ویترین",profileCard);
    profileSave.className = "btn";
    profileSave.type = "button";
    const profileMessage = sellerText("div","",profileCard);
    profileMessage.className = "data-status";
    profileSave.addEventListener("click",async function(){
      const name=profileName.value.trim();
      const category=profileCategory.value.trim();
      const phone=profilePhone.value.trim().replace(/[۰-۹]/g,d=> "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s()-]/g,"");
      const whatsapp=profileWhatsapp.value.trim().replace(/[۰-۹]/g,d=> "۰۱۲۳۴۵۶۷۸۹".indexOf(d)).replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[\s()-]/g,"");
      const instagramRaw=profileInstagram.value.trim();
      let instagram=null;
      if(instagramRaw){
        if(instagramRaw.startsWith("@")) instagram="https://instagram.com/"+instagramRaw.slice(1);
        else if(/^https?:\/\//i.test(instagramRaw)) instagram=instagramRaw;
        else instagram="https://instagram.com/"+instagramRaw.replace(/^\//,"");
        try{
          const parsed=new URL(instagram);
          if(!["instagram.com","www.instagram.com"].includes(parsed.hostname)) throw new Error("invalid instagram");
          instagram=parsed.href;
        }catch(_){profileMessage.textContent="لطفاً لینک یا نام کاربری معتبر اینستاگرام وارد کنید.";return;}
      }
      if(!name || !category){profileMessage.textContent="نام کسب‌وکار و دسته‌بندی را وارد کنید.";return;}
      if(phone && !/^\+?[0-9]{10,15}$/.test(phone)){profileMessage.textContent="شماره تماس باید ۱۰ تا ۱۵ رقم باشد.";return;}
      if(whatsapp && !/^\+?[0-9]{10,15}$/.test(whatsapp)){profileMessage.textContent="شماره واتساپ باید ۱۰ تا ۱۵ رقم باشد.";return;}
      profileSave.disabled=true;
      profileMessage.textContent="در حال ذخیره اطلاعات...";
      try{
        const result=await client.from("stores").update({
          name,category,description:profileDescription.value.trim()||null,
          address:profileAddress.value.trim()||null,phone:phone||null,
          whatsapp_phone:whatsapp||null,instagram_url:instagram
        }).eq("id",store.id).eq("owner_id",currentMemberUser.id).eq("status","approved").select("id").maybeSingle();
        if(result.error) throw result.error;
        if(!result.data) throw new Error("no_store_updated");
        store.name=name;store.category=category;store.description=profileDescription.value.trim();
        store.address=profileAddress.value.trim();store.phone=phone;store.whatsapp_phone=whatsapp;store.instagram_url=instagram;
        status.textContent="صندوق فعال: "+store.name+" | "+store.category;
        profileMessage.textContent="✓ اطلاعات ویترین با موفقیت ذخیره شد.";
        if (typeof refreshSellerLaunchProfile === "function") refreshSellerLaunchProfile();
        if(typeof window.loadPublicData==="function") await window.loadPublicData();
      }catch(error){
        console.error("Store profile update failed:",error);
        profileMessage.textContent=String(error && error.message || "").includes("no_store_updated")
          ?"هیچ تغییری ذخیره نشد؛ ممکن است دسترسی فروشگاه تغییر کرده باشد."
          :"ذخیره اطلاعات انجام نشد. اتصال اینترنت و دسترسی حساب را بررسی کنید.";
      }finally{profileSave.disabled=false;}
    });

    ;

    // Moderated catalog items for the public business storefront.
    const productCard = document.createElement("section");
    productCard.className = "notice";
    panel.appendChild(productCard);
    sellerText("h3", "محصولات و خدمات ویترین", productCard);
    sellerText("p", "محصول را با عکس و قیمت ثبت کنید؛ پس از تأیید مدیریت در ویترین عمومی منتشر می‌شود.", productCard);
    function productField(labelText, placeholder, type, maxLength) {
      const label = sellerText("label", labelText, productCard);
      label.style.cssText = "display:block;font-size:13px;font-weight:700;margin:10px 0 5px";
      const field = document.createElement(type === "textarea" ? "textarea" : "input");
      field.className = "field"; field.placeholder = placeholder || "";
      if (type === "textarea") field.rows = 3; else field.type = type || "text";
      if (maxLength) field.maxLength = maxLength;
      productCard.appendChild(field); return field;
    }
    const productName = productField("نام محصول یا خدمت", "مثلاً کیک خانگی، پوشاک یا تعمیر کولر", "text", 100);
    const productCategory = productField("دسته‌بندی (اختیاری)", "مثلاً خوراکی، پوشاک، خدمات", "text", 60);
    const productDescription = productField("توضیحات کوتاه (اختیاری)", "ویژگی‌ها و شرایط سفارش", "textarea", 700);
    const productPrice = productField("قیمت به تومان (اختیاری)", "خالی بماند یعنی قیمت توافقی", "number");
    productPrice.min = "0"; productPrice.step = "1"; productPrice.inputMode = "numeric";
    const productPriceLabel = productField("متن جایگزین قیمت (اختیاری)", "مثلاً برای قیمت روز پیام دهید", "text", 80);
    sellerText("label", "عکس محصول (JPG، PNG یا WEBP؛ حداکثر ۵ مگابایت)", productCard).style.cssText = "display:block;font-size:12px;margin:10px 0 5px";
    const productPhoto = document.createElement("input");
    productPhoto.type = "file"; productPhoto.accept = "image/jpeg,image/png,image/webp"; productPhoto.className = "field";
    productCard.appendChild(productPhoto);
    const productSave = sellerText("button", "ثبت محصول برای بررسی", productCard);
    productSave.type = "button"; productSave.className = "btn";
    const productMessage = sellerText("div", "", productCard); productMessage.className = "data-status";
    let editingProductId = null;
    const productCancel = sellerText("button", "انصراف از ویرایش", productCard);
    productCancel.type = "button"; productCancel.className = "member-btn"; productCancel.style.display = "none";
    productCancel.addEventListener("click", function(){
      editingProductId = null; productName.value = ""; productCategory.value = ""; productDescription.value = "";
      productPrice.value = ""; productPriceLabel.value = ""; productPhoto.value = "";
      productSave.textContent = "ثبت محصول برای بررسی"; productCancel.style.display = "none";
      productMessage.textContent = "ویرایش لغو شد.";
    });
    sellerText("h4", "محصولات ثبت‌شده شما", productCard).style.cssText = "margin:20px 0 8px;color:#234b37";
    const productList = sellerText("div", "در حال دریافت محصولات...", productCard);
    productList.style.cssText = "display:grid;gap:10px";

    async function loadSellerProducts() {
      productList.textContent = "در حال دریافت محصولات...";
      const result = await client.from("store_products")
        .select("id,name,description,category,price_toman,price_label,photo_path,status,is_active,created_at")
        .eq("store_id", store.id).order("created_at", {ascending:false});
      if (result.error) throw result.error;
      productList.replaceChildren();
      const items = result.data || [];
      if (!items.length) { productList.textContent = "هنوز محصولی ثبت نکرده‌اید؛ اولین محصول را اضافه کنید."; return items; }
      const photoPaths = Array.from(new Set(items.map(function(item){return item.photo_path;}).filter(Boolean)));
      const photoUrls = new Map();
      if (photoPaths.length) {
        const signed = await client.storage.from("store-photos").createSignedUrls(photoPaths, 3600);
        if (signed.error) throw signed.error;
        (signed.data || []).forEach(function(item){if(item.path && item.signedUrl) photoUrls.set(item.path,item.signedUrl);});
      }
      items.forEach(function(item) {
        const card = document.createElement("article");
        card.style.cssText = "border:1px solid #e6e9e1;border-radius:14px;padding:12px;background:#fff";
        productList.appendChild(card);
        if (item.photo_path) {
          const img = document.createElement("img");
          const signedPhotoUrl = photoUrls.get(item.photo_path);
          if (signedPhotoUrl) {
            img.src = signedPhotoUrl;
            img.alt = item.name; img.loading = "lazy";
            img.style.cssText = "width:100%;max-height:170px;object-fit:cover;border-radius:10px";
            card.appendChild(img);
          }
        }
        sellerText("strong", item.name, card).style.cssText = "display:block;margin-top:7px";
        const price = item.price_toman !== null ? Number(item.price_toman).toLocaleString("fa-IR")+" تومان" : item.price_label || "قیمت توافقی";
        sellerText("p", price+" · "+(item.category || "بدون دسته‌بندی"), card).className = "muted";
        const state = item.status === "approved" ? (item.is_active ? "منتشرشده" : "متوقف‌شده") :
          item.status === "pending" ? "در انتظار بررسی مدیریت" : item.status === "rejected" ? "ردشده" : "بایگانی‌شده";
        sellerText("p", state, card).style.cssText = "font-size:12px;color:#6b796f";
        if (item.status === "approved") {
          const toggle = sellerText("button", item.is_active ? "توقف نمایش" : "نمایش دوباره", card);
          toggle.type = "button"; toggle.className = "member-btn";
          toggle.addEventListener("click", async function() {
            toggle.disabled = true;
            try {
              const changed = await client.from("store_products").update({is_active:!item.is_active})
                .eq("id",item.id).eq("store_id",store.id).select("id").maybeSingle();
              if (changed.error || !changed.data) throw changed.error || new Error("not_updated");
              productMessage.textContent = item.is_active ? "محصول از ویترین پنهان شد." : "محصول دوباره نمایش داده می‌شود.";
              await loadSellerProducts();
            } catch (_) { productMessage.textContent = "تغییر وضعیت انجام نشد؛ دوباره تلاش کنید."; toggle.disabled = false; }
          });
          if (item.is_active) {
            const share = sellerText("button", "اشتراک‌گذاری", card);
            share.type = "button"; share.className = "member-btn"; share.style.marginInlineStart = "7px";
            share.addEventListener("click", async function() {
              const url = new URL(window.location.pathname || "/",window.location.origin);
              url.search = window.location.search;
              url.hash = "product-" + item.id;
              const shareUrl = url.href;
              try {
                if (navigator.share) await navigator.share({title:item.name,text:"مشاهده "+item.name+" در ویترین "+store.name+"، شهرپلاس",url:shareUrl});
                else if (navigator.clipboard && navigator.clipboard.writeText) { await navigator.clipboard.writeText(shareUrl); productMessage.textContent = "لینک اختصاصی محصول کپی شد."; }
                else window.prompt("لینک اختصاصی محصول را کپی کنید:",shareUrl);
              } catch(error) { if(error && error.name!=="AbortError") window.prompt("لینک اختصاصی محصول:",shareUrl); }
            });
          }
        } else if (item.status === "pending" || item.status === "rejected") {
          if (item.status === "pending") {
            const edit = sellerText("button", "ویرایش اطلاعات", card);
            edit.type = "button"; edit.className = "member-btn";
            edit.addEventListener("click", function(){
              editingProductId = item.id; productName.value = item.name || ""; productCategory.value = item.category || "";
              productDescription.value = item.description || ""; productPrice.value = item.price_toman == null ? "" : String(item.price_toman);
              productPriceLabel.value = item.price_label || ""; productPhoto.value = "";
              productSave.textContent = "ذخیره اصلاحات و ارسال دوباره"; productCancel.style.display = "inline-flex";
              productMessage.textContent = "اطلاعات را اصلاح کنید؛ عکس قبلی حفظ می‌شود مگر اینکه عکس تازه‌ای انتخاب کنید.";
              productCard.scrollIntoView({behavior:"smooth",block:"start"}); productName.focus();
            });
          }
          const remove = sellerText("button","حذف محصول",card);
          remove.type = "button"; remove.className = "member-btn"; remove.style.cssText = "margin-top:5px;color:#9a493e";
          remove.addEventListener("click",async function() {
            if(!confirm("این محصول حذف شود؟")) return;
            remove.disabled = true;
            try {
              const deleted = await client.from("store_products").delete().eq("id",item.id).eq("store_id",store.id).select("id").maybeSingle();
              if(deleted.error || !deleted.data) throw deleted.error || new Error("not_deleted");
              if(item.photo_path) await client.storage.from("store-photos").remove([item.photo_path]);
              productMessage.textContent = "محصول حذف شد."; await loadSellerProducts();
            } catch(_) { productMessage.textContent = "حذف انجام نشد؛ وضعیت محصول را بررسی کنید."; remove.disabled = false; }
          });
        }
      });
      return items;
    }

    productSave.addEventListener("click",async function() {
      const name=productName.value.trim(), description=productDescription.value.trim();
      const category=productCategory.value.trim(), priceRaw=productPrice.value.trim();
      const priceLabel=productPriceLabel.value.trim(), photo=productPhoto.files && productPhoto.files[0];
      if(name.length<2){productMessage.textContent="نام محصول باید حداقل ۲ نویسه باشد.";return;}
      if(priceRaw && (!/^\d+$/.test(priceRaw) || !Number.isSafeInteger(Number(priceRaw)))){productMessage.textContent="قیمت را به‌صورت عدد صحیح تومان وارد کنید.";return;}
      if(photo && (!["image/jpeg","image/png","image/webp"].includes(photo.type)||photo.size>5*1024*1024)){productMessage.textContent="عکس باید JPG یا PNG یا WEBP و حداکثر ۵ مگابایت باشد.";return;}
      productSave.disabled=true; productMessage.textContent=editingProductId ? "در حال ذخیره اصلاحات..." : "در حال ثبت محصول...";
      let photoPath=null;
      let productSaved=false;
      try {
        if(photo) {
          const ext=photo.type==="image/png"?"png":photo.type==="image/webp"?"webp":"jpg";
          const rid=crypto.randomUUID?crypto.randomUUID():(Date.now().toString(16)+"-"+Math.random().toString(16).slice(2));
          photoPath=currentMemberUser.id+"/products/"+rid+"."+ext;
          const uploaded=await client.storage.from("store-photos").upload(photoPath,photo,{cacheControl:"3600",upsert:false,contentType:photo.type});
          if(uploaded.error) throw uploaded.error;
        }
        if (editingProductId) {
          const previous = (await client.from("store_products").select("photo_path").eq("id",editingProductId).eq("store_id",store.id).eq("status","pending").maybeSingle());
          if (previous.error) throw previous.error;
          if (!previous.data) throw new Error("pending_product_not_found");
          const changed = await client.from("store_products").update({
            name,description:description||null,category:category||null,price_toman:priceRaw?Number(priceRaw):null,
            price_label:priceLabel||null,photo_path:photoPath || previous.data.photo_path,status:"pending"
          }).eq("id",editingProductId).eq("store_id",store.id).eq("status","pending").select("id").maybeSingle();
          if (changed.error || !changed.data) throw changed.error || new Error("product_not_updated");
          productSaved=true;
          if (photoPath && previous.data.photo_path) await client.storage.from("store-photos").remove([previous.data.photo_path]);
          productMessage.textContent="✓ اصلاحات ذخیره شد و محصول دوباره در صف بررسی قرار گرفت.";
          editingProductId=null; productSave.textContent="ثبت محصول برای بررسی"; productCancel.style.display="none";
        } else {
          const saved=await client.from("store_products").insert({
            store_id:store.id,owner_id:currentMemberUser.id,name,description:description||null,
            category:category||null,price_toman:priceRaw?Number(priceRaw):null,
            price_label:priceLabel||null,photo_path:photoPath,status:"pending"
          }).select("id").single();
          if(saved.error) throw saved.error;
          productSaved=true;
          productMessage.textContent="✓ محصول ثبت شد و پس از تأیید مدیریت در ویترین نمایش داده می‌شود.";
        }
        productName.value="";productCategory.value="";productDescription.value="";
        productPrice.value="";productPriceLabel.value="";productPhoto.value="";
        await loadSellerProducts();
      } catch(error) {
        console.error("Product submission failed:",error);
        if(photoPath && !productSaved) { try{await client.storage.from("store-photos").remove([photoPath]);}catch(_){} }
        productMessage.textContent="ثبت محصول انجام نشد؛ اتصال و دسترسی حساب را بررسی کنید.";
      } finally { productSave.disabled=false; }
    });
    loadSellerProducts().catch(function(error){console.warn("Product catalog load failed:",error);productList.textContent="دریافت محصولات ممکن نشد؛ دوباره تلاش کنید.";});

    // Guided launch path for newly approved sellers.
    const launchCard = document.createElement("section");
    launchCard.className = "notice";
    launchCard.style.cssText = "border:1px solid #dce8df;background:linear-gradient(145deg,#f5faf6,#fff)";
    panel.appendChild(launchCard);
    sellerText("h3", "شروع سریع فروش در شهرپلاس", launchCard);
    sellerText("p", "برای اینکه مشتری‌ها راحت‌تر شما را پیدا کنند، این سه قدم کوتاه را انجام دهید.", launchCard);
    const launchProgress = sellerText("p", "در حال بررسی وضعیت ویترین...", launchCard);
    launchProgress.className = "muted";
    const launchSteps = document.createElement("div");
    launchSteps.style.cssText = "display:grid;gap:9px;margin-top:12px";
    launchCard.appendChild(launchSteps);

    function launchStep(number, title, detail, actionLabel, action) {
      const item = document.createElement("div");
      item.style.cssText = "display:flex;align-items:center;gap:10px;padding:10px;background:#fff;border:1px solid #e8eee8;border-radius:12px";
      const badge = sellerText("span", number, item);
      badge.style.cssText = "display:grid;place-items:center;min-width:30px;height:30px;border-radius:50%;background:#e7f0e8;color:#24553a;font-weight:800";
      const body = document.createElement("div");
      body.style.cssText = "flex:1;min-width:0";
      item.appendChild(body);
      sellerText("strong", title, body).style.cssText = "display:block;font-size:13px";
      sellerText("small", detail, body).style.cssText = "display:block;color:#718078;font-size:11px;margin-top:3px";
      const button = sellerText("button", actionLabel, item);
      button.type = "button";
      button.className = "member-btn";
      button.style.cssText = "white-space:nowrap;font-size:11px;padding:8px 10px";
      button.addEventListener("click", action);
      launchSteps.appendChild(item);
      return { badge, button };
    }

    const profileStep = launchStep("۱", "تکمیل ویترین", "نام، دسته‌بندی، راه تماس و معرفی کوتاه", "تکمیل اطلاعات", function () {
      profileCard.scrollIntoView({behavior:"smooth",block:"start"});
      profileName.focus();
    });
    const productStep = launchStep("۲", "ثبت اولین محصول یا خدمت", "محصول پس از تأیید مدیریت در ویترین اختصاصی شما دیده می‌شود", "ثبت محصول", function () {
      productCard.scrollIntoView({behavior:"smooth",block:"start"});
      productName.focus();
    });
    const shareStep = launchStep("۳", "معرفی ویترین به مشتری‌ها", "لینک اختصاصی را در استوری و پیام‌رسان‌ها منتشر کنید", "اشتراک‌گذاری", function () {
      shareStorefront.click();
    });

    function markStorefrontShared() {
      try { localStorage.setItem("shahrplus_storefront_shared_" + store.id, "1"); } catch (_) {}
      markLaunchStep(shareStep, true);
    }

    function markLaunchStep(step, done) {
      if (!done) return;
      step.badge.textContent = "✓";
      step.badge.style.background = "#e1f2e5";
      step.badge.style.color = "#17633a";
      step.button.textContent = "انجام شد";
      step.button.disabled = true;
    }

    function refreshSellerLaunchProfile() {
      const complete = Boolean(profileName.value.trim() && profileCategory.value.trim() &&
        (profilePhone.value.trim() || profileWhatsapp.value.trim()) && profileDescription.value.trim());
      markLaunchStep(profileStep, complete);
      if (complete) launchProgress.textContent = "اطلاعات پایه ویترین شما کامل است؛ حالا محصولات را منتشر و ویترین را معرفی کنید.";
    }
    const profileComplete = Boolean(store.name && store.category &&
      (store.phone || store.whatsapp_phone) && store.description);
    markLaunchStep(profileStep, profileComplete);
    try {
      if (localStorage.getItem("shahrplus_storefront_shared_" + store.id) === "1") markLaunchStep(shareStep, true);
    } catch (_) {}
    let publishedCount = 0;
    let listingStatusKnown = false;
    try {
      const listingCount = await client.from("store_products")
        .select("id", {count:"exact",head:true})
        .eq("store_id", store.id)
        .eq("status", "approved")
        .eq("is_active", true);
      if (listingCount.error) throw listingCount.error;
      publishedCount = Number(listingCount.count || 0);
      listingStatusKnown = true;
      markLaunchStep(productStep, publishedCount > 0);
      launchProgress.textContent = publishedCount > 0
        ? "عالی! " + publishedCount.toLocaleString("fa-IR") + " محصول یا خدمت تأییدشده در ویترین شما منتشر شده است."
        : "هنوز محصول یا خدمت تأییدشده‌ای در ویترین ندارید؛ قدم دوم را انجام دهید.";
    } catch (error) {
      console.warn("Seller launch checklist could not load listings:", error);
      launchProgress.textContent = "برای شروع، اطلاعات ویترین را کامل کنید و اولین محصول یا خدمت را ثبت کنید.";
    }
    if (profileComplete) launchProgress.textContent += " اطلاعات پایه ویترین هم کامل است.";

    // A lightweight growth coach based only on fields and counts already available to this seller.
    const growthCard = document.createElement("section");
    growthCard.className = "notice";
    growthCard.style.cssText = "margin-top:14px;border:1px solid #dce6f2;background:linear-gradient(145deg,#f5f8ff,#fff)";
    panel.appendChild(growthCard);
    sellerText("h3", "دستیار رشد کسب‌وکار شما", growthCard);
    sellerText("p", "چند پیشنهاد عملی بر اساس وضعیت فعلی ویترین شما؛ این پیشنهادها فقط از اطلاعات همین فروشگاه استفاده می‌کنند.", growthCard);
    const growthItems = document.createElement("div");
    growthItems.style.cssText = "display:grid;gap:9px";
    growthCard.appendChild(growthItems);
    function growthTip(title, detail, actionLabel, action) {
      const item = document.createElement("div");
      item.style.cssText = "padding:11px;background:#fff;border:1px solid #e5eaf2;border-radius:12px";
      sellerText("strong", title, item).style.cssText = "display:block;font-size:13px";
      sellerText("small", detail, item).style.cssText = "display:block;color:#687789;font-size:12px;line-height:1.8;margin:4px 0 8px";
      const button = sellerText("button", actionLabel, item);
      button.type = "button";
      button.className = "member-btn";
      button.style.cssText = "font-size:12px;padding:7px 11px";
      button.addEventListener("click", action);
      growthItems.appendChild(item);
    }
    if (!profileDescription.value.trim()) {
      growthTip("معرفی کوتاه بنویسید", "در دو جمله بگویید چه محصول یا خدمتی ارائه می‌کنید و مشتری چرا باید شما را انتخاب کند.", "نوشتن معرفی", function () {
        profileCard.scrollIntoView({behavior:"smooth",block:"start"});
        profileDescription.focus();
      });
    } else if (profileDescription.value.trim().length < 80) {
      growthTip("معرفی ویترین را کامل‌تر کنید", "توضیح دقیق‌تر درباره محصولات، محدوده خدمات و مزیت شما می‌تواند به تصمیم مشتری کمک کند.", "بهبود توضیحات", function () {
        profileCard.scrollIntoView({behavior:"smooth",block:"start"});
        profileDescription.focus();
      });
    }
    if (!profilePhone.value.trim() && !profileWhatsapp.value.trim()) {
      growthTip("راه تماس اضافه کنید", "وقتی راه ارتباطی روشن باشد، مشتری راحت‌تر برای سفارش یا پرسیدن قیمت اقدام می‌کند.", "افزودن راه تماس", function () {
        profileCard.scrollIntoView({behavior:"smooth",block:"start"});
        profilePhone.focus();
      });
    }
    if (listingStatusKnown && publishedCount === 0) {
      growthTip("اولین محصول یا خدمت را منتشر کنید", "یک مورد پرفروش یا نمونه‌کار واقعی را با عکس روشن، عنوان دقیق و قیمت یا شرایط سفارش ثبت کنید.", "ثبت محصول یا خدمت", function () {
        productCard.scrollIntoView({behavior:"smooth",block:"start"});
        productName.focus();
      });
    } else if (listingStatusKnown && publishedCount > 0 && publishedCount < 4) {
      growthTip("ویترین را متنوع‌تر کنید", "چند محصول یا خدمت اصلی دیگر اضافه کنید تا مشتری پیش از تماس انتخاب بیشتری داشته باشد.", "افزودن مورد جدید", function () {
        productCard.scrollIntoView({behavior:"smooth",block:"start"});
        productName.focus();
      });
    }
    let growthShared = false;
    try { growthShared = localStorage.getItem("shahrplus_storefront_shared_" + store.id) === "1"; } catch (_) {}
    if (!growthShared) {
      growthTip("ویترین را به مشتری‌های احتمالی معرفی کنید", "لینک ویترین را برای چند مشتری قبلی یا در وضعیت و استوری خود بفرستید.", "اشتراک‌گذاری ویترین", function () {
        shareStorefront.click();
      });
    }
    if (!growthItems.children.length) {
      sellerText("p", "عالی است! اطلاعات پایه و ویترین شما وضعیت خوبی دارد. حالا محصولات را به‌روز نگه دارید و لینک ویترین را در کانال‌های ارتباطی خود منتشر کنید.", growthCard);
    }

    // Seller discount request form: submissions remain pending until admin approval.
    const discountCard = document.createElement("div");
    discountCard.className = "notice";
    panel.appendChild(discountCard);
    sellerText("h3", "تعریف تخفیف فروشگاه", discountCard);
    sellerText("p", "پس از تأیید مدیریت، تخفیف در مرحله صندوق محاسبه می‌شود و فقط پس از تأیید فروشنده ثبت خواهد شد.", discountCard);
    const discountTitle = document.createElement("input");
    discountTitle.className = "field";
    discountTitle.maxLength = 120;
    discountTitle.placeholder = "عنوان تخفیف (مثلاً تخفیف ویژه اعضا)";
    discountTitle.value = "تخفیف ویژه اعضای شهرپلاس";
    discountCard.appendChild(discountTitle);
    const discountPercent = document.createElement("input");
    discountPercent.className = "field";
    discountPercent.type = "number";
    discountPercent.min = "1";
    discountPercent.max = "100";
    discountPercent.step = "1";
    discountPercent.placeholder = "درصد تخفیف (مثلاً 10)";
    discountCard.appendChild(discountPercent);
    const discountDescription = document.createElement("textarea");
    discountDescription.className = "field";
    discountDescription.rows = 2;
    discountDescription.maxLength = 500;
    discountDescription.placeholder = "توضیحات یا شرایط استفاده (اختیاری)";
    discountCard.appendChild(discountDescription);
    const discountMinimum = document.createElement("input");
    discountMinimum.className = "field";
    discountMinimum.type = "number";
    discountMinimum.min = "0";
    discountMinimum.step = "1000";
    discountMinimum.placeholder = "حداقل مبلغ خرید به تومان (اختیاری)";
    discountCard.appendChild(discountMinimum);
    const discountSubmit = sellerText("button", "ارسال تخفیف برای تأیید مدیریت", discountCard);
    discountSubmit.className = "btn";
    discountSubmit.type = "button";
    const discountMessage = sellerText("div", "", discountCard);
    discountMessage.className = "data-status";
    discountSubmit.addEventListener("click", async function () {
      const title = discountTitle.value.trim();
      const percent = Number(discountPercent.value);
      const minimum = discountMinimum.value.trim() ? Number(discountMinimum.value) : null;
      if (!title || !Number.isInteger(percent) || percent < 1 || percent > 100) {
        discountMessage.textContent = "عنوان و درصد تخفیف بین ۱ تا ۱۰۰ را وارد کنید.";
        return;
      }
      if (minimum !== null && (!Number.isFinite(minimum) || minimum < 0)) {
        discountMessage.textContent = "حداقل خرید معتبر نیست.";
        return;
      }
      discountSubmit.disabled = true;
      discountMessage.textContent = "در حال ثبت درخواست...";
      try {
        const saved = await client.from("discounts").insert({
          store_id: store.id,
          title: title,
          description: discountDescription.value.trim() || null,
          discount_percent: percent,
          minimum_purchase: minimum,
          status: "pending"
        });
        if (saved.error) throw saved.error;
        discountMessage.textContent = "درخواست تخفیف ثبت شد و پس از تأیید مدیریت فعال می‌شود.";
        discountTitle.value = "تخفیف ویژه اعضای شهرپلاس";
        discountPercent.value = "";
        discountDescription.value = "";
        discountMinimum.value = "";
      } catch (error) {
        console.error("Discount request failed:", error);
        discountMessage.textContent = "ثبت درخواست ناموفق بود: " + (error.message || "خطای نامشخص");
      } finally {
        discountSubmit.disabled = false;
      }
    });

    const ownDiscounts = await client.from("discounts")
      .select("title,discount_percent,status,valid_from,valid_until")
      .eq("store_id", store.id)
      .order("created_at", { ascending: false });
    if (ownDiscounts.error) {
      console.warn("Could not load seller discounts:", ownDiscounts.error);
    } else {
      const list = sellerText("div", "", discountCard);
      list.className = "muted";
      if (!ownDiscounts.data || !ownDiscounts.data.length) {
        list.textContent = "هنوز تخفیفی برای این فروشگاه ثبت نشده است.";
      } else {
        list.textContent = ownDiscounts.data.map(function (item) {
          const state = item.status === "approved" ? "فعال/تأییدشده" :
            item.status === "pending" ? "در انتظار تأیید" :
            item.status === "rejected" ? "ردشده" : "غیرفعال";
          return item.title + " — " + Number(item.discount_percent).toLocaleString("fa-IR") + "٪ — " + state;
        }).join(" | ");
      }
    }

    const card = document.createElement("div");
    card.className = "notice";
    panel.appendChild(card);
    sellerText("h3", "اسکن کارت عضویت", card);
    sellerText("p", "دوربین را یک‌بار روشن کنید. برای مشتری‌های بعدی نیازی به توقف یا شروع دوباره نیست.", card);

    const scannerBox = document.createElement("div");
    scannerBox.id = "sellerQrReader";
    scannerBox.style.cssText = "width:100%;max-width:420px;margin:15px auto;overflow:hidden;border-radius:14px;background:#102f26";
    card.appendChild(scannerBox);

    const controls = document.createElement("div");
    controls.className = "actions";
    card.appendChild(controls);
    const startButton = sellerText("button", "روشن‌کردن دوربین صندوق", controls);
    startButton.className = "action";
    startButton.type = "button";
    const stopButton = sellerText("button", "توقف دوربین", controls);
    stopButton.className = "action";
    stopButton.type = "button";
    stopButton.disabled = true;

    const resultBox = sellerText("div", "صندوق آماده راه‌اندازی است.", card);
    resultBox.className = "data-status";
    resultBox.style.cssText = "padding:20px;border-radius:16px;font-size:17px;font-weight:bold;min-height:76px;display:flex;align-items:center;justify-content:center;text-align:center";
    resultBox.setAttribute("aria-live", "assertive");

    let scanBusy = false;
    let lastToken = "";
    let pendingToken = "";
    let pendingPreview = null;
    let pendingRequestId = null;

    const saleBox = document.createElement("div");
    saleBox.className = "notice";
    saleBox.style.display = "none";
    card.appendChild(saleBox);
    sellerText("h3", "ثبت خرید و محاسبه تخفیف", saleBox);
    const saleInfo = sellerText("p", "", saleBox);
    saleInfo.className = "muted";
    const purchaseInput = document.createElement("input");
    purchaseInput.className = "field";
    purchaseInput.type = "number";
    purchaseInput.inputMode = "numeric";
    purchaseInput.min = "1";
    purchaseInput.step = "1";
    purchaseInput.placeholder = "مبلغ خرید به تومان";
    saleBox.appendChild(purchaseInput);
    const calculation = sellerText("div", "پس از واردکردن مبلغ خرید، مبلغ تخفیف نمایش داده می‌شود.", saleBox);
    calculation.className = "data-status";
    const confirmSale = sellerText("button", "تأیید و ثبت نهایی تخفیف", saleBox);
    confirmSale.className = "btn";
    confirmSale.type = "button";
    confirmSale.disabled = true;
    const cancelSale = sellerText("button", "لغو این اسکن", saleBox);
    cancelSale.className = "member-btn";
    cancelSale.type = "button";
    cancelSale.style.marginRight = "8px";

    function toman(value) {
      return Math.round(Number(value) || 0).toLocaleString("fa-IR") + " تومان";
    }
    function refreshCalculation() {
      const amount = Number(purchaseInput.value);
      if (!pendingPreview || !Number.isSafeInteger(amount) || amount <= 0) {
        calculation.textContent = "مبلغ خرید را به تومان وارد کنید.";
        confirmSale.disabled = true;
        return;
      }
      const minimum = Number(pendingPreview.minimum_purchase_toman || 0);
      if (amount < minimum) {
        calculation.textContent = "حداقل خرید برای این تخفیف " + toman(minimum) + " است.";
        confirmSale.disabled = true;
        return;
      }
      const off = Math.round(amount * Number(pendingPreview.discount_percent) / 100);
      calculation.textContent = "مبلغ خرید: " + toman(amount) + " | تخفیف: " +
        toman(off) + " | قابل پرداخت: " + toman(amount - off);
      confirmSale.disabled = false;
    }
    purchaseInput.addEventListener("input", refreshCalculation);
    cancelSale.addEventListener("click", function () {
      pendingToken = "";
      pendingPreview = null;
      pendingRequestId = null;
      purchaseInput.disabled = false;
      purchaseInput.value = "";
      saleBox.style.display = "none";
      showScanResult("اسکن لغو شد؛ هیچ تخفیفی ثبت نشده است.", "warning");
    });
    confirmSale.addEventListener("click", async function () {
      if (!pendingToken || !pendingPreview) return;
      const amount = Number(purchaseInput.value);
      if (!Number.isSafeInteger(amount) || amount <= 0) return;
      confirmSale.disabled = true;
      cancelSale.disabled = true;
      purchaseInput.disabled = true;
      showScanResult("در حال ثبت نهایی خرید...", "warning");
      try {
        if (!pendingRequestId) pendingRequestId = crypto.randomUUID();
        const result = await client.rpc("confirm_membership_discount", {
          p_token: pendingToken,
          p_purchase_amount_toman: amount,
          p_request_id: pendingRequestId
        });
        if (result.error) throw result.error;
        const data = result.data || {};
        showScanResult("✓ تخفیف با موفقیت ثبت شد\n" +
          (data.member_name || pendingPreview.member_name || "عضو شهرپلاس") +
          "\nمبلغ خرید: " + toman(data.purchase_amount_toman) +
          "\nمبلغ تخفیف: " + toman(data.discount_amount_toman) +
          "\nمبلغ قابل پرداخت: " + toman(data.final_amount_toman), "success");
        saleBox.style.display = "none";
        pendingToken = "";
        pendingPreview = null;
        pendingRequestId = null;
        purchaseInput.value = "";
      } catch (error) {
        console.error("ShahrPlus final redemption failed:", error);
        const msg = String(error && error.message || "");
        showScanResult(msg.includes("already_redeemed_today")
          ? "این عضو امروز از تخفیف این فروشگاه استفاده کرده است."
          : msg.includes("minimum_purchase_not_met")
            ? "مبلغ خرید به حداقل لازم نمی‌رسد."
            : "ثبت نهایی انجام نشد. وضعیت کارت را بررسی کنید؛ برای جلوگیری از ثبت تکراری، دوباره با همان فرم تلاش کنید.", "error");
        confirmSale.disabled = false;
        cancelSale.disabled = false;
      }
    });

    function extractMembershipToken(value) {
      const raw = String(value || "").trim();
      const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
      if (uuidPattern.test(raw)) return raw;
      try {
        const url = new URL(raw);
        if (url.origin !== window.location.origin || !/\/verify\.html$/i.test(url.pathname)) return null;
        const token = decodeURIComponent(url.hash.replace(/^#/, "").trim());
        return uuidPattern.test(token) ? token : null;
      } catch (_) {
        return null;
      }
    }

    function showScanResult(message, kind) {
      resultBox.textContent = message;
      if (kind === "success") {
        resultBox.style.background = "#e2f5e8";
        resultBox.style.color = "#175a31";
      } else if (kind === "warning") {
        resultBox.style.background = "#fff4d6";
        resultBox.style.color = "#805b08";
      } else {
        resultBox.style.background = "#fde8e8";
        resultBox.style.color = "#9a2828";
      }
    }

    startButton.addEventListener("click", async function () {
      if (sellerScannerRunning) return;
      startButton.disabled = true;
      showScanResult("در حال فعال‌سازی دوربین...", "warning");
      try {
        if (!window.Html5Qrcode) throw new Error("ابزار اسکن بارگذاری نشده؛ اینترنت را بررسی و صفحه را تازه‌سازی کنید.");
        if (!sellerScanner) sellerScanner = new Html5Qrcode("sellerQrReader");
        await sellerScanner.start(
          { facingMode: "environment" },
          { fps: 12, qrbox: { width: 230, height: 230 }, aspectRatio: 1 },
          async function (decodedText) {
            const token = extractMembershipToken(decodedText);
            if (scanBusy || pendingToken || (token && token === lastToken)) return;
            scanBusy = true;
            if (!token) {
              showScanResult("این QR مربوط به کارت عضویت شهرپلاس نیست.", "error");
              window.setTimeout(function () { scanBusy = false; }, 1400);
              return;
            }
            lastToken = token;

            showScanResult("در حال بررسی اعتبار عضویت؛ هنوز هیچ تخفیفی ثبت نمی‌شود...", "warning");
            try {
              const preview = await client.rpc("preview_membership_discount", { p_token: token });
              if (preview.error) throw preview.error;
              const data = preview.data || {};
              const memberName = data.member_name || "عضو شهرپلاس";
              if (!data.valid) {
                showScanResult(data.message || "عضویت معتبر نیست؛ تخفیف اعمال نشود.", "error");
              } else if (data.already_redeemed) {
                showScanResult(memberName + "\nاین عضو امروز از تخفیف این فروشگاه استفاده کرده است.", "warning");
              } else if (!data.discount_available) {
                showScanResult(memberName + "\nعضویت معتبر است؛ اما تخفیف فعالی برای این فروشگاه وجود ندارد.", "warning");
              } else {
                pendingToken = token;
                pendingPreview = data;
                pendingRequestId = null;
                purchaseInput.disabled = false;
                saleInfo.textContent = "عضویت معتبر است: " + memberName +
                  " | تخفیف " + Number(data.discount_percent).toLocaleString("fa-IR") +
                  "٪ | حداقل خرید: " + toman(data.minimum_purchase_toman || 0);
                purchaseInput.value = "";
                saleBox.style.display = "block";
                refreshCalculation();
                showScanResult("✓ عضویت معتبر است. مبلغ خرید را وارد کنید؛ هنوز تخفیفی ثبت نشده است.", "success");
              }
            } catch (error) {
              console.error("ShahrPlus redemption failed:", error);
              showScanResult("اتصال یا اعتبارسنجی ناموفق بود؛ تخفیف را خودکار تأیید نکنید. دوباره تلاش کنید.", "error");
            } finally {
              window.setTimeout(function () {
                scanBusy = false;
                lastToken = "";
                if (sellerScannerRunning && resultBox.isConnected) {
                  // Keep the last result visible; the camera remains ready for the next customer.
                }
              }, 1800);
            }
          },
          function () {}
        );
        sellerScannerRunning = true;
        stopButton.disabled = false;
        startButton.textContent = "دوربین روشن است";
        showScanResult("دوربین روشن است؛ QR کارت مشتری بعدی را مقابل دوربین بگیرید.", "success");
      } catch (error) {
        console.error(error);
        showScanResult("دوربین فعال نشد: " + error.message + "؛ مجوز دوربین مرورگر را بررسی کنید.", "error");
        startButton.disabled = false;
      }
    });

    stopButton.addEventListener("click", async function () {
      await stopSellerScanner();
      stopButton.disabled = true;
      startButton.disabled = false;
      startButton.textContent = "روشن‌کردن دوربین صندوق";
      showScanResult("دوربین متوقف شد.", "warning");
    });

    const note = sellerText("p", "برای استفاده روزانه، همین صفحه را روی گوشی ثابت پشت صندوق باز نگه دارید. مدیر فروشگاه یک‌بار وارد می‌شود؛ صندوق‌دار فقط کارت‌ها را اسکن می‌کند.", panel);
    note.className = "muted";
  }

  window.showSellerPanel = showSellerPanel;

  // Refresh public data after the module hooks are installed.
  if (typeof window.loadPublicData === "function") window.loadPublicData();

  // If an administrator session was restored by index.html before this
  // module loaded, reload the admin data now so seller applications appear.
  const adminPanel = $("adminPanel");
  if (adminPanel && adminPanel.style.display !== "none" &&
      typeof adminUser !== "undefined" && adminUser &&
      typeof window.loadAdminData === "function") {
    window.loadAdminData();
  }
})();