"use client";
import {useMemo,useState} from "react";
const cats=["Fashion","Food","Beauty","Tech","Fitness","Business","Education","Comedy"];
const tones=["Viral","Emotional","Funny","Premium","Urgent"];
export default function Home(){
 const [topic,setTopic]=useState("winter hoodie");
 const [cat,setCat]=useState("Fashion"); const [tone,setTone]=useState("Viral");
 const [lang,setLang]=useState("Banglish"); const [copied,setCopied]=useState("");
 const hooks=useMemo(()=>{const t=topic||"your product";
  if(lang==="Bangla")return [`থামুন! ${t} নিয়ে এই ভুলটা সবাই করছে 😱`,`মাত্র ৩০ সেকেন্ডে ${t}-এর আসল সত্যি!`,`কেউ বলবে না, কিন্তু ${t} এভাবেই ব্যবহার করতে হয়`,`${t} কিনার আগে এই ভিডিওটা দেখুন!`,`আমি বিশ্বাস করিনি, তারপর ${t} ট্রাই করলাম...`];
  if(lang==="English")return [`Stop scrolling — nobody talks about ${t} like this 😱`,`I tried ${t} for 7 days. Here's what happened`,`3 mistakes killing your ${t} results`,`POV: you finally found the right ${t}`,`Watch till the end — ${t} secret revealed`];
  return [`Thamun! ${t} niye ei bhulta sobai kore 😱`,`Matro 30 seconde ${t} er asol shotti!`,`Keu bolbe na, kintu ${t} evabei use korte hoy`,`${t} kenar age ei video ta dekhen!`,`Ami biswas korini, tarpor ${t} try korlam...`];
 },[topic,lang]);
 const script=`0-3s HOOK: ${hooks[0]}\n3-10s PROBLEM: Sobai jeta bhul kore seta dekhan.\n10-22s SOLUTION: ${topic} diye step-by-step solution.\n22-27s PROOF: Before/after ba result dekhan.\n27-30s CTA: Comment korun "LINK" — details pathiye dibo!`;
 const tags=`#${cat}BD #Bangladesh #ReelsBD #ViralReels #${cat} #Dhaka #BanglaContent #TrendingNow #FYP #SmallBusinessBD`;
 const copy=(s:string,k:string)=>{navigator.clipboard.writeText(s);setCopied(k);setTimeout(()=>setCopied(""),1500)};
 return <main className="min-h-screen">
  <header className="max-w-6xl mx-auto flex justify-between items-center p-5"><div className="font-black text-2xl">Reel<span className="text-[#ff014f]">Hook</span> BD</div><span className="text-xs bg-white/10 px-3 py-1 rounded-full">100% Free • No Sign-Up</span></header>
  <section className="max-w-6xl mx-auto px-5 pt-10 pb-16 grid md:grid-cols-2 gap-10 items-center">
   <div><p className="text-[#ff014f] font-bold">🔥 TRENDING IN BANGLADESH</p>
   <h1 className="text-5xl md:text-6xl font-black leading-tight mt-3">Viral Reel Hook,<br/><span className="text-[#ff014f]">মাত্র ৫ সেকেন্ডে!</span></h1>
   <p className="text-white/70 mt-4 text-lg">Bangla, English & Banglish hooks, 30-second scripts and hashtags for creators and online sellers.</p>
   <div className="flex gap-6 mt-6 text-center"><div><b className="text-2xl">3</b><p className="text-xs text-white/50">Languages</p></div><div><b className="text-2xl">8</b><p className="text-xs text-white/50">Categories</p></div><div><b className="text-2xl">100%</b><p className="text-xs text-white/50">Free</p></div></div></div>
   <div className="bg-white text-black rounded-3xl p-6 shadow-2xl">
    <label className="text-sm font-bold">Topic / Product</label>
    <input value={topic} onChange={e=>setTopic(e.target.value)} className="w-full border rounded-xl p-3 mt-1" placeholder="e.g. winter hoodie"/>
    <div className="grid grid-cols-3 gap-2 mt-4">
     <select value={cat} onChange={e=>setCat(e.target.value)} className="border rounded-xl p-3">{cats.map(c=><option key={c}>{c}</option>)}</select>
     <select value={tone} onChange={e=>setTone(e.target.value)} className="border rounded-xl p-3">{tones.map(c=><option key={c}>{c}</option>)}</select>
     <select value={lang} onChange={e=>setLang(e.target.value)} className="border rounded-xl p-3">{["Bangla","English","Banglish"].map(c=><option key={c}>{c}</option>)}</select>
    </div>
    <p className="mt-4 text-sm text-black/60">{tone} style • {cat} • Hook score <b className="text-[#ff014f]">92/100</b></p>
   </div>
  </section>
  <section className="max-w-6xl mx-auto px-5 pb-16 grid md:grid-cols-2 gap-6">
   <div className="bg-white/5 border border-white/10 rounded-3xl p-6"><h2 className="font-black text-xl mb-4">🎯 5 Viral Hooks</h2>
    {hooks.map((h,i)=><div key={i} className="flex justify-between gap-3 bg-black/40 rounded-2xl p-4 mb-3"><p>{h}</p><button onClick={()=>copy(h,"h"+i)} className="text-[#ff014f] font-bold shrink-0">{copied==="h"+i?"Copied ✓":"Copy"}</button></div>)}
   </div>
   <div className="space-y-6">
    <div className="bg-white/5 border border-white/10 rounded-3xl p-6"><div className="flex justify-between"><h2 className="font-black text-xl">🎬 30-Second Script</h2><button onClick={()=>copy(script,"s")} className="text-[#ff014f] font-bold">{copied==="s"?"Copied ✓":"Copy"}</button></div><pre className="whitespace-pre-wrap text-white/80 mt-4 font-sans">{script}</pre></div>
    <div className="bg-[#ff014f] rounded-3xl p-6"><div className="flex justify-between"><h2 className="font-black text-xl"># Hashtags</h2><button onClick={()=>copy(tags,"t")} className="font-bold">{copied==="t"?"Copied ✓":"Copy"}</button></div><p className="mt-3">{tags}</p></div>
   </div>
  </section>
  <footer className="border-t border-white/10 py-8 text-center text-white/50">ReelHook BD — Made with ♥ in Bangladesh by MD. Masfiqul Islam Rasib</footer>
 </main>
}
