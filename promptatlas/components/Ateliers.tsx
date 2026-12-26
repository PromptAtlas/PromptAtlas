"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {BookOpen,Crown,Check} from "lucide-react";
import {supabase} from "@/lib/supabase";
import {read,passed,type P} from "@/lib/progress";
export default function Ateliers(){
const [list,setList]=useState<any[]|null>(null),[p,setP]=useState<P>({}),[error,setError]=useState(false);
useEffect(()=>{setP(read());supabase.from("modules").select("*").order("position").then(r=>{setError(!!r.error);setList(r.data??[])})},[]);
return <section className="mb-12"><h2 className="text-3xl">Ateliers</h2><p className="mt-2 mb-5 text-muted">Une notion expliquée, puis des exercices corrigés. Compte gratuit requis.</p>
{!list?<p role="status">Chargement…</p>:error?<p className="card">Ateliers indisponibles. Actualisez la page.</p>:<ul className="grid3">{list.map(m=>{const I=passed(p[m.id],3)?Check:m.premium?Crown:BookOpen;return <li key={m.id}><Link href={`/atelier/${m.id}`} className="card block h-full"><span className="inline-block rounded-2xl bg-lilac p-3 text-violet"><I size={28}/></span><p className="mt-4 text-sm font-bold text-violet">{m.level} · {m.premium?"Premium":"Gratuit"}</p><h3 className="my-1 text-xl">{m.title}</h3><p className="text-muted">{m.summary}</p></Link></li>})}</ul>}</section>}
