"use client";
import {useState} from "react";
import Link from "next/link";
import {PenLine,Bot,Workflow} from "lucide-react";
import {labTools} from "@/lib/labtools";
const icons=[PenLine,Bot,Workflow];
export default function Page(){const [q,setQ]=useState(""),[level,setLevel]=useState("Tous");
const list=labTools.filter(t=>(level==="Tous"||t[2]===level)&&`${t[1]} ${t[3]}`.toLowerCase().includes(q.toLowerCase()));
return <><h1 className="text-4xl">Laboratoire IA</h1><p className="mt-3 mb-6 text-muted">Apprenez en manipulant. Gratuit, sans clé API.</p><div className="mb-6 flex flex-wrap gap-3"><input className="field max-w-md" type="search" aria-label="Rechercher un atelier" placeholder="Rechercher" value={q} onChange={e=>setQ(e.target.value)}/><select className="field !w-auto" aria-label="Niveau" value={level} onChange={e=>setLevel(e.target.value)}>{["Tous","Débutant","Intermédiaire"].map(x=><option key={x}>{x}</option>)}</select></div>
<div className="grid3">{list.map(t=>{const I=icons[labTools.indexOf(t)];return <Link key={t[0]} href={`/laboratoire/${t[0]}`} className="card"><I className="mb-4 text-violet" size={32}/><p className="text-sm font-bold text-violet">{t[2]} · Gratuit</p><h2 className="my-1 text-xl">{t[1]}</h2><p className="text-muted">{t[3]}</p></Link>})}</div>{!list.length&&<p className="card">Aucun atelier trouvé.</p>}</>}
