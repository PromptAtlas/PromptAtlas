import PromptView from "@/components/PromptView";
import {prompts} from "@/lib/data";
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;return <PromptView slug={slug} local={prompts.find(p=>p.slug===slug)}/>}
