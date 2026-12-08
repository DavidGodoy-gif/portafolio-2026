import 'server-only'
import {getContentContext} from './cms'
export type Automation={_id:string;title:string;slug:string;order?:number;kind:'review'|'reference'|'inventory'|'content'|'validation';summary?:string;contribution?:string;before?:string;after?:string;outcome?:string;baseline?:string;assisted?:string;measurementNote?:string;limits?:string;flow?:{_key:string;title:string;description?:string}[];deliverables?:{_key:string;label:string;detail?:string}[]}
export async function getAutomations(){const {reader,notice}=await getContentContext();return{notice,items:reader?await reader.fetch<Automation[]>('*[_type=="automationCase" && defined(slug.current)] | order(order asc){...,"slug":slug.current}') : []}}
