"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {Check,ArrowRight,FlaskConical} from "lucide-react";
import {read,type P} from "@/lib/progress";
type S=[string,string,string,string?];
const l=(n:number,t:string):S=>[`Leçon ${n} : ${t}`,"Environ 5 minutes, avec corrections.",`/lecon/m1-${n}`,`m1-${n}`];
const goals:Record<string,[string,S[]]>={
decouvrir:["Comprendre l’IA",[l(1,"qu’est-ce que l’IA ?"),["Essayer un prompt","Copiez-en un et testez-le.","/prompts"],l(2,"qu’est-ce qu’un LLM ?"),["Jouer au premier quiz","Vérifiez vos acquis.","/jeux","quiz-0"]]],
prompts:["Mieux parler à l’IA",[l(1,"qu’est-ce que l’IA ?"),["Lire un bon prompt","Observez comment il est construit.","/prompts"],["Analyser votre demande","Dans le Prompt Playground.","/laboratoire/prompts"],["Construire un prompt","Sur le sentier des jeux.","/jeux","builder-0"]]],
agents:["Comprendre les agents",[l(1,"qu’est-ce que l’IA ?"),l(2,"les LLM"),l(3,"les réseaux de neurones"),l(4,"l’apprentissage"),l(5,"les agents"),["Simuler un agent","Réglez ses outils et ses limites.","/laboratoire/agents"]]],
travail:["Utiliser l’IA au travail",[l(1,"qu’est-ce que l’IA ?"),["Choisir un prompt utile","E-mail, réunion ou organisation.","/prompts"],["Atelier sur les hallucinations","Apprenez à vérifier. Compte requis.","/atelier/atelier-hallucinations","atelier-hallucinations"],["Essayer un workflow","Enchaînez des étapes.","/laboratoire/workflows"]]]};
export default function Parcours({quiz}:{quiz?:boolean}){
const [goal,setGoal]=useState<string|null>(null),[level,setLevel]=useState(""),[done,setDone]=useState<string[]>([]),[p,setP]=useState<P>({}),[ready,setReady]=useState(false),[edit,setEdit]=useState(false);
useEffect(()=>{try{const s=JSON.parse(localStorage.getItem("pa-path")||"null");if(s){setGoal(s.goal);setLevel(s.level);setDone(s.done)}}catch{}setP(read());if(location.search.includes("changer")){setLevel("");setEdit(true)}setReady(true)},[]);
const store=(g:string,lv:string,d:string[])=>{setGoal(g);setLevel(lv);setDone(d);try{localStorage.setItem("pa-path",JSON.stringify({goal:g,level:lv,done:d}))}catch{}};
if(!ready)return <p role="status">Chargement…</p>;
if(!goal||!goals[goal]||edit)return quiz?<div className="card rise">{!level?<><p className="text-sm font-bold text-violet">Question 1 sur 2</p><h2 className="my-3 text-2xl">Connaissez-vous déjà l’IA ?</h2><div className="grid gap-3">{["Pas du tout","Un peu","Je l’utilise souvent"].map(x=><button key={x} className="rounded-2xl border-2 border-ink/10 p-4 text-left font-bold" onClick={()=>setLevel(x)}>{x}</button>)}</div></>:<><p className="text-sm font-bold text-violet">Question 2 sur 2</p><h2 className="my-3 text-2xl">Que voulez-vous faire ?</h2><div className="grid gap-3">{Object.entries(goals).map(([k,[n]])=><button key={k} className="rounded-2xl border-2 border-ink/10 p-4 text-left font-bold" onClick={()=>{store(k,level,[]);setEdit(false)}}>{n}</button>)}</div><button className="mt-4 underline" onClick={()=>setLevel("")}>Retour</button></>}</div>
:<div className="night p-7"><h2 className="text-2xl">Bienvenue sur PromptAtlas</h2><p className="my-3">Deux questions, et nous vous disons par où commencer.</p><Link href="/demarrer" className="btn !bg-white !text-ink">Je débute, guide-moi<ArrowRight size={18}/></Link></div>;
const [name,all]=goals[goal];
const steps=level==="Je l’utilise souvent"&&goal!=="agents"?all.slice(1):all;
const ok=(s:S)=>s[3]?(p[s[3]]??0)>=(s[3].startsWith("m1")?3:2):done.includes(s[0]);
const next=steps.find(s=>!ok(s)),n=steps.filter(ok).length;
return <div><div className="night p-6 sm:p-8"><p className="text-sm font-bold text-ice">Votre parcours : {name}</p><h2 className="my-2 text-2xl">{next?`Prochaine étape : ${next[0]}`:"Parcours terminé, bravo !"}</h2><p>{next?next[1]:"Choisissez un nouvel objectif pour continuer."}</p><progress className="my-4 h-2 w-full accent-ice" value={n} max={steps.length} aria-label="Avancement du parcours"/><div className="flex flex-wrap gap-3">{next&&<Link href={next[2]} className="btn !bg-white !text-ink">Continuer mon apprentissage<ArrowRight size={18}/></Link>}<Link href="/laboratoire" className="btn !bg-transparent border border-white/30"><FlaskConical size={18}/>Découvrir le Laboratoire</Link></div></div>
<ol className="card mt-4 divide-y divide-ink/10 !py-2">{steps.map((s,i)=><li key={s[0]} className="flex items-center gap-3 py-3"><span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-bold ${ok(s)?"bg-violet text-white":"bg-lilac"}`}>{ok(s)?<Check size={18}/>:i+1}</span><Link href={s[2]} className="link flex-1 font-bold">{s[0]}</Link>{!s[3]&&!ok(s)&&<button className="text-sm underline" onClick={()=>store(goal,level,[...done,s[0]])}>C’est fait</button>}</li>)}</ol>
<button className="mt-3 text-sm font-bold underline" onClick={()=>{setLevel("");setEdit(true);if(!quiz)location.href="/demarrer?changer=1"}}>Changer d’objectif</button></div>}
