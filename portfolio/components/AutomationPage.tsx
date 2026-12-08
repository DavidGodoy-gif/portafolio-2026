import Link from 'next/link'
import {FileCode2, PanelsTopLeft, Boxes, Files, ClipboardCheck} from 'lucide-react'
import {notFound} from 'next/navigation'
import {getAutomations} from '@/lib/automations'
import AutomationVisual from './AutomationVisual'
import AutomationDeliverableVisual from './AutomationDeliverableVisual'
import AutomationNavigation from './AutomationNavigation'
const icons={review:FileCode2,reference:PanelsTopLeft,inventory:Boxes,content:Files,validation:ClipboardCheck}
const iconColors={review:'#ff8bd3',reference:'#a78bfa',inventory:'#00b7ee',content:'#e600a9',validation:'#ff8bd3'}
export default async function AutomationPage({slug}:{slug?:string}){
 const {items,notice}=await getAutomations();const selected=slug?items.find(a=>a.slug===slug):items[0]
 if(slug&&!selected)notFound()
 return <main className="automations-page">{notice&&<p role="status" className="automation-preview">{notice}</p>}<h1>Automatizaciones con IA</h1><AutomationNavigation>{items.map(a=>{const Icon=icons[a.kind];return <Link href={`/automatizaciones/${a.slug}`} key={a._id} aria-current={selected?._id===a._id?'page':undefined}><Icon size={32} strokeWidth={1.8} color={iconColors[a.kind]} aria-hidden="true"/><span>{a.title}</span></Link>})}</AutomationNavigation>
 {selected?<article key={selected._id} aria-label={selected.title} className="automation-case"><div className="automation-intro"><h2>{selected.title}</h2>{selected.summary&&<p className="automation-summary">{selected.summary}</p>}{selected.contribution&&<><h3>Mi aporte</h3><p>{selected.contribution}</p></>}{selected.outcome&&!selected.baseline&&<><h3>Resultado</h3><p>{selected.outcome}</p></>}</div><AutomationVisual item={selected}/>
 {(selected.before||selected.after)&&<section className="automation-comparison"><h2>Cómo cambió el trabajo</h2><div className="comparison-columns">{selected.before&&<div><h3>Antes</h3>{selected.baseline&&<strong className="automation-time">{selected.baseline}</strong>}<p>{selected.before}</p></div>}{selected.after&&<div><h3>Con el agente</h3>{selected.assisted&&<strong className="automation-time">{selected.assisted}</strong>}<p>{selected.after}</p></div>}</div>{selected.measurementNote&&<p className="measurement-note">{selected.measurementNote}</p>}</section>}
 {!!selected.deliverables?.length&&<section className="automation-deliverables"><h2>Entregables y criterios</h2><div className="deliverables-layout"><table><thead><tr><th>Elemento</th><th>Aplicación</th></tr></thead><tbody>{selected.deliverables.map(d=><tr key={d._key}><th scope="row">{d.label}</th><td>{d.detail}</td></tr>)}</tbody></table><AutomationDeliverableVisual kind={selected.kind}/></div>{selected.limits&&<p className="measurement-note">{selected.limits}</p>}</section>}
 </article>:<p>Los casos de automatización están en preparación.</p>}</main>
}
