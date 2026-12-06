'use client'

import {useId} from 'react'
import {BarChart, Bar, XAxis, YAxis, LabelList, Tooltip, ResponsiveContainer} from 'recharts'
import MediaReveal from './MediaReveal'

type Metric = {label: string; value: number}

export default function MetricsChart({data, percentage = false}: {data: Metric[]; percentage?: boolean}) {
  const gradientId = `metric-gradient-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
  const metrics = Array.isArray(data) ? data : []
  if (!metrics.length) return null
  const formatValue = (value: unknown) => `${Number(value).toLocaleString('es-CL', {maximumFractionDigits: 2})}${percentage ? '%' : ''}`

  return (
    <MediaReveal kind="chart" className="w-full min-w-0">
      {/* Percentage height collapses inside the article's auto-height flex layout. */}
      <ResponsiveContainer width="100%" height={300} minWidth={0}>
        <BarChart data={metrics} margin={{top:32,right:12,bottom:16,left:0}}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="var(--cyan)" />
              <stop offset="100%" stopColor="var(--magenta)" />
            </linearGradient>
          </defs>
          <XAxis dataKey="label" interval={0} height={48} axisLine={{stroke:'#94a3b8'}} tickLine={false} tick={({x,y,payload}) => {
            const words = String(payload.value).split(' ')
            return <text x={x} y={y} textAnchor="middle" fill="#c1d5e5" fontSize={11}>
              {words.map((word,i)=><tspan key={i} x={x} dy={i===0 ? 14 : 13}>{word}</tspan>)}
            </text>
          }} />
          <YAxis width={54} domain={percentage ? [0, 100] : [0, 'auto']} tickFormatter={formatValue} axisLine={false} tickLine={false} tick={{fill:'#c1d5e5',fontSize:11}} />
          <Tooltip formatter={formatValue} contentStyle={{background:'#081e2b',border:'1px solid #334155',borderRadius:8,color:'#f2f5fa'}} itemStyle={{color:'#f2f5fa'}} />
          <Bar name="Valor" dataKey="value" fill={`url(#${gradientId})`} radius={[10,10,0,0]} isAnimationActive={false}>
            <LabelList dataKey="value" position="top" formatter={formatValue} fill="#f2f5fa" fontSize={13} />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <ul className="sr-only">{metrics.map((metric,i)=><li key={i}>{metric.label}: {formatValue(metric.value)}</li>)}</ul>
    </MediaReveal>
  )
}
