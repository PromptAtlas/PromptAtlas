"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Lock} from "lucide-react";
import Copy from "./Copy";
import {supabase} from "@/lib/supabase";
import type {Prompt} from "@/lib/data";
const fields=[["problem","Le problème résolu"],["usage","Quand l’utiliser"],["tools","Outils compatibles"],["howto","Mode d’emploi"],["example","Exemple de résultat"],["tips","Conseils"]] as const;
export default function PromptView({slug,local}:{slug:string;local?:Prompt}){
const [d,setD]=useState<{meta:any;body:any;role:string}|null>(null),[asFree,setFree]=useState(false),[error,setError]=useState(false);
useEffect(()=>{const load=async()=>{const [m,b,r]=await Promise.all([supabase.from("prompts").select("*").eq("slug",slug).maybeSingle(),supabase.from("prompt_contents").select("*").eq("slug",slug).maybeSingle(),supabase.rpc("my_role")]);if(m.error)setError(true);setD({meta:m.data,body:b.data,role:r.data??"free"})};
const {data}=supabase.auth.onAuthStateChange(()=>{setTimeout(load,0)});return ()=>data.subscription.unsubscribe()},[slug]);
const meta=d?.meta??(local&&{title:local.title,category:local.category,level:local.level,summary:local.desc,premium:false}),body=d?.meta?d.body:local&&{prompt:local.text};
if(!meta)return <p role="status" className="card">{!d?"Chargement…":error?"Bibliothèque indisponible. Réessayez.":"Ce prompt n’existe pas."}</p>;
const locked=meta.premium&&(!body||asFree);
return <article className="mx-auto max-w-2xl"><Link className="underline" href="/prompts">Retour aux prompts</Link>
<p className="mt-5 text-sm font-bold text-violet">{meta.category} · {meta.level} · {meta.premium?"Premium":"Gratuit"}</p><h1 className="my-3 text-4xl">{meta.title}</h1><p className="mb-6 text-muted">{meta.summary}</p>
{d?.role==="admin"&&<p className="mb-4 flex gap-4 rounded-xl bg-lilac p-3 text-sm font-bold">Administrateur<button className="underline" onClick={()=>setFree(!asFree)}>{asFree?"Voir comme Premium":"Voir comme gratuit"}</button><Link className="underline" href="/admin">Gérer</Link></p>}
{locked?<div className="card"><p className="mb-4">{meta.preview}</p><div aria-hidden className="select-none space-y-3 blur-sm">{[95,80,88,60,92,70].map(w=><div key={w} className="h-4 rounded bg-ink/20" style={{width:`${w}%`}}/>)}</div><div className="mt-6 text-center"><Lock className="mx-auto mb-3 text-violet" size={32}/><p className="mb-4 font-bold">La méthode complète, le mode d’emploi et les exemples sont réservés au Premium.</p><Link className="btn" href="/pricing">Découvrir Premium, 3,99 € par mois</Link></div></div>
:body?<div className="space-y-4"><div className="card"><p className="mb-5 whitespace-pre-wrap">{body.prompt}</p><Copy text={body.prompt}/></div>{fields.map(([k,t])=>body[k]?<section key={k} className="card"><h2 className="mb-2 text-lg">{t}</h2><p>{body[k]}</p></section>:null)}</div>:<p className="card">Contenu indisponible.</p>}</article>}
