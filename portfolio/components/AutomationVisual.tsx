import type {Automation} from '@/lib/automations'
const labels={review:'De los cambios a las observaciones',reference:'Contexto compartido para diseñar',inventory:'Del componente a sus usos',content:'De las fuentes al contenido estructurado',validation:'De las pruebas a la evidencia'}
export default function AutomationVisual({item}:{item:Automation}){
 return <div className={`automation-visual automation-visual-${item.kind}`} aria-label={labels[item.kind]}><h2>{labels[item.kind]}</h2><ol className="automation-flow">{item.flow?.map((step,i)=><li key={step._key}><span className="flow-number">{String(i+1).padStart(2,'0')}</span><div><strong>{step.title}</strong>{step.description&&<p>{step.description}</p>}</div>{i<(item.flow?.length||0)-1&&<span className="flow-connector" aria-hidden>↓</span>}</li>)}</ol></div>
}
