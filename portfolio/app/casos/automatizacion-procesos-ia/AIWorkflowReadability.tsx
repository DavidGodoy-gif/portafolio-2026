"use client";
import {useEffect,useRef,type ReactNode} from 'react';
import styles from './ai-workflows.module.css';

/** Case-local layout. Diagrams retain their measured size instead of being enlarged. */
export default function AIWorkflowReadability({children}:{children:ReactNode}){
 const root=useRef<HTMLDivElement>(null);
 useEffect(()=>{
  const element=root.current;if(!element)return;
  const enhance=()=>{
   for(const table of element.querySelectorAll<HTMLTableElement>('.portable-table-scroll table')){
    table.style.minWidth='560px';
    const labels=Array.from(table.querySelectorAll('thead th'),cell=>cell.textContent||'');
    for(const row of table.querySelectorAll('tbody tr')){
     Array.from(row.querySelectorAll<HTMLTableCellElement>('td')).forEach((cell,index)=>{cell.dataset.label=labels[index]||'';});
    }
    const host=table.parentElement;if(!host)continue;
    host.tabIndex=0;
    host.setAttribute('role','region');
    host.setAttribute('aria-label','Tabla comparativa del proceso');
   }
   for(const svg of element.querySelectorAll<SVGSVGElement>('[data-mermaid-diagram] svg')){
    const width=svg.viewBox.baseVal.width;
    const host=svg.parentElement;
    if(!width||!host)continue;
    svg.style.minWidth='0';
    svg.style.width=`${Math.min(width,host.clientWidth)}px`;
    svg.style.maxWidth='100%';
    svg.style.marginInline='auto';
    host.style.overflowX='visible';
    host.removeAttribute('tabindex');
    host.removeAttribute('role');
    host.removeAttribute('aria-label');
   }
  };
  enhance();const observer=new MutationObserver(enhance);
  observer.observe(element,{childList:true,subtree:true});
  let lastWidth=element.clientWidth;
  const resize=new ResizeObserver(()=>{
   if(element.clientWidth===lastWidth)return;
   lastWidth=element.clientWidth;enhance();
  });
  resize.observe(element);
  return()=>{observer.disconnect();resize.disconnect();};
 },[]);
 return <div ref={root} className={styles.case}>{children}</div>;
}
