const SUPABASE_URL = "https://ppwwrdexukgwwkgevyra.supabase.co";
const SUPABASE_KEY = "sb_publishable_wgUJe4lb8li66KOGoia2A_7o83o1mf";
const SITE = "https://shahrplus-boshruyeh.pages.dev";

const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));
const plain = (value = "") => String(value).replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
const safeInstagramUrl = value => {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const candidate = raw.startsWith("@")
    ? "https://www.instagram.com/" + raw.slice(1)
    : /^https?:\/\//i.test(raw) ? raw : "https://www.instagram.com/" + raw.replace(/^\/+/, "");
  try {
    const url = new URL(candidate);
    if (!["instagram.com","www.instagram.com"].includes(url.hostname.toLowerCase()) || url.username || url.password || url.port) return "";
    url.protocol = "https:";
    url.hostname = "www.instagram.com";
    return url.href;
  } catch (_) { return ""; }
};
async function signProductPhoto(path) {
  if (!path) return "";
  const encoded = String(path).split("/").map(encodeURIComponent).join("/");
  try {
    const response = await fetch(SUPABASE_URL + "/storage/v1/object/sign/store-photos/" + encoded, {
      method:"POST",
      headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY,"Content-Type":"application/json"},
      body:JSON.stringify({expiresIn:3600})
    });
    if (!response.ok) return "";
    const data = await response.json();
    const signed = data.signedURL || data.signedUrl || "";
    if (!signed) return "";
    return signed.startsWith("http") ? signed :
      signed.startsWith("/storage/v1/") ? SUPABASE_URL + signed : SUPABASE_URL + "/storage/v1" + signed;
  } catch (_) { return ""; }
}
const jsonLd = value => JSON.stringify(value).replace(/</g, "\\u003c");

