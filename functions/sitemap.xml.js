const SUPABASE_URL="https://ppwwrdexukgwwkgevyra.supabase.co";
const SUPABASE_KEY="sb_publishable_wgUJe4lb8li66KOGoia2A_7o83o1mf";
const SITE="https://shahrplus-boshruyeh.pages.dev";
const xml=v=>String(v).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&apos;");

async function read(path){
  const r=await fetch(SUPABASE_URL+"/rest/v1/"+path,{headers:{apikey:SUPABASE_KEY,Authorization:"Bearer "+SUPABASE_KEY}});
  if(!r.ok) throw new Error("Public sitemap source unavailable");
  return r.json();
}
export async function onRequestGet(){
  try{
    const [stores,ads]=await Promise.all([
      read("public_stores?select=id&limit=5000"),
      read("marketplace_ads?status=eq.approved&expires_at=gt."+encodeURIComponent(new Date().toISOString())+"&select=id,updated_at&order=updated_at.desc&limit=5000")
    ]);
    const urls=[SITE+"/",SITE+"/kasbokar-hanegi"];
    for(const s of stores) urls.push(SITE+"/kasbokar/"+encodeURIComponent(s.id));
    for(const a of ads) urls.push(SITE+"/agahi/"+encodeURIComponent(a.id));
    const body='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+
      urls.map((loc,i)=>'<url><loc>'+xml(loc)+'</loc><changefreq>'+(i===0?"daily":"weekly")+'</changefreq><priority>'+(i===0?"1.0":"0.7")+'</priority></url>').join("\n")+
      '\n</urlset>';
    return new Response(body,{headers:{"content-type":"application/xml; charset=utf-8","cache-control":"public, max-age=300, s-maxage=900","x-content-type-options":"nosniff"}});
  }catch(error){
    return new Response("Sitemap temporarily unavailable",{status:503,headers:{"content-type":"text/plain; charset=utf-8","cache-control":"no-store"}});
  }
}
