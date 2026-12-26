"use client";
import {useState} from "react";
import {useStored} from "./store";
const tools=["Recherche web","Lecture de documents","Calculatrice","Agenda","Envoi d’e-mails","Suppression de fichiers"],risky=tools.slice(4);
const presets:Record<string,any>={Recherche:{nom:"Veilleur",role:"Assistant de recherche",but:"Résumer un sujet avec des sources",regles:"Cite chaque source.",outils:[tools[0],tools[1]],valider:true,max:5},Pédagogie:{nom:"Tuteur",role:"Assistant pédagogique",but:"Faire comprendre une notion",regles:"Pose une question après chaque explication.",outils:[tools[1]],valider:true,max:4},Organisation:{nom:"Planificateur",role:"Assistant d’organisation",but:"Préparer un planning",regles:"Ne confirme aucun rendez-vous seul.",outils:[tools[3],tools[4]],valider:true,max:6}};
export default function Agent(){
const [a,setA,failed]=useStored<any>("pa-lab-agent",presets.Recherche),[task,setTask]=useState("Préparer un point sur les énergies renouvelables"),[log,setLog]=useState<string[]>([]);
const field=(k:string,l:string)=><label className="block text-sm font-bold">{l}<input className="field mt-1" value={a[k]} onChange={e=>setA({...a,[k]:e.target.value})}/></label>;
const run=()=>{const s=[`Objectif reçu : ${a.but||"aucun (l’agent ne saurait pas quand s’arrêter)"}.`,`Planification : découper « ${task} » en sous-étapes.`];
a.outils.slice(0,a.max).forEach((o:string)=>s.push(risky.includes(o)?(a.valider?`${o} : action préparée, en attente de votre validation.`:`Danger : ${o} serait exécuté sans votre accord.`):`${o} : appel simulé, résultat à vérifier.`));
if(!a.outils.length)s.push("Aucun outil : l’agent peut seulement répondre avec du texte.");
if(a.outils.length>a.max)s.push("Arrêt : nombre maximal d’actions atteint.");
if(!a.regles.trim())s.push("Alerte : sans instructions, le comportement est imprévisible.");
s.push("Fin : bilan à relire par un humain.");setLog(s)};
return <div className="grid gap-5 lg:grid-cols-2"><section className="card space-y-3"><div className="flex flex-wrap gap-2">{Object.keys(presets).map(n=><button key={n} className="rounded-lg border border-ink/15 px-3 py-2 text-sm font-bold" onClick={()=>{setA(presets[n]);setLog([])}}>{n}</button>)}</div>
{field("nom","Nom")}{field("role","Rôle")}{field("but","Objectif")}{field("regles","Instructions")}
<fieldset><legend className="text-sm font-bold">Outils</legend><div className="mt-2 flex flex-wrap gap-2">{tools.map(t=><button key={t} aria-pressed={a.outils.includes(t)} onClick={()=>setA({...a,outils:a.outils.includes(t)?a.outils.filter((x:string)=>x!==t):[...a.outils,t]})} className={`rounded-full border px-3 py-2 text-sm font-bold ${a.outils.includes(t)?"border-violet bg-violet text-white":"border-ink/15"}`}>{t}</button>)}</div></fieldset>
<label className="flex gap-2 text-sm font-bold"><input type="checkbox" checked={a.valider} onChange={e=>setA({...a,valider:e.target.checked})}/>Validation humaine des actions sensibles</label>
<label className="block text-sm font-bold">Actions maximales : {a.max}<input type="range" min={1} max={8} className="w-full accent-violet" value={a.max} onChange={e=>setA({...a,max:Number(e.target.value)})}/></label><p className="text-sm text-muted">{failed?"Sauvegarde impossible dans ce navigateur.":"Enregistré automatiquement dans ce navigateur."}</p></section>
<section className="card"><h2 className="text-lg">Tester {a.nom}</h2><p className="my-2 text-sm text-muted">Simulation à règles : aucun modèle IA ni outil réel n’est appelé.</p><input className="field" aria-label="Mission" value={task} onChange={e=>setTask(e.target.value)}/><button className="btn mt-3" onClick={run}>Lancer la simulation</button>
<ol className="mt-4 space-y-2">{log.map((l,i)=><li key={l} className={`rise rounded-xl p-3 ${/^(Danger|Alerte)/.test(l)?"bg-orange":"bg-paper"}`} style={{animationDelay:`${i*.25}s`}}>{i+1}. {l}</li>)}</ol></section></div>}
