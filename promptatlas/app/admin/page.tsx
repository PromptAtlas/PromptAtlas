"use client";
import {useCallback,useEffect,useState} from "react";
import Link from "next/link";
import {supabase} from "@/lib/supabase";
const meta=[["slug","Identifiant (lettres, chiffres, tirets)"],["title","Titre"],["category","Catégorie"],["level","Niveau"],["summary","Description"],["preview","Aperçu visible par tous"]];
const body=[["prompt","Prompt complet"],["problem","Problème"],["usage","Quand l’utiliser"],["tools","Outils"],["howto","Mode d’emploi"],["example","Exemple"],["tips","Conseils"]];
const empty={slug:"",level:"Débutant",premium:true};
export default function Admin(){
const [role,setRole]=useState(""),[list,setList]=useState<any[]>([]),[f,setF]=useState<any>(empty),[msg,setMsg]=useState("");
const load=useCallback(async()=>{const r=await supabase.rpc("my_role");setRole(r.data??"free");const l=await supabase.from("prompts").select("*").order("title");setList(l.data??[])},[]);
useEffect(()=>{const {data}=supabase.auth.onAuthStateChange(()=>{setTimeout(load,0)});return ()=>data.subscription.unsubscribe()},[load]);
if(!role)return <p role="status">Vérification…</p>;
if(role!=="admin")return <div className="card">Accès réservé à l’administrateur. <Link className="underline" href="/login">Connexion</Link></div>;
const edit=async(p:any)=>{const r=await supabase.from("prompt_contents").select("*").eq("slug",p.slug).maybeSingle();if(r.error){setMsg(r.error.message);return}setF({...p,...r.data,old:true});setMsg("");scrollTo(0,0)};
const pick=(k:string[][])=>Object.fromEntries(k.map(([n])=>[n,f[n]??""]));
const save=async(e:React.FormEvent)=>{e.preventDefault();if(!f.old&&list.some(p=>p.slug===f.slug)){setMsg("Cet identifiant existe déjà.");return}const a=await supabase.from("prompts").upsert({...pick(meta),premium:f.premium,updated_at:new Date().toISOString()});const b=a.error?a:await supabase.from("prompt_contents").upsert({...pick(body),slug:f.slug});setMsg(b.error?b.error.message:"Enregistré.");if(!b.error)setF({...f,old:true});load()};
const remove=async()=>{if(!f.sure){setF({...f,sure:true});return}const r=await supabase.from("prompts").delete().eq("slug",f.slug);setMsg(r.error?r.error.message:"Supprimé.");if(!r.error)setF(empty);load()};
const field=([k,l]:string[])=><label key={k} className="block text-sm font-bold">{l}{k==="prompt"||k==="problem"?<textarea className="field mt-1" rows={k==="prompt"?10:2} required={k==="prompt"} value={f[k]??""} onChange={e=>setF({...f,[k]:e.target.value})}/>:<input className="field mt-1" disabled={k==="slug"&&f.old} required={k==="slug"||k==="title"||k==="category"} pattern={k==="slug"?"[a-z0-9\\-]+":undefined} value={f[k]??""} onChange={e=>setF({...f,[k]:e.target.value})}/>}</label>;
return <div className="mx-auto max-w-3xl"><h1 className="mb-5 text-4xl">Administration des prompts</h1>
<form onSubmit={save} className="card space-y-3">{meta.map(field)}<label className="flex gap-2 font-bold"><input type="checkbox" checked={f.premium} onChange={e=>setF({...f,premium:e.target.checked})}/>Premium</label>{body.map(field)}
<div className="flex flex-wrap gap-4"><button className="btn">Enregistrer</button><button type="button" className="underline" onClick={()=>{setF(empty);setMsg("")}}>Nouveau</button>{f.old&&<><Link className="underline" href={`/prompts/${f.slug}`}>Prévisualiser</Link><button type="button" className="font-bold underline" onClick={remove}>{f.sure?"Confirmer la suppression":"Supprimer"}</button></>}</div><p role="status">{msg}</p></form>
<ul className="card mt-6 divide-y divide-ink/10">{list.map(p=><li key={p.slug}><button className="flex w-full justify-between gap-3 py-3 text-left" onClick={()=>edit(p)}><span className="font-bold">{p.title}</span><span className="text-muted">{p.premium?"Premium":"Gratuit"}</span></button></li>)}</ul></div>}