function page({title, description, canonical, body, schema}) {
  const safeTitle = esc(title);
  const safeDescription = esc(description);
  return new Response(`<!doctype html>
<html lang="fa" dir="rtl">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${safeTitle}</title><meta name="description" content="${safeDescription}">
<meta name="robots" content="index,follow,max-image-preview:large">
<link rel="canonical" href="${canonical}">
<meta property="og:locale" content="fa_IR"><meta property="og:type" content="business.business">
<meta property="og:site_name" content="شهرپلاس"><meta property="og:title" content="${safeTitle}">
<meta property="og:description" content="${safeDescription}"><meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary"><meta name="twitter:title" content="${safeTitle}">
<meta name="twitter:description" content="${safeDescription}">
<script type="application/ld+json">${jsonLd(schema)}</script>
<style>
*{box-sizing:border-box}body{margin:0;background:#f7f5ef;color:#172c25;font:16px/2 Tahoma,Arial,sans-serif}
header{background:#102f28;color:white;padding:18px max(20px,calc((100vw - 850px)/2));font-weight:bold}
header a{color:#e7d39f;text-decoration:none}.wrap{max-width:850px;margin:34px auto;padding:0 18px}
article{background:#fffefa;border:1px solid #e8e5dc;border-radius:24px;padding:clamp(22px,5vw,42px);box-shadow:0 18px 48px #102f2810}
.kicker{color:#927642;font-size:12px;font-weight:bold}h1{font-size:clamp(25px,5vw,38px);line-height:1.6;margin:8px 0 12px}
p{color:#596b61}.meta{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.tag{background:#edf2eb;border-radius:99px;padding:5px 13px;font-size:13px}
.trust-note{margin:22px 0 4px;padding:15px 17px;border:1px solid #dce8d9;border-radius:15px;background:#f2f7ef;color:#405d49;font-size:13px;line-height:2}.trust-note strong{display:block;color:#24523a;margin-bottom:3px}
.actions{display:flex;gap:10px;flex-wrap:wrap;margin-top:26px}.btn{display:inline-block;background:#174d3a;color:white;text-decoration:none;border-radius:99px;padding:10px 18px}
.btn.alt{background:#e9e2ce;color:#25382f}.product-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:12px;margin:18px 0}.product-card{display:block;border:1px solid #e8e5dc;border-radius:16px;padding:11px;background:#fff;color:inherit;text-decoration:none}.product-card img{width:100%;height:150px;object-fit:cover;border-radius:11px}.product-card h3{font-size:15px;margin:8px 0 3px;color:#203b30}.product-card p{font-size:12px;margin:4px 0}.product-price{font-weight:bold;color:#98783c}.products-title{font-size:22px;margin:28px 0 8px;color:#173d30}footer{text-align:center;color:#77847d;font-size:12px;padding:28px}
</style></head><body>
<header><a href="/">شهرپلاس</a> | بازار محلی بشرویه</header>
<main class="wrap"><article>${body}</article></main>
<footer>شهرپلاس؛ نیازمندی‌ها و معرفی کسب‌وکارهای بشرویه</footer>
</body></html>`, {headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=900","x-content-type-options":"nosniff"}});
}

export async function onRequestGet({params}) {
  const id = String(params.id || "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return new Response("صفحه پیدا نشد", {status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  }
  const url = SUPABASE_URL + "/rest/v1/public_stores?id=eq." + encodeURIComponent(id) +
    "&select=id,name,category,city,address,description,business_type,instagram_url,whatsapp_phone,phone&limit=1";
  const result = await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
  if (!result.ok) return new Response("در حال حاضر دریافت اطلاعات ممکن نیست", {status:503});
  const rows = await result.json();
  if (!rows.length) return new Response("کسب‌وکار پیدا نشد", {status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  const s = rows[0];
  const productsUrl = SUPABASE_URL + "/rest/v1/store_products?store_id=eq." + encodeURIComponent(id) +
    "&status=eq.approved&is_active=eq.true&select=id,name,description,category,price_toman,price_label,photo_path&order=sort_order.asc,created_at.desc&limit=40";
  let products = [];
  try {
    const productsResponse = await fetch(productsUrl,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
    if (productsResponse.ok) products = await productsResponse.json();
  } catch (error) {
    console.warn("Store product catalog unavailable:",error);
  }
  await Promise.all(products.map(async function(p){ p.photo_url = await signProductPhoto(p.photo_path); }));
  const name = plain(s.name) || "کسب‌وکار محلی";
  const category = plain(s.category);
  const city = plain(s.city) || "بشرویه";
  const description = plain(s.description) || (name + "؛ معرفی کسب‌وکار و راه‌های ارتباط در شهرپلاس بشرویه.");
  const title = name + " | " + category + " در " + city + " - شهرپلاس";
  const desc = (description + " معرفی، نشانی و راه‌های ارتباط با " + name + " در شهرپلاس.").slice(0,300);
  const canonical = SITE + "/kasbokar/" + id;
  const instagramUrl = safeInstagramUrl(s.instagram_url);
  const contacts = [
    s.phone ? '<a class="btn" href="tel:'+esc(s.phone)+'">تماس تلفنی</a>' : "",
    s.whatsapp_phone ? '<a class="btn" href="https://wa.me/'+esc(String(s.whatsapp_phone).replace(/[^0-9]/g,""))+'">واتساپ</a>' : "",
    instagramUrl ? '<a class="btn alt" rel="nofollow noopener noreferrer" href="'+esc(instagramUrl)+'">اینستاگرام</a>' : ""
  ].filter(Boolean).join("");
  const productCards = products.map(function(p) {
    const photo = p.photo_url || "";
    const price = p.price_toman !== null ? Number(p.price_toman).toLocaleString("fa-IR") + " تومان" : plain(p.price_label) || "قیمت توافقی";
    return '<a class="product-card" href="'+SITE+'/mahsool/'+encodeURIComponent(p.id)+'">' +
      (photo ? '<img src="'+esc(photo)+'" alt="'+esc(p.name)+'" loading="lazy">' : '') +
      '<h3>'+esc(p.name)+'</h3><p>'+esc(p.category || "محصول یا خدمت")+'</p><p class="product-price">'+esc(price)+'</p></a>';
  }).join("");
  const productSection = products.length
    ? '<h2 class="products-title">محصولات و خدمات این کسب‌وکار</h2><div class="product-grid">'+productCards+'</div>'
    : '<h2 class="products-title">محصولات و خدمات</h2><p>محصولی برای نمایش ثبت نشده است.</p>';
  const body = '<div class="kicker">ویترین کسب‌وکار بشرویه</div><h1>'+esc(name)+'</h1><div class="meta"><span class="tag">'+esc(category)+'</span><span class="tag">'+esc(city)+'</span><span class="tag">تأیید انتشار شهرپلاس</span></div><p>'+esc(description)+'</p><aside class="trust-note"><strong>✓ تأیید انتشار در شهرپلاس</strong>این کسب‌وکار پس از بررسی درخواست و اطلاعات ثبت‌شده، برای نمایش در شهرپلاس تأیید شده است. این بررسی به معنی احراز هویت قطعی، تضمین کیفیت کالا یا خدمات، یا تضمین پرداخت و انجام سفارش نیست؛ پیش از پرداخت، جزئیات سفارش را مستقیم با فروشنده هماهنگ کنید.</aside>' +
    (s.address ? '<p><strong>نشانی یا محدوده فعالیت:</strong> '+esc(s.address)+'</p>' : '') +
    productSection + '<div class="actions">'+contacts+'<a class="btn alt" href="'+SITE+'/#business-'+encodeURIComponent(id)+'">مشاهده در شهرپلاس</a></div>';
  const schema = {"@context":"https://schema.org","@type":"LocalBusiness","name":name,"description":description,"url":canonical,"address":s.address?{"@type":"PostalAddress","streetAddress":s.address,"addressLocality":city,"addressRegion":"خراسان جنوبی","addressCountry":"IR"}:{"@type":"PostalAddress","addressLocality":city,"addressRegion":"خراسان جنوبی","addressCountry":"IR"},"areaServed":city,
    "hasOfferCatalog":{"@type":"OfferCatalog","name":"محصولات و خدمات "+name,"itemListElement":products.map(function(p){return {"@type":"OfferCatalog","name":plain(p.name),"url":SITE+"/mahsool/"+encodeURIComponent(p.id)};})}};
  return page({title,description:desc,canonical,body,schema});
}
