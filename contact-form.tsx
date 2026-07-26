"use client";
import { useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { siteConfig } from "@/lib/site-data";

export function ContactForm(){
 const [sent,setSent]=useState(false);
 function submit(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();
  const data=new FormData(e.currentTarget);
  const interest=String(data.get("interest") || "");
  const destination=(interest.includes("Driver") || interest.includes("Monitor")) ? siteConfig.hrEmail : siteConfig.infoEmail;
  const subject=encodeURIComponent(`Website inquiry — ${data.get("name")}`);
  const body=encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nPhone: ${data.get("phone")}\nInterest: ${data.get("interest")}\n\nMessage:\n${data.get("message")}`);
  window.location.href=`mailto:${destination}?subject=${subject}&body=${body}`;
  setSent(true);
 }
 if(sent) return <div className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8"><CheckCircle2 className="mb-4 h-10 w-10 text-emerald-600"/><h3 className="text-2xl font-bold">Your email app is ready.</h3><p className="mt-2 text-slate-600">Review the message and send it to our team.</p></div>;
 return <form onSubmit={submit} className="grid gap-4 rounded-[2rem] bg-white p-6 shadow-premium sm:p-8">
  <div className="grid gap-4 sm:grid-cols-2"><Field name="name" label="Full name"/><Field name="email" label="Email" type="email"/></div>
  <div className="grid gap-4 sm:grid-cols-2"><Field name="phone" label="Phone number" type="tel"/><label className="grid gap-2 text-sm font-bold text-slate-700">I am interested in<select name="interest" className="rounded-2xl border border-slate-200 bg-white px-4 py-4 font-normal outline-none focus:border-[#fbb316]"><option>School transportation services</option><option>Driver position</option><option>Monitor position</option><option>Business partnership</option><option>Other</option></select></label></div>
  <label className="grid gap-2 text-sm font-bold text-slate-700">Message<textarea name="message" required rows={5} className="resize-none rounded-2xl border border-slate-200 px-4 py-4 font-normal outline-none focus:border-[#fbb316]" placeholder="How can we help?"/></label>
  <button className="flex items-center justify-center gap-2 rounded-2xl bg-[#001b45] px-6 py-4 font-extrabold text-white transition hover:-translate-y-0.5 hover:bg-[#0a2d61]">Send Message <ArrowRight size={18}/></button>
 </form>
}
function Field({name,label,type="text"}:{name:string;label:string;type?:string}){return <label className="grid gap-2 text-sm font-bold text-slate-700">{label}<input required name={name} type={type} className="rounded-2xl border border-slate-200 px-4 py-4 font-normal outline-none focus:border-[#fbb316]"/></label>}
