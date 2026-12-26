"use client";
import {useEffect,useState} from "react";
import {PromptCard} from "./ui";
import {supabase} from "@/lib/supabase";
import type {Prompt} from "@/lib/data";
type I=Omit<Prompt,"text">;
export default function Library({items,categories,initial="Tous",query=""}:{items:I[];categories:string[];initial?:string;query?:string}){
const [q,setQ]=useState(query),[c,setC]=useState(initial),[level,setLevel]=useState("Tous"),[access,setAccess]=useState("Tous"),[db,setDb]=useState<I[]>([]),[error,setError]=useState(false);
useEffect(()=>{supabase.from("prompts").select("slug,title,category,level,premium,summary").order("title").then(r=>{if(r.error)setError(true);else setDb(r.data.map(x=>({...x,desc:x.summary})))})},[]);
const all=[...db,...items.filter(i=>!db.some(x=>x.slug===i.slug))];
const list=all.filter(p=>(c==="Tous"||p.category===c)&&(level==="Tous"||p.level===level)&&(access==="Tous"||p.premium===(access==="Premium"))&&`${p.title} ${p.desc} ${p.category}`.toLowerCase().includes(q.trim().toLowerCase()));
const select=(label:string,v:string,set:(v:string)=>void,o:string[])=><label className="text-sm font-bold">{label}<select className="field mt-1" value={v} onChange={e=>set(e.target.value)}>{["Tous",...o].map(x=><option key={x}>{x}</option>)}</select></label>;
return <><input className="field" type="search" aria-label="Rechercher des prompts" placeholder="Rechercher des prompts" value={q} onChange={e=>setQ(e.target.value)}/>
<div className="my-4 grid gap-3 sm:grid-cols-3">{select("Catégorie",c,setC,[...new Set([...categories,...all.map(p=>p.category)])].sort())}{select("Niveau",level,setLevel,["Débutant","Intermédiaire","Avancé"])}{select("Accès",access,setAccess,["Gratuit","Premium"])}</div>
{error&&<p className="card mb-4">Une partie de la bibliothèque n’a pas pu être chargée.</p>}<p className="mb-3 text-sm text-muted">{list.length} prompts</p>
{list.length?<div className="grid3">{list.map(p=><PromptCard key={p.slug} p={p}/>)}</div>:<p className="card">Aucun prompt trouvé.</p>}</>}
