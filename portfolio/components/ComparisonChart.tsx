'use client'

import {Bar,BarChart,LabelList,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts'

type Metric={label:string;value:number;comparisonValue?:number}
export default function ComparisonChart({metrics,maximum=100,suffix='%',firstLabel='Móvil',secondLabel='Escritorio'}:{metrics:Metric[];maximum?:number;suffix?:string;firstLabel?:string;secondLabel?:string}){
 const format=(value:unknown)=>`${Number(value).toLocaleString('es-CL',{maximumFractionDigits:1})}${suffix}`
 return <div className="comparison-chart">
  <div className="comparison-chart-legend" aria-hidden="true"><span><i/>{firstLabel}</span><span><i/>{secondLabel}</span></div>
  <div aria-hidden="true"><ResponsiveContainer width="100%" height={320} minWidth={0}>
   <BarChart data={metrics} margin={{top:30,right:12,bottom:8,left:0}} barGap={8}>
    <XAxis dataKey="label" interval={0} height={64} tickLine={false} axisLine={{stroke:'#52525b'}} tick={({x,y,payload})=><text x={x} y={y} textAnchor="middle" fill="#f9fafb" fontSize={12}>{String(payload.value).split(' ').map((word,i)=><tspan key={i} x={x} dy={i===0?18:15}>{word}</tspan>)}</text>}/>
    <YAxis domain={[0,maximum]} width={45} tickFormatter={format} tick={{fill:'#d4d4d8',fontSize:11}} axisLine={false} tickLine={false}/>
    <Tooltip formatter={format} cursor={{fill:'#ffffff08'}} contentStyle={{background:'#18181b',border:'1px solid #52525b',borderRadius:8,color:'#fff'}}/>
    <Bar dataKey="value" name={firstLabel} fill="#009bdb" radius={[6,6,0,0]} maxBarSize={60} isAnimationActive={false}><LabelList dataKey="value" position="top" formatter={format} fill="#f9fafb" fontSize={12}/></Bar>
    <Bar dataKey="comparisonValue" name={secondLabel} fill="#ba007c" radius={[6,6,0,0]} maxBarSize={60} isAnimationActive={false}><LabelList dataKey="comparisonValue" position="top" formatter={format} fill="#f9fafb" fontSize={12}/></Bar>
   </BarChart>
  </ResponsiveContainer></div>
  <ul className="sr-only">{metrics.map(metric=><li key={metric.label}>{metric.label}: {firstLabel}, {format(metric.value)}; {secondLabel}, {format(metric.comparisonValue)}.</li>)}</ul>
 </div>
}
