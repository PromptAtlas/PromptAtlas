"use client";
import {useState} from "react";
import {ArrowUp,ArrowDown,Trash2} from "lucide-react";
import {useStored} from "./store";
type B={id:number;type:string;param:string};
const types:Record<string,[string,string]>={prompt:["Prompt","Résume ce texte : {{texte}}"],phrases:["Garder les premières phrases","2"],majuscules:["Mettre en majuscules",""],condition:["Condition : contient le mot","IA"],verif:["Vérification : longueur maximale","200"]};
const make=(list:string[])=>list.map((type,i)=>({id:i+1,type,param:types[type][1]}));
export default function Workflow(){
const [blocks,setBlocks,failed]=useStored<B[]>("pa-lab-flow",make(["condition","phrases","prompt"])),[input,setInput]=useState("L’IA aide à apprendre. Elle peut se tromper. Il faut vérifier."),[log,setLog]=useState<[string,string][]>([]);
const change=(b:B[])=>{setBlocks(b);setLog([])};
const move=(i:number,d:number)=>{const c=[...blocks];[c[i],c[i+d]]=[c[i+d],c[i]];change(c)};
const run=()=>{let t=input;const out:[string,string][]=[["Entrée",t]];for(const b of blocks){const n=types[b.type][0];
if(b.type==="condition"&&!t.toLowerCase().includes(b.param.toLowerCase())){out.push([n,`Arrêt : « ${b.param} » est absent.`]);break}
if(b.type==="verif"&&t.length>Number(b.param)){out.push([n,`Échec : ${t.length} caractères pour ${b.param} autorisés.`]);break}
if(b.type==="phrases")t=(t.match(/[^.!?]+[.!?]*/g)??[t]).slice(0,Math.max(1,Number(b.param)||1)).join("").trim();
if(b.type==="majuscules")t=t.toLocaleUpperCase("fr");
if(b.type==="prompt")t=b.param.split("{{texte}}").join(t);
out.push([n,t])}setLog(out)};
return <div className="grid gap-5 lg:grid-cols-2"><section><textarea className="field" aria-label="Texte d’entrée" rows={3} value={input} onChange={e=>{setInput(e.target.value);setLog([])}}/>
<ol className="my-3">{blocks.map((b,i)=><li key={b.id} className="border-l-2 border-violet/30 py-2 pl-4"><div className="card !p-4"><div className="flex items-center gap-2"><b className="flex-1">{i+1}. {types[b.type][0]}</b><button aria-label="Monter" disabled={!i} className="p-2 disabled:opacity-30" onClick={()=>move(i,-1)}><ArrowUp size={18}/></button><button aria-label="Descendre" disabled={i===blocks.length-1} className="p-2 disabled:opacity-30" onClick={()=>move(i,1)}><ArrowDown size={18}/></button><button aria-label="Supprimer" className="p-2" onClick={()=>change(blocks.filter(x=>x.id!==b.id))}><Trash2 size={18}/></button></div>{types[b.type][1]&&<input className="field mt-2" aria-label="Paramètre" value={b.param} onChange={e=>change(blocks.map(x=>x.id===b.id?{...x,param:e.target.value}:x))}/>}</div></li>)}</ol>
<div className="flex flex-wrap gap-2">{Object.entries(types).map(([k,[n,p]])=><button key={k} className="rounded-lg border border-ink/15 bg-white px-3 py-2 text-sm font-bold" onClick={()=>change([...blocks,{id:Date.now(),type:k,param:p}])}>+ {n}</button>)}</div>{failed&&<p>Sauvegarde impossible.</p>}</section>
<section className="card h-fit"><button className="btn w-full" onClick={run}>Exécuter le workflow</button><p className="my-3 text-sm text-muted">Les transformations sont réellement appliquées à votre texte. Le bloc Prompt prépare la consigne, sans l’envoyer à un modèle.</p><ol className="space-y-2">{log.map(([n,v],i)=><li key={i} className="rise rounded-xl bg-paper p-3" style={{animationDelay:`${i*.3}s`}}><b>{n}</b><p className="whitespace-pre-wrap">{v}</p></li>)}</ol></section></div>}
