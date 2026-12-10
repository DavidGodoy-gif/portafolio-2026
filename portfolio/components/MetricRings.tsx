'use client'

import {Cell, Pie, PieChart, ResponsiveContainer} from 'recharts'

type Metric = {label:string;value:number}
export default function MetricRings({metrics,total}:{metrics:Metric[];total:number}) {
 if (!Number.isFinite(total) || total <= 0) return null
 const valid = metrics.filter(metric => Number.isFinite(metric.value) && metric.value >= 0 && metric.value <= total)
 return <div className="metric-rings">
  <div className="metric-rings-grid">{valid.map((metric,index)=>{
   const percentage = (metric.value / total * 100).toLocaleString('es-CL',{maximumFractionDigits:1})
   const data = [{name:'Hallazgo descrito',value:metric.value},{name:'Resto de la muestra',value:total-metric.value}]
   return <figure className="metric-ring" key={`${metric.label}-${index}`} aria-label={`${metric.label}: ${metric.value} de ${total} participantes (${percentage}%).`}>
    <div className="metric-ring-visual" aria-hidden="true">
     <ResponsiveContainer width="100%" height={230} minWidth={0}>
      <PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius="53%" outerRadius="77%" startAngle={90} endAngle={-270} stroke="none" isAnimationActive={false} labelLine={false} label={({percent})=>`${Math.round((percent ?? 0)*100)}%`} fill="#f9fafb">
       <Cell fill="#009bdb"/><Cell fill="#ba007c"/>
      </Pie></PieChart>
     </ResponsiveContainer>
     <span className="metric-ring-count"><strong>{metric.value} de {total}</strong><span>participantes</span></span>
    </div>
    <figcaption>{metric.label}</figcaption>
   </figure>
  })}</div>
  <div className="metric-rings-legend" aria-hidden="true"><span><i/>Hallazgo descrito</span><span><i/>Resto de la muestra</span></div>
 </div>
}
