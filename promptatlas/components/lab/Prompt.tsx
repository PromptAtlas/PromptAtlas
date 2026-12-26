"use client";
import {useState} from "react";
import {Check,Plus} from "lucide-react";
import Copy from "../Copy";
import {analyse} from "@/lib/lab";
import {useStored} from "./store";
const models=[["E-mail","Écris un e-mail à mon professeur."],["Apprendre","Tu es professeur. Je suis débutant. Explique les tokens avec un exemple, en 5 phrases."],["Projet","Tu es chef de projet. Contexte : je crée un site. Propose un plan en étapes, sans outil payant, sous forme de tableau."]];
export default function Playground(){
const [text,setText]=useState(models[0][1]),[versions,setVersions,failed]=useStored<string[]>("pa-lab-prompts",[]),[cmp,setCmp]=useState<number|null>(null),a=analyse(text);
return <div className="grid gap-5 lg:grid-cols-[1.3fr_1fr]"><section className="card"><div className="mb-3 flex flex-wrap gap-2">{models.map(([n,t])=><button key={n} className="rounded-lg border border-ink/15 px-3 py-2 text-sm font-bold" onClick={()=>setText(t)}>Modèle : {n}</button>)}</div>
<textarea className="field min-h-64 font-mono text-sm" aria-label="Votre prompt" value={text} onChange={e=>setText(e.target.value)}/>
<div className="mt-3 flex flex-wrap gap-3"><button className="btn" disabled={!text.trim()} onClick={()=>setVersions([text,...versions].slice(0,15))}>Enregistrer la version</button><Copy text={text}/></div>{failed&&<p role="status">Ce navigateur ne peut pas enregistrer.</p>}</section>
<aside className="card"><h2 className="text-lg">Analyse de structure : {a.score}/100</h2><progress className="my-3 h-2 w-full accent-violet" max={100} value={a.score}/><p className="mb-3 text-sm text-muted">Analyse par mots-clés, sans modèle IA : elle repère la présence des parties, pas leur qualité réelle.</p>
<ul className="space-y-2">{a.parts.map(p=><li key={p.nom} className="flex items-center justify-between gap-2"><span className={p.ok?"font-bold":"text-muted"}>{p.nom}</span>{p.ok?<Check className="text-violet" aria-label="présent"/>:<button className="flex items-center gap-1 text-sm font-bold text-violet" onClick={()=>setText(`${text}\n${p.ajout}`)}><Plus size={16}/>Ajouter</button>}</li>)}</ul>
{a.vagues.length>0&&<p className="mt-4 rounded-xl bg-orange p-3 text-sm">Termes imprécis : {a.vagues.join(", ")}. Remplacez-les par un critère vérifiable.</p>}</aside>
{versions.length>0&&<section className="card lg:col-span-2"><h2 className="mb-3 text-lg">Historique et comparaison</h2><ul className="divide-y divide-ink/10">{versions.map((v,i)=><li key={i} className="flex items-center gap-3 py-2"><span className="flex-1 truncate">{v}</span><b>{analyse(v).score}</b><button className="underline" onClick={()=>setCmp(i)}>Comparer</button><button className="underline" onClick={()=>setText(v)}>Reprendre</button></li>)}</ul>
{cmp!==null&&versions[cmp]&&<div className="mt-4 grid gap-3 sm:grid-cols-2">{[["Version choisie",versions[cmp]],["Éditeur actuel",text]].map(([n,v])=><div key={n} className="rounded-2xl bg-paper p-4"><b>{n} : {analyse(v).score}/100</b><p className="mt-2 whitespace-pre-wrap text-sm">{v}</p></div>)}</div>}</section>}</div>}
