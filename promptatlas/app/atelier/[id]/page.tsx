"use client";
import {use,useEffect,useState} from "react";
import Link from "next/link";
import {Lock} from "lucide-react";
import Gate from "@/components/Energy";
import Lesson from "@/components/Lesson";
import {supabase} from "@/lib/supabase";
export default function Page({params}:{params:Promise<{id:string}>}){
const {id}=use(params);const [d,setD]=useState<{meta:any;data:any}|null>(null);
useEffect(()=>{const load=async()=>{const [m,c]=await Promise.all([supabase.from("modules").select("*").eq("id",id).maybeSingle(),supabase.from("module_contents").select("data").eq("id",id).maybeSingle()]);setD({meta:m.data,data:c.data?.data})};
const {data}=supabase.auth.onAuthStateChange(e=>{if(e!=="TOKEN_REFRESHED")setTimeout(load,0)});return ()=>data.subscription.unsubscribe()},[id]);
if(!d)return <p role="status" className="text-center">Chargement…</p>;
if(!d.meta)return <p className="card">Atelier introuvable ou indisponible.</p>;
if(!d.data)return <div className="card mx-auto max-w-md text-center"><Lock className="mx-auto text-violet" size={40}/><h1 className="my-3 text-2xl">{d.meta.title}</h1><p className="mb-5 text-muted">{d.meta.summary} Cet atelier est réservé au Premium.</p><Link className="btn" href="/pricing">Voir les tarifs</Link><Link className="mt-3 block underline" href="/jeux">Retour aux jeux</Link></div>;
return <div className="mx-auto max-w-2xl"><Gate key={id}><Lesson l={{id,titre:d.meta.title,...d.data}}/></Gate></div>}
