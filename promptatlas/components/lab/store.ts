import {useEffect,useState} from "react";
export function useStored<T>(key:string,init:T){const [v,set]=useState<T>(init),[ready,setReady]=useState(false),[failed,setFailed]=useState(false);
useEffect(()=>{try{const s=localStorage.getItem(key);if(s)set(JSON.parse(s))}catch{setFailed(true)}setReady(true)},[key]);
useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(v))}catch{setFailed(true)}},[key,v,ready]);
return [v,set,failed] as const}
