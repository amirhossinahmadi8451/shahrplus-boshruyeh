const SUPABASE_URL = "https://ppwwrdexukgwwkgevyra.supabase.co";
const SUPABASE_KEY = "sb_publishable_wgUJe4lb8li66KOGoia2A_7o83o1mf";
const SITE = "https://shahrplus-boshruyeh.pages.dev";

const esc = (value = "") => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
}[c]));
const plain = (value = "") => String(value).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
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
const jsonLd = value => JSON.stringify(value).replace(/</g,"\\u003c");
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

export async function onRequestGet({params}) {
  const id = String(params.id || "");
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) {
    return new Response("صفحه پیدا نشد",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  }
  const productUrl = SUPABASE_URL + "/rest/v1/store_products?id=eq." + encodeURIComponent(id) +
    "&status=eq.approved&is_active=eq.true&select=id,store_id,name,description,category,price_toman,price_label,photo_path&limit=1";
  const response = await fetch(productUrl,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
  if (!response.ok) return new Response("در حال حاضر دریافت اطلاعات ممکن نیست",{status:503});
  const rows = await response.json();
  if (!rows.length) return new Response("محصول پیدا نشد",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  const p = rows[0];
  const photo = await signProductPhoto(p.photo_path);
  const storeUrl = SUPABASE_URL + "/rest/v1/public_stores?id=eq." + encodeURIComponent(p.store_id) +
    "&select=id,name,category,city,phone,whatsapp_phone,instagram_url&limit=1";
  const storeResponse = await fetch(storeUrl,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
  if (!storeResponse.ok) return new Response("اطلاعات کسب‌وکار فعلاً در دسترس نیست",{status:503});
  const storeRows = await storeResponse.json();
  if (!storeRows.length) return new Response("کسب‌وکار پیدا نشد",{status:404});
  const s = storeRows[0];
  const name = plain(p.name) || "محصول محلی";
  const storeName = plain(s.name) || "کسب‌وکار بشرویه";
  const description = plain(p.description) || (name + " از " + storeName + " در شهرپلاس بشرویه.");
  const city = plain(s.city) || "بشرویه";
  const price = p.price_toman !== null ? Number(p.price_toman).toLocaleString("fa-IR") + " تومان" : plain(p.price_label) || "قیمت توافقی";
  const canonical = SITE + "/mahsool/" + id;
  const title = name + " | " + storeName + " - شهرپلاس";
  const summary = (description + " | " + price + " | سفارش از " + storeName + " در " + city).slice(0,300);
  const instagramUrl = safeInstagramUrl(s.instagram_url);
  const contacts = [
    s.phone ? '<a class="btn" href="tel:'+esc(s.phone)+'">تماس با فروشنده</a>' : "",
    s.whatsapp_phone ? '<a class="btn" href="https://wa.me/'+esc(String(s.whatsapp_phone).replace(/[^0-9]/g,""))+'" rel="nofollow noopener noreferrer">سفارش در واتساپ</a>' : "",
    instagramUrl ? '<a class="btn alt" href="'+esc(instagramUrl)+'" rel="nofollow noopener noreferrer">اینستاگرام فروشنده</a>' : ""
  ].filter(Boolean).join("");
  const schema = {"@context":"https://schema.org","@type":"Product","name":name,"description":description,
    "image":photo ? [photo] : undefined,"sku":id,"url":canonical,
    "brand":{"@type":"Brand","name":storeName},
    "offers":{"@type":"Offer","url":canonical,"priceCurrency":"IRR",
      "price":p.price_toman !== null ? String(BigInt(p.price_toman) * 10n) : undefined,
      "availability":"https://schema.org/InStock","seller":{"@type":"LocalBusiness","name":storeName}}};
  const body = '<div class="kicker">محصول و خدمات بشرویه</div>'+
    (photo ? '<img src="'+esc(photo)+'" alt="'+esc(name)+'" style="width:100%;max-height:420px;object-fit:cover;border-radius:18px;margin:15px 0">' : '')+
    '<h1>'+esc(name)+'</h1><div class="meta"><span class="tag">'+esc(p.category || "محصول محلی")+'</span><span class="tag">'+esc(city)+'</span></div>'+
    '<h2 style="color:#98783c">'+esc(price)+'</h2><p>'+esc(description)+'</p><aside class="trust-note"><strong>✓ فروشنده تأییدشده برای انتشار در شهرپلاس</strong>درخواست این کسب‌وکار برای انتشار در شهرپلاس بررسی و تأیید شده است. این تأیید، احراز هویت قطعی یا تضمین کیفیت، اصالت کالا، بازپرداخت و انجام سفارش نیست. پیش از واریز وجه، موجودی، مشخصات، مبلغ نهایی و شرایط تحویل را مستقیم با فروشنده هماهنگ کنید.</aside>'+
    '<p>ارائه‌دهنده: <a href="'+SITE+'/kasbokar/'+encodeURIComponent(s.id)+'">'+esc(storeName)+'</a></p>'+
    '<div class="actions">'+contacts+'<a class="btn alt" href="'+SITE+'/kasbokar/'+encodeURIComponent(s.id)+'">مشاهده ویترین فروشنده</a><a class="btn alt" href="'+SITE+'">بازار شهرپلاس</a></div>';
  return new Response(`<!doctype html><html lang="fa" dir="rtl"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(summary)}">
<meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="${canonical}">
<meta property="og:locale" content="fa_IR"><meta property="og:type" content="product"><meta property="og:site_name" content="شهرپلاس">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(summary)}"><meta property="og:url" content="${canonical}">
${photo ? '<meta property="og:image" content="'+esc(photo)+'">' : ''}<meta name="twitter:card" content="${photo ? 'summary_large_image' : 'summary'}">
<meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(summary)}">
<script type="application/ld+json">${jsonLd(schema)}</script>
<style>*{box-sizing:border-box}body{margin:0;background:#f7f5ef;color:#172c25;font:16px/2 Tahoma,Arial,sans-serif}header{background:#102f28;color:white;padding:18px max(20px,calc((100vw - 850px)/2));font-weight:bold}header a{color:#e7d39f;text-decoration:none}.wrap{max-width:850px;margin:34px auto;padding:0 18px}article{background:#fffefa;border:1px solid #e8e5dc;border-radius:24px;padding:clamp(22px,5vw,42px);box-shadow:0 18px 48px #102f2810}.kicker{color:#927642;font-size:12px;font-weight:bold}h1{font-size:clamp(25px,5vw,38px);line-height:1.6;margin:8px 0 12px}p{color:#596b61}.meta,.actions{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.tag{background:#edf2eb;border-radius:99px;padding:5px 13px;font-size:13px}.trust-note{margin:20px 0 4px;padding:15px 17px;border:1px solid #dce8d9;border-radius:15px;background:#f2f7ef;color:#405d49;font-size:13px;line-height:2}.trust-note strong{display:block;color:#24523a;margin-bottom:3px}.btn{display:inline-block;background:#174d3a;color:white;text-decoration:none;border-radius:99px;padding:10px 18px}.btn.alt{background:#e9e2ce;color:#25382f}footer{text-align:center;color:#77847d;font-size:12px;padding:28px}</style></head><body>
<header><a href="/">شهرپلاس</a> | بازار محلی بشرویه</header><main class="wrap"><article>${body}</article></main><footer>شهرپلاس؛ نیازمندی‌ها و معرفی کسب‌وکارهای بشرویه</footer></body></html>`,
    {headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=300, s-maxage=900","x-content-type-options":"nosniff"}});
}
