import AutomationPage from '@/components/AutomationPage'
import {getAutomations} from '@/lib/automations'
export const dynamic='force-dynamic'
type Props={params:Promise<{slug:string}>}
export async function generateMetadata({params}:Props){const {slug}=await params;const {items}=await getAutomations();const item=items.find(a=>a.slug===slug);return{title:`${item?.title||'Automatización'} — David Godoy`,description:item?.summary}}
export default async function Page({params}:Props){return <AutomationPage slug={(await params).slug}/>}
