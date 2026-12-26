import Link from "next/link";
import {help,mots,faq} from "@/lib/help";
export const metadata={title:"Aide | PromptAtlas"};
export default function Page(){return <div className="mx-auto max-w-3xl"><h1 className="text-4xl">Comment utiliser PromptAtlas ?</h1><Link href="/demarrer" className="btn my-5">Je débute, guide-moi</Link>
<h2 className="mb-3 mt-6 text-2xl">Les rubriques</h2>{Object.entries(help).map(([path,h])=><details key={path} className="card mb-3 !p-4"><summary className="font-bold">{h.titre}</summary><p className="my-2">{h.but}</p><ol className="list-decimal pl-5">{h.etapes.map(e=><li key={e}>{e}</li>)}</ol><Link href={path} className="mt-3 inline-block font-bold text-violet underline">Ouvrir</Link></details>)}
<h2 className="mb-3 mt-10 text-2xl">Questions fréquentes</h2>{faq.map(([q,r])=><details key={q} className="card mb-3 !p-4"><summary className="font-bold">{q}</summary><p className="mt-2">{r}</p></details>)}
<h2 className="mb-3 mt-10 text-2xl">Les mots à connaître</h2><dl className="card divide-y divide-ink/10">{mots.map(([m,d])=><div key={m} className="py-3"><dt className="font-extrabold">{m}</dt><dd>{d}</dd></div>)}</dl></div>}
