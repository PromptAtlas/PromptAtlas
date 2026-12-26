import Parcours from "@/components/Parcours";
import Progress from "@/components/Progress";
export const metadata={title:"Mon espace | PromptAtlas"};
export default function Page(){return <div className="mx-auto max-w-2xl"><h1 className="mb-5 text-4xl">Bienvenue dans votre espace</h1><Parcours/><h2 className="mt-10 text-2xl">Votre progression</h2><Progress/></div>}
