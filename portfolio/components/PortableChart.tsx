"use client";

import MetricsChart from "@/components/MetricsChart";
import MetricRings from './MetricRings';
import ComparisonChart from './ComparisonChart';

type ChartBlock = {title?: string; display?:'bars'|'rings'|'comparison';total?:number;caption?:string;maximum?:number;suffix?:string;firstLabel?:string;secondLabel?:string; metrics?: {label: string; value: number;comparisonValue?:number}[]};

export default function PortableChart({ value }: {value: ChartBlock}) {
  if (!value?.metrics?.length) return null;

  return (
    <section className="my-0 flex min-h-[390px] w-full flex-col overflow-hidden rounded-[14px] bg-[#18181b] p-5">
      {value.title && (
        <h3 className="m-0 mb-3 text-center text-base font-semibold text-[#d00084]">{value.title}</h3>
      )}
      {value.display==='rings' ? <MetricRings metrics={value.metrics} total={value.total ?? 0}/> : value.display==='comparison' ? <ComparisonChart metrics={value.metrics} maximum={value.maximum} suffix={value.suffix} firstLabel={value.firstLabel} secondLabel={value.secondLabel}/> : <MetricsChart data={value.metrics} percentage={value.title?.includes('(%)')} />}
      {value.caption&&<p className="metric-chart-caption">{value.caption}</p>}
    </section>
  );
}
