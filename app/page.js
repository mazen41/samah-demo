"use client";
import {useEffect,useMemo,useState} from "react";
import {IMG} from "./images";
const PHONES=["01091941111","01037877778","01227888323"];
const GOWNS=[
{id:1,img:IMG["g1.jpg"],cat:"bridal",ar:"فستان الملكة — بال جاون مطرّز",en:"The Queen — beaded ballgown",rent:32000,buy:135000,noteAr:"تطريز كريستال كامل · طرحة طويلة · تاج",noteEn:"Full crystal beadwork · long veil · tiara"},
{id:2,img:IMG["g2.jpg"],cat:"bridal",ar:"ميرميد مطرّز بالخرز",en:"Beaded mermaid",rent:26000,buy:98000,noteAr:"قصّة ميرميد · ذيل طويل · تطريز يدوي",noteEn:"Mermaid cut · long train · hand beadwork"},
{id:3,img:IMG["g7.jpg"],cat:"bridal",ar:"عروس الحديقة — ذيل ورد",en:"Garden bride — floral train",rent:22000,buy:84000,noteAr:"أكمام طويلة · ذيل مزخرف بالورد",noteEn:"Long sleeves · floral-edged train"},
{id:4,img:IMG["g6.jpg"],cat:"bridal",ar:"ميرميد فضي لامع",en:"Silver sequinned mermaid",rent:24000,buy:92000,noteAr:"ترتر فضي · قابل للتقفيل للمحجبات عند الطلب",noteEn:"Silver sequins · modest closing on request"},
{id:5,img:IMG["g5.jpg"],cat:"bridal",ar:"حورية البحر — دانتيل",en:"Lace mermaid couture",rent:28000,buy:110000,noteAr:"دانتيل وخرز · ياقة عالية مطرّزة",noteEn:"Lace & beads · high beaded collar"},
{id:6,img:IMG["g9.jpg"],cat:"evening",ar:"سهرة هيرميتاج",en:"Evening couture piece",rent:14000,buy:52000,noteAr:"سهرة راقية · قصّة انسيابية",noteEn:"Refined evening · fluid silhouette"},
{id:7,img:IMG["g8.jpg"],cat:"evening",ar:"سهرة الدرج الرخامي",en:"Marble-staircase evening",rent:16000,buy:61000,noteAr:"تطريز لامع · ذيل انسيابي",noteEn:"Shimmering beadwork · flowing train"},
];
const GOV=["الجيزة","القاهرة","الإسكندرية","القليوبية","المنوفية","الغربية","الدقهلية","الشرقية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","مطروح","شمال سيناء","جنوب سيناء","الوادي الجديد"];
const GOV_EN=["Giza","Cairo","Alexandria","Qalyubia","Monufia","Gharbia","Dakahlia","Sharqia","Beheira","Kafr El Sheikh","Damietta","Port Said","Ismailia","Suez","Fayoum","Beni Suef","Minya","Assiut","Sohag","Qena","Luxor","Aswan","Red Sea","Matrouh","North Sinai","South Sinai","New Valley"];
const T={
ar:{dir:"rtl",book:"احجزي موعدك",cat:"الكتالوج",salon:"الصالون",faq:"أسئلة",contact:"تواصل",eyebrow:"هوت كوتور · الشيخ زايد",h1a:"فستانك يبدأ",h1b:"بموعد، لا برسالة.",lead:"بدل ما تسألي «بكام؟ إيجار ولا بيع؟» في الكومنتات — شوفي الفساتين، قارني الإيجار بالشراء، واحجزي بروفة خاصة في صالون سماح مهران بالشيخ زايد، وادفعي عربون الحجز أونلاين.",see:"شوفي الفساتين",stats:[["1.1M+","متابعة إنستجرام"],["الشيخ زايد","الصالون"],["إيجار / شراء","لكل فستان"]],catH:"إيجار ولا شراء؟ القرار بالأرقام",catS:"كل فستان له سعر إيجار وسعر شراء واضحين. بدّلي بينهم وقارني — الأسعار تقديرية للعرض التجريبي وتتأكد في البروفة حسب المقاس والتعديلات.",rent:"إيجار",buy:"شراء",all:"الكل",bridal:"زفاف",evening:"سهرة",demo:"تجريبي",perRent:"إيجار ليلة الفرح",perBuy:"شراء نهائي",altR:"أو شراء بـ",altB:"أو إيجار بـ",egp:"ج.م",choose:"احجزي بروفة لهذا الفستان",salonH:"صالون على شكل بيضاوي",salonS:"المراية الدائرية العملاقة، والكوات المضيئة، والفساتين المعلّقة كلوحات — هذا هو بيت سماح مهران الجديد في الشيخ زايد. الصور حقيقية من حسابها.",stepsH:"من الموعد ليوم الفرح",steps:[["احجزي موعد","اختاري الفستان واليوم والساعة وادفعي عربون ٢٠٪ أونلاين."],["بروفة خاصة","قياس وتجربة في غرفة البروفة، وتحديد التعديلات مع الفريق."],["التعديل والضبط","ضبط المقاس والتطريز قبل الفرح بوقت كافٍ."],["الاستلام","إيجار: استلام قبل الفرح وإرجاع بعده. شراء: الفستان يبقى ذكرى العمر."]],bookH:"حجز موعد + عربون",bookS:"املئي البيانات وادفعي عربون الحجز (٢٠٪ من قيمة الإيجار أو الشراء). التأكيد يظهر هنا فورًا برقم حجز — من غير نسخ رسائل ولا انتظار رد.",name:"الاسم بالكامل",email:"البريد الإلكتروني",phone:"رقم الموبايل",addr:"العنوان",gov:"المحافظة / الموقع",wed:"تاريخ الفرح",appt:"تاريخ البروفة",slot:"الساعة",mode:"إيجار أم شراء؟",pay:"طريقة دفع العربون",payOpts:["بطاقة بنكية","إنستا باي","نقدًا في الصالون"],notes:"ملاحظات (مقاس، تقفيل، لون…)",total:"القيمة الكاملة",deposit:"عربون الحجز ٢٠٪",rest:"المتبقي عند الاستلام",submit:"تأكيد الحجز ودفع العربون",err:"من فضلك أكملي كل الخانات المطلوبة بصيغة صحيحة.",doneH:"تم حجز موعدك ✓",doneS:"رقم الحجز",doneP:"سنتصل بك على الرقم المسجل لتأكيد الموعد. احتفظي برقم الحجز.",faqH:"قبل ما تحجزي",faqs:[["الإيجار يشمل إيه؟","الفستان مضبوطًا على مقاسك للبروفة الأخيرة، والطرحة عند توفرها مع الموديل. التنظيف بعد الإرجاع على الصالون."],["أقدر أشتري فستان إيجار؟","أيوه — كل موديل في الكتالوج له سعر شراء، ولو قررتِ بعد البروفة يُخصم العربون من قيمة الشراء."],["العربون قابل للاسترداد؟","في هذا العرض التجريبي: إلغاء قبل البروفة بـ٧٢ ساعة يسترد العربون كاملًا. السياسة النهائية يحددها الصالون."],["فيه تقفيل للمحجبات؟","موديلات كتير قابلة للتقفيل والتعديل — اكتبي طلبك في ملاحظات الحجز."]],contactH:"ثلاثة أرقام، صالون واحد",contactS:"الأرقام من بايو إنستجرام الرسمي. اتصلي أو احجزي أونلاين من هنا.",call:"اتصال بالصالون",foot:"عرض تجريبي غير رسمي أُعدّ لعرض فكرة موقع حجز. الصور الحقيقية من منشورات @samahmahrancouture العامة، والأسعار تقديرية تجريبية وليست أسعار الصالون الفعلية."},
en:{dir:"ltr",book:"Book appointment",cat:"Catalogue",salon:"The Salon",faq:"FAQ",contact:"Contact",eyebrow:"Haute Couture · Sheikh Zayed",h1a:"Your dress begins",h1b:"with an appointment.",lead:"Instead of asking “how much? rent or buy?” in the comments — browse the gowns, compare rent vs buy, book a private fitting at Samah Mahran's Sheikh Zayed salon, and pay the booking deposit online.",see:"Browse gowns",stats:[["1.1M+","Instagram followers"],["Sheikh Zayed","The salon"],["Rent / Buy","Every gown"]],catH:"Rent or buy? Decide with numbers",catS:"Every gown shows both a rent and a buy price. Toggle and compare — prices are estimated for this demo and confirmed at your fitting.",rent:"Rent",buy:"Buy",all:"All",bridal:"Bridal",evening:"Evening",demo:"demo",perRent:"wedding-night rental",perBuy:"own it forever",altR:"or buy for",altB:"or rent for",egp:"EGP",choose:"Book a fitting for this gown",salonH:"An oval salon",salonS:"The giant circular mirror, illuminated alcoves, gowns hung like paintings — Samah Mahran's new Sheikh Zayed home. Photos are real, from her account.",stepsH:"From appointment to wedding day",steps:[["Book","Pick the gown, day and time; pay a 20% deposit online."],["Private fitting","Try it in the fitting room; agree alterations with the team."],["Alterations","Fit and beadwork adjusted well before the wedding."],["Collection","Rent: collect before, return after. Buy: keep it forever."]],bookH:"Appointment + deposit",bookS:"Fill in your details and pay the booking deposit (20% of rent or buy). Confirmation appears here instantly with a booking code — no copied messages, no waiting for a reply.",name:"Full name",email:"Email",phone:"Mobile number",addr:"Address",gov:"Governorate / location",wed:"Wedding date",appt:"Fitting date",slot:"Time",mode:"Rent or buy?",pay:"Deposit payment",payOpts:["Bank card","InstaPay","Cash at salon"],notes:"Notes (size, modest closing, colour…)",total:"Full value",deposit:"Booking deposit 20%",rest:"Balance on collection",submit:"Confirm & pay deposit",err:"Please complete all required fields correctly.",doneH:"Appointment booked ✓",doneS:"Booking code",doneP:"We will call your registered number to confirm. Keep your booking code.",faqH:"Before you book",faqs:[["What does rental include?","The gown fitted to you at the final fitting, plus veil where the model includes one. Cleaning after return is on the salon."],["Can I buy a rental gown?","Yes — every model lists a buy price, and your deposit is deducted if you decide after the fitting."],["Is the deposit refundable?","In this demo: cancel 72h before the fitting for a full refund. Final policy is set by the salon."],["Modest / hijab closing?","Many models can be closed and altered — note it in your booking."]],contactH:"Three numbers, one salon",contactS:"Numbers from the official Instagram bio. Call, or book online here.",call:"Call the salon",foot:"Unofficial demo concept for a booking website. Real photos from public @samahmahrancouture posts; prices are estimated demo figures, not the salon's actual prices."}};
export default function Page(){
const [lang,setLang]=useState("ar");const t=T[lang];
const [mode,setMode]=useState("rent");const [filter,setFilter]=useState("all");
const [sel,setSel]=useState(GOWNS[0]);const [done,setDone]=useState(null);const [err,setErr]=useState("");
const [f,setF]=useState({name:"",email:"",phone:"",addr:"",gov:GOV[0],wed:"",appt:"",slot:"14:00",pay:0,notes:""});
useEffect(()=>{document.documentElement.lang=lang;document.documentElement.dir=t.dir},[lang]);
const list=useMemo(()=>GOWNS.filter(g=>filter==="all"||g.cat===filter),[filter]);
const price=mode==="rent"?sel.rent:sel.buy, dep=Math.round(price*.2);
const fmt=n=>n.toLocaleString(lang==="ar"?"ar-EG":"en-US");
function submit(e){e.preventDefault();
 if(!f.name.trim()||!/^\S+@\S+\.\S+$/.test(f.email)||f.phone.replace(/\D/g,"").length<10||!f.addr.trim()||!f.wed||!f.appt){setErr(t.err);return}
 setErr("");setDone("SM-"+Math.random().toString(36).slice(2,8).toUpperCase());}
const inp=(k,type="text")=>(<input type={type} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})} required/>);
return(<div>
<header className="top"><div className="wrap topin">
<a className="logo serif" href="#">SAMAH MAHRAN<small>HAUTE COUTURE · سماح مهران</small></a>
<nav className="nav"><a href="#cat">{t.cat}</a><a href="#salon">{t.salon}</a><a href="#faq">{t.faq}</a><a href="#contact">{t.contact}</a></nav>
<div style={{display:"flex",gap:8}}><button className="lang" onClick={()=>setLang(lang==="ar"?"en":"ar")}>{lang==="ar"?"EN":"عربي"}</button>
<a href="#book"><button className="btn em">{t.book}</button></a></div></div></header>

<main className="wrap">
<section className="hero"><div>
<p className="eyebrow">{t.eyebrow}</p>
<h1 className="serif">{t.h1a}<br/><em>{t.h1b}</em></h1>
<p className="lead">{t.lead}</p>
<div className="cta"><a href="#book"><button className="btn em">{t.book}</button></a><a href="#cat"><button className="btn ghost">{t.see}</button></a></div>
<div className="stats">{t.stats.map(s=><div key={s[1]}><b>{s[0]}</b><span>{s[1]}</span></div>)}</div>
</div><div className="arch heroimg"><img src={IMG["g1.jpg"]} alt="Samah Mahran bridal gown"/></div></section>

<section className="sec" id="cat"><p className="eyebrow">{t.cat}</p><h2 className="serif">{t.catH}</h2><p className="sub">{t.catS}</p>
<div className="toggle"><button className={mode==="rent"?"on":""} onClick={()=>setMode("rent")}>{t.rent}</button><button className={mode==="buy"?"on":""} onClick={()=>setMode("buy")}>{t.buy}</button></div>
<div className="chips">{[["all",t.all],["bridal",t.bridal],["evening",t.evening]].map(c=><button key={c[0]} className={"chip "+(filter===c[0]?"on":"")} onClick={()=>setFilter(c[0])}>{c[1]}</button>)}</div>
<div className="grid">{list.map(g=>{const p=mode==="rent"?g.rent:g.buy,alt=mode==="rent"?g.buy:g.rent;return(
<article className="card" key={g.id}><div className="ph"><img src={g.img} alt={g.en}/></div><div className="bd">
<h3 className="serif">{lang==="ar"?g.ar:g.en}</h3><p className="meta">{lang==="ar"?g.noteAr:g.noteEn}</p>
<p className="price">{fmt(p)} {t.egp} <span className="demo">{t.demo}</span><br/><small>{mode==="rent"?t.perRent:t.perBuy}</small></p>
<p className="alt">{mode==="rent"?t.altR:t.altB} {fmt(alt)} {t.egp}</p>
<a href="#book" onClick={()=>setSel(g)}><button className="btn">{t.choose}</button></a>
</div></article>)})}</div></section>

<section className="sec" id="salon"><p className="eyebrow">{t.salon}</p><h2 className="serif">{t.salonH}</h2><p className="sub">{t.salonS}</p>
<div className="salon"><figure><img src={IMG["g3.jpg"]} alt="Samah Mahran salon oval alcoves"/></figure><figure><img src={IMG["g4.jpg"]} alt="Samah Mahran salon circular mirror"/></figure></div>
<h2 className="serif" style={{marginTop:48}}>{t.stepsH}</h2>
<div className="steps">{t.steps.map((s,i)=><div className="step" key={s[0]}><b className="serif">0{i+1}</b><h3>{s[0]}</h3><p>{s[1]}</p></div>)}</div></section>

<section className="sec" id="book"><div className="book"><div>
<p className="eyebrow" style={{color:"#d9b978"}}>{t.book}</p><h2 className="serif">{t.bookH}</h2><p className="sub">{t.bookS}</p>
<div className="sel"><img src={sel.img} alt=""/><div><b className="serif" style={{fontSize:21}}>{lang==="ar"?sel.ar:sel.en}</b><br/><span>{mode==="rent"?t.rent:t.buy} · {fmt(price)} {t.egp} <span className="demo">{t.demo}</span></span></div></div>
<div className="sum" style={{marginTop:16}}>{t.total} <b>{fmt(price)} {t.egp}</b><br/>{t.deposit} <b>{fmt(dep)} {t.egp}</b><br/>{t.rest} <b>{fmt(price-dep)} {t.egp}</b></div>
</div>
{done?<div className="done"><h3 className="serif" style={{fontSize:30}}>{t.doneH}</h3><p>{t.doneS}: <b dir="ltr">{done}</b><br/>{lang==="ar"?sel.ar:sel.en} · {mode==="rent"?t.rent:t.buy} · {f.appt} {f.slot}<br/>{t.deposit}: {fmt(dep)} {t.egp} — {t.payOpts[f.pay]}<br/>{t.doneP}</p></div>
:<form onSubmit={submit}>
<div><label>{t.name} *</label>{inp("name")}</div>
<div><label>{t.email} *</label>{inp("email","email")}</div>
<div><label>{t.phone} *</label>{inp("phone","tel")}</div>
<div><label>{t.gov} *</label><select value={f.gov} onChange={e=>setF({...f,gov:e.target.value})}>{GOV.map((g,i)=><option key={g} value={g}>{lang==="ar"?g:GOV_EN[i]}</option>)}</select></div>
<div className="full"><label>{t.addr} *</label>{inp("addr")}</div>
<div><label>{t.wed} *</label>{inp("wed","date")}</div>
<div><label>{t.appt} *</label>{inp("appt","date")}</div>
<div><label>{t.slot}</label><select value={f.slot} onChange={e=>setF({...f,slot:e.target.value})}>{["12:00","14:00","16:00","18:00","20:00"].map(s=><option key={s}>{s}</option>)}</select></div>
<div><label>{t.mode}</label><select value={mode} onChange={e=>setMode(e.target.value)}><option value="rent">{t.rent} — {fmt(sel.rent)} {t.egp}</option><option value="buy">{t.buy} — {fmt(sel.buy)} {t.egp}</option></select></div>
<div><label>{t.pay}</label><select value={f.pay} onChange={e=>setF({...f,pay:+e.target.value})}>{t.payOpts.map((p,i)=><option key={p} value={i}>{p}</option>)}</select></div>
<div><label>{t.notes}</label><input value={f.notes} onChange={e=>setF({...f,notes:e.target.value})}/></div>
{err&&<p className="err full">{err}</p>}
<button className="btn em full" type="submit">{t.submit} · {fmt(dep)} {t.egp}</button>
</form>}
</div></section>

<section className="sec faq" id="faq"><p className="eyebrow">{t.faq}</p><h2 className="serif">{t.faqH}</h2>
{t.faqs.map(q=><details key={q[0]}><summary>{q[0]}</summary><p>{q[1]}</p></details>)}</section>

<section className="sec" id="contact"><p className="eyebrow">{t.contact}</p><h2 className="serif">{t.contactH}</h2><p className="sub">{t.contactS} <a href="https://www.instagram.com/samahmahrancouture" target="_blank" rel="noreferrer" style={{fontWeight:800,color:"#0c5a45"}}>@samahmahrancouture</a></p>
<div className="phones">{PHONES.map(p=><a key={p} href={"tel:+2"+p}>{p}<span>{t.call} · {lang==="ar"?"الشيخ زايد":"Sheikh Zayed"}</span></a>)}</div></section>
</main>
<footer><div className="wrap"><b className="serif" style={{fontSize:22,color:"#f6f1e8"}}>SAMAH MAHRAN — HAUTE COUTURE</b><br/>{t.foot}</div></footer>
</div>);}
