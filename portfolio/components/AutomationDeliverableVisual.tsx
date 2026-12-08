import {ArrowDown, ArrowLeftRight, Boxes, ClipboardCheck, FileCode2, Files, GitPullRequest, ListFilter, PanelsTopLeft, Search, type LucideIcon} from 'lucide-react'
import type {Automation} from '@/lib/automations'

type Diagram = {title:string; icon:LucideIcon; inputs:string[]; action:string; outputs:string[]}
const diagrams:Record<Automation['kind'],Diagram>={
 review:{title:'De la observación a la decisión',icon:GitPullRequest,inputs:['Archivos del merge request','Normas internas'],action:'Observaciones del agente · revisión por mí',outputs:['Solicitar corrección','Conversar con TI']},
 reference:{title:'Una referencia, propuestas funcionales',icon:PanelsTopLeft,inputs:['Código y variables','Biblioteca de Figma','Documentación'],action:'Referencia de diseño del proyecto',outputs:['Prototipo funcional HTML','Feedback de stakeholders']},
 inventory:{title:'Del componente al alcance del cambio',icon:Boxes,inputs:['Ruta exacta del componente','Archivos y frames definidos'],action:'Recuento con estructura de registro',outputs:['Usos localizados','Dependencias identificadas']},
 content:{title:'Contenido aprobado entre ambientes',icon:Files,inputs:['Producción','Preproducción'],action:'Vista previa y aprobación por mí',outputs:['Réplica en el otro ambiente','URLs y palabras clave en Strapi']},
 validation:{title:'De un Excel extenso a una consulta enfocada',icon:ClipboardCheck,inputs:['Pruebas QA en Excel','Pregunta específica'],action:'Consulta al agente con contexto de pruebas',outputs:['Información para diseño y experiencia','Detalle técnico destinado a TI']},
}

export default function AutomationDeliverableVisual({kind}:{kind:Automation['kind']}){
 const diagram=diagrams[kind],Icon=diagram.icon
 const InputIcon=kind==='validation'?Search:kind==='review'?FileCode2:Files
 return <figure className={`deliverable-diagram deliverable-diagram-${kind}`}>
  <figcaption><Icon size={24} aria-hidden="true"/>{diagram.title}</figcaption>
  <div className="deliverable-inputs">{diagram.inputs.map(label=><div className="deliverable-node" key={label}><InputIcon size={18} aria-hidden="true"/><span>{label}</span></div>)}</div>
  {kind==='content'?<ArrowLeftRight className="deliverable-connector" size={24} aria-hidden="true"/>:<ArrowDown className="deliverable-connector" size={24} aria-hidden="true"/>}
  <div className="deliverable-action"><ListFilter size={20} aria-hidden="true"/><span>{diagram.action}</span></div>
  <ArrowDown className="deliverable-connector" size={24} aria-hidden="true"/>
  <div className="deliverable-outputs">{diagram.outputs.map((label,index)=><div className={`deliverable-node output-${index}`} key={label}><span>{label}</span></div>)}</div>
 </figure>
}
