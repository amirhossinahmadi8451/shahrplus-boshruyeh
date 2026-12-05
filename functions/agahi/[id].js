const SUPABASE_URL = "https://ppwwrdexukgwwkgevyra.supabase.co";
const SUPABASE_KEY = "sb_publishable_wgUJe4lb8li66KOGoia2A_7o83o1mf";
const SITE = "https://shahrplus-boshruyeh.pages.dev";
const esc = (v="") => String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const plain = (v="") => String(v).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
const digits = v => String(v).replace(/\B(?=(\d{3})+(?!\d))/g,",");
const ld = v => JSON.stringify(v).replace(/</g,"\\u003c");

export async function onRequestGet({params}) {
  const id=String(params.id||"");
  if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) return new Response("صفحه پیدا نشد",{status:404});
  const url=SUPABASE_URL+"/rest/v1/marketplace_ads?id=eq."+encodeURIComponent(id)+"&status=eq.approved&expires_at=gt."+encodeURIComponent(new Date().toISOString())+"&select=id,title,description,category,ad_type,price_toman,city,contact_phone,whatsapp_phone,created_at&limit=1";
  const result=await fetch(url,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
  if(!result.ok) return new Response("در حال حاضر دریافت اطلاعات ممکن نیست",{status:503});
  const rows=await result.json();
  if(!rows.length) return new Response("آگهی پیدا نشد یا اعتبار آن به پایان رسیده است",{status:404,headers:{"content-type":"text/plain; charset=utf-8"}});
  const a=rows[0], titleText=plain(a.title)||"آگهی محلی";
  const city=plain(a.city)||"بشرویه", category=plain(a.category), desc=plain(a.description)||"آگهی ثبت‌شده در نیازمندی‌های شهرپلاس.";
  const price=a.price_toman!==null&&a.price_toman!==undefined?digits(a.price_toman)+" تومان":"برای قیمت تماس بگیرید";
  const title=titleText+" | "+category+" در "+city+" - نیازمندی شهرپلاس";
  const description=(desc+" "+price+"؛ آگهی در شهرپلاس بشرویه.").slice(0,300);
  const canonical=SITE+"/agahi/"+id;
  const faDigits = v => String(v||"").replace(/[۰-۹٠-٩]/g,d=>{const n="۰۱۲۳۴۵۶۷۸۹".indexOf(d);return String(n>=0?n:"٠١٢٣٤٥٦٧٨٩".indexOf(d));});
  const safePhone = v => faDigits(v).replace(/[^0-9+]/g,"");
  const waNumber = faDigits(a.whatsapp_phone||a.contact_phone).replace(/[^0-9]/g,"").replace(/^0/,"98");
  const contact = a.contact_phone && safePhone(a.contact_phone).length>=10 ? '<a class="btn" href="tel:'+esc(safePhone(a.contact_phone))+'">تماس با آگهی‌دهنده</a>' : "";
  const whatsapp = waNumber.length>=10 ? '<a class="btn alt" href="https://wa.me/'+esc(waNumber)+'" target="_blank" rel="noopener noreferrer">پیام واتساپ</a>' : "";
  const body='<div class="kicker">نیازمندی‌های محلی بشرویه</div><h1>'+esc(titleText)+'</h1><div class="meta"><span class="tag">'+esc(category)+'</span><span class="tag">'+esc(city)+'</span><span class="tag">'+esc(a.ad_type||"آگهی")+'</span></div><h2>'+esc(price)+'</h2><p>'+esc(desc)+'</p><div class="actions">'+contact+whatsapp+'<a class="btn alt" href="'+SITE+'/#agahi-'+encodeURIComponent(id)+'">مشاهده در شهرپلاس</a><button class="btn alt" id="shareAd" type="button">اشتراک‌گذاری آگهی</button></div>';
  const schema={"@context":"https://schema.org","@type":"Product","name":titleText,"description":desc,"category":category,"url":canonical,"offers":{"@type":"Offer","price":a.price_toman===null?undefined:String(BigInt(a.price_toman)*10n),"priceCurrency":"IRR","availability":"https://schema.org/InStock","url":canonical,"seller":{"@type":"Organization","name":"آگهی‌دهنده در شهرپلاس"}}};
  if(schema.offers.price===undefined) delete schema.offers.price;
  return new Response('<!doctype html><html lang="fa" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><meta name="robots" content="index,follow,max-image-preview:large"><link rel="canonical" href="'+canonical+'"><meta property="og:locale" content="fa_IR"><meta property="og:type" content="product"><meta property="og:site_name" content="شهرپلاس"><meta property="og:title" content="'+esc(title)+'"><meta property="og:description" content="'+esc(description)+'"><meta property="og:url" content="'+canonical+'"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="'+esc(title)+'"><meta name="twitter:description" content="'+esc(description)+'"><script type="application/ld+json">'+ld(schema)+'</script><style>*{box-sizing:border-box}body{margin:0;background:#f7f5ef;color:#172c25;font:16px/2 Tahoma,Arial,sans-serif}header{background:#102f28;color:white;padding:18px max(20px,calc((100vw - 850px)/2));font-weight:bold}header a{color:#e7d39f;text-decoration:none}.wrap{max-width:850px;margin:34px auto;padding:0 18px}article{background:#fffefa;border:1px solid #e8e5dc;border-radius:24px;padding:clamp(22px,5vw,42px);box-shadow:0 18px 48px #102f2810}.kicker{color:#927642;font-size:12px;font-weight:bold}h1{font-size:clamp(25px,5vw,38px);line-height:1.6;margin:8px 0 12px}p{color:#596b61}.meta,.actions{display:flex;gap:10px;flex-wrap:wrap;margin:20px 0}.tag{background:#edf2eb;border-radius:99px;padding:5px 13px;font-size:13px}.btn{display:inline-block;background:#174d3a;color:white;text-decoration:none;border-radius:99px;padding:10px 18px}.btn.alt{background:#e9e2ce;color:#25382f}footer{text-align:center;color:#77847d;font-size:12px;padding:28px}</style></head><body><header><a href="/">شهرپلاس</a> | بازار محلی بشرویه</header><main class="wrap"><article>'+body+'</article></main><footer>شهرپلاس؛ نیازمندی‌ها و معرفی کسب‌وکارهای بشرویه</footer><script>(function(){const b=document.getElementById("shareAd");if(!b)return;const data={title:'+JSON.stringify(titleText)+',text:'+JSON.stringify(titleText+" | "+price+" · نیازمندی‌های بشرویه در شهرپلاس")+',url:location.href};b.addEventListener("click",async function(){try{if(navigator.share){await navigator.share(data);return;}if(navigator.clipboard&&navigator.clipboard.writeText){await navigator.clipboard.writeText(data.url);b.textContent="لینک کپی شد ✓";return;}window.prompt("لینک آگهی را کپی کنید:",data.url);}catch(e){if(e.name!=="AbortError")window.prompt("لینک آگهی:",data.url);}});})();</script></body></html>',{headers:{"content-type":"text/html; charset=utf-8","cache-control":"public, max-age=180, s-maxage=600","x-content-type-options":"nosniff"}});
}
