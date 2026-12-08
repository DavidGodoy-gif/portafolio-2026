'use client'
import {useId,useState} from 'react'
import Image from 'next/image'
import {urlFor} from '@/lib/sanity'
import {hasImageAsset} from '@/lib/sanity-image'
import type {HomeImage} from '@/lib/home'

type Slide = HomeImage & {_key?:string;caption?:string}
export default function CaseGallery({value}:{value:{title?:string;images?:Slide[]}}){
 const slides=(value.images||[]).filter(hasImageAsset),[index,setIndex]=useState(0),id=useId()
 const current=Math.min(index,Math.max(0,slides.length-1)),slide=slides[current]
 if(!slide)return null
 const move=(direction:number)=>setIndex((current+direction+slides.length)%slides.length)
 return <section className="case-gallery" aria-roledescription="carrusel" aria-label={value.title||'Evolución del diseño'} onKeyDown={e=>{if(e.key==='ArrowRight'){e.preventDefault();move(1)}if(e.key==='ArrowLeft'){e.preventDefault();move(-1)}}}>
  {value.title&&<h3>{value.title}</h3>}
  <div className="gallery-image" id={id}><a href={urlFor(slide).width(2000).auto('format').url()} target="_blank" rel="noreferrer" aria-label={`Ampliar: ${slide.alt||slide.caption||'prototipo'}`}><Image src={urlFor(slide).width(1600).auto('format').url()} alt={slide.alt||''} fill sizes="(min-width:1200px) 950px, 100vw" /></a></div>
  {slides.length>1&&<div className="gallery-controls"><div className="gallery-dots">{slides.map((item,i)=><button type="button" key={item._key||i} onClick={()=>setIndex(i)} aria-label={`Ver imagen ${i+1}: ${item.caption||'prototipo'}`} aria-current={current===i?'true':undefined}><span/></button>)}</div></div>}
  <p className="gallery-caption" aria-live="polite">{slide.caption||value.title}</p>
 </section>
}
