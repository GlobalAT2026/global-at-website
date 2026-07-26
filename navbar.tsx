"use client";
import Image from "next/image";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const links = [["About","#about"],["Services","#services"],["Careers","#careers"],["Process","#process"],["FAQ","#faq"],["Contact","#contact"]];

export function Navbar() {
  const [open,setOpen]=useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#001b45]/90 backdrop-blur-xl">
    <div className="container-shell flex h-20 items-center justify-between">
      <a href="#top" aria-label="GLOBAL A&T home"><Image src="/global-at-logo.png" alt="GLOBAL A&T" width={760} height={250} className="h-14 w-auto rounded-sm object-cover object-left" priority /></a>
      <nav className="hidden items-center gap-7 lg:flex">{links.map(([t,h])=><a key={h} href={h} className="text-sm font-semibold text-white/80 transition hover:text-white">{t}</a>)}<a href="#apply" className="rounded-full bg-[#fbb316] px-6 py-3 text-sm font-extrabold text-[#001b45] transition hover:-translate-y-0.5 hover:bg-white">Apply Now</a></nav>
      <button className="text-white lg:hidden" onClick={()=>setOpen(!open)} aria-label="Toggle navigation">{open?<X/>:<Menu/>}</button>
    </div>
    {open && <nav className="container-shell grid gap-2 border-t border-white/10 py-5 lg:hidden">{links.map(([t,h])=><a key={h} href={h} onClick={()=>setOpen(false)} className="rounded-xl px-3 py-3 font-semibold text-white/90 hover:bg-white/10">{t}</a>)}<a href="#apply" onClick={()=>setOpen(false)} className="mt-2 rounded-xl bg-[#fbb316] px-4 py-3 text-center font-extrabold text-[#001b45]">Apply Now</a></nav>}
  </header>;
}
