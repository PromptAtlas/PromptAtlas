"use client";
import {useEffect,useState} from "react";
import {usePathname} from "next/navigation";
import Link from "next/link";
import {CircleHelp,X} from "lucide-react";
import {help} from "@/lib/help";
export default function Guide(){const path=usePathname(),h=help[path];const [open,setOpen]=useState(false);
useEffect(()=>{try{setOpen(!localStorage.getItem("pa-help"+path))}catch{setOpen(true)}},[path]);
if(!h)return null;
const close=()=>{setOpen(false);try{localStorage.setItem("pa-help"+path,"1")}catch{}};
if(!open)return <button onClick={()=>setOpen(true)} className="mb-5 flex min-h-11 items-center gap-2 text-sm font-bold text-violet"><CircleHelp size={18}/>Comment ça marche ?</button>;
return <aside className="rise mb-8 rounded-2xl border border-violet/20 bg-lilac/50 p-5" aria-label="Aide de la rubrique"><div className="flex justify-between gap-3"><div><p className="font-extrabold">{h.titre} <span className="ml-1 rounded-md bg-white px-2 text-xs font-bold">Niveau : {h.niveau}</span></p><p className="text-sm">{h.but}</p></div><button onClick={close} aria-label="Fermer l’aide" className="h-11 w-11 shrink-0"><X className="mx-auto"/></button></div>
<ol className="mt-3 grid gap-2 sm:grid-cols-3">{h.etapes.map((e,i)=><li key={e} className="rounded-xl bg-white p-3 text-sm"><b className="text-violet">Étape {i+1}</b><br/>{e}</li>)}</ol>
<div className="mt-3 flex flex-wrap items-center gap-4">{h.action&&<Link href={h.action[1]} onClick={close} className="btn">{h.action[0]}</Link>}<button onClick={close} className="text-sm font-bold underline">J’ai compris</button></div></aside>}
