"use client";
import {useMemo,useState} from "react";
const cats=["Fashion","Food","Beauty","Tech","Fitness","Business","Education","Comedy"];
const tones=["Viral","Emotional","Funny","Premium","Urgent"];
export default function Home(){
 const [topic,setTopic]=useState("ঈদের জন্য নতুন পাঞ্জাবি কালেকশন");
 const [cat,setCat]=useState("Fashion"); const [tone,setTone]=useState("Viral");
 const [lang,setLang]=useState("Bangla"); const [copied,setCopied]=useState("");
 const hooks=useMemo(()=>{const t=topic||"your product";
  if(lang==="Bangla")return [`থামুন! ${t} নিয়ে এই ভুলটা সবাই করছে 😱`,`মাত্র ৩০ সেকেন্ডে ${t}-এর আসল সত্যি!`,`কেউ বলবে না, কিন্তু ${t} এভাবেই ব্যবহার করতে হয়`,`${t} কিনার আগে এই ভিডিওটা দেখুন!`,`আমি বিশ্বাস করিনি, তারপর ${t} ট্রাই করলাম...`];
  if(lang==="English")return [`Stop scrolling — nobody talks about ${t} like this 😱`,`I tried ${t} for 7 days. Here's what happened`,`3 mistakes killing your ${t} results`,`POV: you finally found the right ${t}`,`Watch till the end — ${t} secret revealed`];
  return [`Thamun! ${t} niye ei bhulta sobai kore 😱`,`Matro 30 seconde ${t} er asol shotti!`,`Keu bolbe na, kintu ${t} evabei use korte hoy`,`${t} kenar age ei video ta dekhen!`,`Ami biswas korini, tarpor ${t} try korlam...`];
 },[topic,lang]);
 const script=`0-3s HOOK: ${hooks[0]}\n3-10s PROBLEM: Sobai jeta bhul kore seta dekhan.\n10-22s SOLUTION: ${topic} diye step-by-step solution.\n22-27s PROOF: Before/after ba result dekhan.\n27-30s CTA: Comment korun "LINK" — details pathiye dibo!`;
 const tags=`#${cat}BD #Bangladesh #ReelsBD #ViralReels #${cat} #Dhaka #BanglaContent #TrendingNow #FYP #SmallBusinessBD`;
 const copy=(s:string,k:string)=>{navigator.clipboard.writeText(s);setCopied(k);setTimeout(()=>setCopied(""),1500)};
 return <main className="min-h-screen relative overflow-hidden">
  <div className="absolute rounded-full blur-[10px] w-[620px] h-[620px] -right-[120px] -top-[220px] opacity-75 pointer-events-none" style={{background:"radial-gradient(circle,#0f9d72,transparent 65%)"}}/>
  <div className="absolute rounded-full blur-[10px] w-[420px] h-[420px] -left-[160px] bottom-[-220px] opacity-50 pointer-events-none" style={{background:"radial-gradient(circle,#ff5a4e,transparent 65%)"}}/>
  <div className="absolute inset-0 pointer-events-none" style={{backgroundImage:"linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px)",backgroundSize:"56px 56px"}}/>
  <div className="relative max-w-[1312px] mx-auto px-5 md:px-16 py-[34px]">
  <nav className="flex items-center justify-between gap-4">
   <div className="flex gap-3 items-center text-2xl font-black"><div className="w-11 h-11 rounded-[14px] bg-[#19e39a] grid place-items-center"><svg width="22" height="22" viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z" fill="#06231c"/></svg></div>ReelHook <span className="text-[#19e39a]">BD</span></div>
   <div className="hidden md:flex gap-[34px] text-[#b9e8d5] font-semibold"><span>Generator</span><span>Categories</span><span>Examples</span><span>FAQ</span></div>
   <a href="#generator" className="bg-[#ff5a4e] text-white px-6 py-[13px] rounded-full font-extrabold shrink-0">Free শুরু করুন</a>
  </nav>
  <section className="grid md:grid-cols-2 gap-[58px] mt-16 items-center">
   <div>
    <span className="inline-flex gap-2 px-4 py-[9px] border border-[#2b7a63] rounded-full text-[#8ff5c8] bg-[rgba(25,227,154,.08)] font-bold">● Bangladeshi creators &amp; sellers-এর জন্য</span>
    <h1 className="text-[52px] md:text-[78px] font-black leading-[1.08] tracking-[-2px] my-5">Viral Reel Hook,<br/><span className="text-[#19e39a]">মাত্র ৫ সেকেন্ডে!</span><br/><span className="text-[#ff7a6e]">Scroll থামবেই।</span></h1>
    <p className="text-[21px] leading-[1.65] text-[#c4e9da] max-w-[610px]">Topic লিখুন — Bangla, English বা Banglish-এ ৫টি hook, 30-second script আর hashtag set একসাথে পেয়ে যান।</p>
    <div className="flex gap-[14px] mt-[34px] flex-wrap">
     {[["৩","Language"],["৮","Category"],["১০০%","Free"]].map(([n,l])=><div key={l} className="px-5 py-4 rounded-[18px] bg-white/[.06] border border-white/10"><b className="text-[26px] block">{n}</b><small className="text-[#9fd8c2]">{l}</small></div>)}
    </div>
   </div>
   <section id="generator" className="bg-white/[.96] text-[#10231c] rounded-[34px] p-[30px] shadow-[0_35px_90px_rgba(0,0,0,.38)] md:rotate-1">
    <div className="flex justify-between items-center"><b className="text-xl">Hook Generator</b><span className="bg-[#e7fff3] text-[#067a55] px-[13px] py-2 rounded-full font-black">Score ৯২/১০০</span></div>
    <label className="text-[13px] font-extrabold text-[#61766d] block mt-[22px] mb-2">আপনার topic</label>
    <input value={topic} onChange={e=>setTopic(e.target.value)} className="w-full border-2 border-[#dcebe4] rounded-2xl px-[18px] py-4 text-lg font-bold" placeholder="e.g. winter hoodie"/>
    <label className="text-[13px] font-extrabold text-[#61766d] block mt-[22px] mb-2">Category</label>
    <div className="flex gap-[9px] flex-wrap">{cats.map(c=><button key={c} onClick={()=>setCat(c)} className={`px-[14px] py-[9px] rounded-full font-bold ${cat===c?"bg-[#06231c] text-white":"bg-[#eef6f2]"}`}>{c}</button>)}</div>
    <div className="grid grid-cols-2 gap-2 mt-4">
     <select value={tone} onChange={e=>setTone(e.target.value)} className="border-2 border-[#dcebe4] rounded-2xl p-3 font-bold">{tones.map(c=><option key={c}>{c}</option>)}</select>
     <select value={lang} onChange={e=>setLang(e.target.value)} className="border-2 border-[#dcebe4] rounded-2xl p-3 font-bold">{["Bangla","English","Banglish"].map(c=><option key={c}>{c}</option>)}</select>
    </div>
    <a href="#results" className="block mt-[22px] text-center py-[17px] rounded-2xl text-[19px] font-black text-[#042117]" style={{background:"linear-gradient(90deg,#0f9d72,#19e39a)"}}>Hook Generate করুন →</a>
    <div className="mt-5 bg-[#f2fbf6] border-l-[6px] border-[#19e39a] rounded-2xl p-[18px]"><p className="text-xl font-extrabold leading-[1.45]">“{hooks[0]}”</p><div className="text-[#0f7a5c] font-bold mt-2">{tags.split(" ").slice(0,4).join(" ")}</div></div>
   </section>
  </section>
  <section id="results" className="grid md:grid-cols-2 gap-6 mt-16 pb-16">
   <div className="bg-white/[.06] border border-white/10 rounded-[34px] p-6"><h2 className="font-black text-xl mb-4">🎯 5 Viral Hooks <span className="text-[#8ff5c8] text-sm">• {tone} • {cat}</span></h2>
    {hooks.map((h,i)=><div key={i} className="flex justify-between gap-3 bg-black/30 rounded-2xl p-4 mb-3"><p>{h}</p><button onClick={()=>copy(h,"h"+i)} className="text-[#19e39a] font-bold shrink-0">{copied==="h"+i?"Copied ✓":"Copy"}</button></div>)}
   </div>
   <div className="space-y-6">
    <div className="bg-white/[.06] border border-white/10 rounded-[34px] p-6"><div className="flex justify-between"><h2 className="font-black text-xl">🎬 30-Second Script</h2><button onClick={()=>copy(script,"s")} className="text-[#19e39a] font-bold">{copied==="s"?"Copied ✓":"Copy"}</button></div><pre className="whitespace-pre-wrap text-[#c4e9da] mt-4 font-sans">{script}</pre></div>
    <div className="bg-[#ff5a4e] rounded-[34px] p-6"><div className="flex justify-between"><h2 className="font-black text-xl"># Hashtags</h2><button onClick={()=>copy(tags,"t")} className="font-bold">{copied==="t"?"Copied ✓":"Copy"}</button></div><p className="mt-3">{tags}</p></div>
   </div>
  </section>
  <footer className="border-t border-white/10 py-8 text-center text-[#9fd8c2]">ReelHook BD — Made with ♥ in Bangladesh by MD. Masfiqul Islam Rasib</footer>
  </div>
 </main>
}
