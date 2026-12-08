import {defineType,defineField} from 'sanity'
export default defineType({name:'automationCase',title:'Caso de automatización con IA',type:'document',fields:[
 defineField({name:'title',title:'Título',type:'string',validation:r=>r.required()}),
 defineField({name:'slug',title:'URL',type:'slug',options:{source:'title'},validation:r=>r.required()}),
 defineField({name:'order',title:'Orden',type:'number'}),
 defineField({name:'kind',title:'Visual HTML',type:'string',options:{list:['review','reference','inventory','content','validation']}}),
 ...[['summary','Resumen'],['contribution','Mi aporte'],['before','Trabajo anterior'],['after','Trabajo asistido'],['outcome','Resultado observado'],['measurementNote','Alcance de la medición']].map(([name,title])=>defineField({name,title,type:'text',rows:3})),
 defineField({name:'baseline',title:'Tiempo anterior (texto)',type:'string'}),defineField({name:'assisted',title:'Tiempo asistido (texto)',type:'string'}),
 defineField({name:'flow',title:'Etapas del flujo HTML',type:'array',of:[{type:'object',fields:[{name:'title',title:'Etapa',type:'string'},{name:'description',title:'Descripción',type:'string'}]}]}),
 defineField({name:'deliverables',title:'Entregables y criterios',type:'array',of:[{type:'object',fields:[{name:'label',title:'Entregable / criterio',type:'string'},{name:'detail',title:'Detalle',type:'string'}]}]}),
 defineField({name:'limits',title:'Límites del resultado',type:'text',rows:2}),
],preview:{select:{title:'title',subtitle:'kind'}}})
