import Link from "next/link";
import {notFound} from "next/navigation";
import Playground from "@/components/lab/Prompt";
import Agent from "@/components/lab/Agent";
import Workflow from "@/components/lab/Workflow";
import {labTools} from "@/lib/labtools";
const views:Record<string,React.ComponentType>={prompts:Playground,agents:Agent,workflows:Workflow};
export default async function Page({params}:{params:Promise<{outil:string}>}){const {outil}=await params;const t=labTools.find(x=>x[0]===outil);if(!t)notFound();const V=views[outil];
return <><Link className="underline" href="/laboratoire">Retour au Laboratoire</Link><h1 className="mt-3 text-3xl">{t[1]}</h1><p className="mb-6 text-muted">{t[3]}</p><V/></>}
