import type {Metadata} from 'next';
import CasePage from '../[slug]/page';
import AIWorkflowReadability from './AIWorkflowReadability';

export const dynamic='force-dynamic';
export const metadata:Metadata={
 title:'Automatización de procesos con IA | Product Design y UX Engineering',
 description:'Aplicación de inteligencia artificial generativa en procesos de diseño, revisión de código, Design Systems, gestión de contenidos y validación técnica, con supervisión profesional.',
 keywords:['Product Designer','UX Engineer','AI-assisted Design','DesignOps','inteligencia artificial','automatización','Design Systems','Claude','frontend','ContentOps','QA'],
 openGraph:{title:'Automatización de procesos con IA | Product Design y UX Engineering',description:'Procesos de diseño y desarrollo asistidos por IA, con criterios explícitos y supervisión profesional.'},
};

// Reuse the current case template without changing its global behavior.
export default function AIWorkflowsCase(){
 return <AIWorkflowReadability><CasePage params={Promise.resolve({slug:'automatizacion-procesos-ia'})}/></AIWorkflowReadability>;
}
