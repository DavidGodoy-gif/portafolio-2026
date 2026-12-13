'use client'

import {useEffect, useRef, useState, type ReactNode} from 'react'
import {usePathname} from 'next/navigation'

export default function AutomationNavigation({children}: {children: ReactNode}) {
  const row = useRef<HTMLElement>(null)
  const wrapper = useRef<HTMLDivElement>(null)
  const sentinel = useRef<HTMLDivElement>(null)
  const manuallyMoved = useRef(false)
  const pathname = usePathname()
  const [compact, setCompact] = useState(false)
  const [edges, setEdges] = useState({start: true, end: true})

  useEffect(() => {
    const element = row.current
    if (!element) return
    manuallyMoved.current = false
    let disposed = false
    let frame = 0
    const center = () => {
      frame = 0
      const cards = Array.from(element.querySelectorAll('a'))
      const active = element.querySelector<HTMLElement>('a[aria-current="page"]')
      if (!active || !cards.length) return
      element.style.paddingLeft = '2px'
      element.style.paddingRight = '2px'
      if (!manuallyMoved.current) {
        const box = element.getBoundingClientRect(), selected = active.getBoundingClientRect()
        const centered = element.scrollLeft + selected.left - box.left + selected.width/2 - element.clientWidth/2
        const last = Math.max(0,element.scrollWidth-element.clientWidth)
        const destination = active === cards[0] ? 0 : active === cards[cards.length-1] ? last : Math.max(0,Math.min(last,centered))
        element.scrollTo({left:destination,behavior:'instant'})
      }
    }
    const schedule = () => {if (!disposed && !frame) frame = requestAnimationFrame(center)}
    const manual = () => {manuallyMoved.current = true}
    const observer = new ResizeObserver(schedule)
    observer.observe(element)
    element.querySelectorAll('a').forEach(card => observer.observe(card))
    element.addEventListener('pointerdown', manual)
    element.addEventListener('wheel', manual, {passive:true})
    element.addEventListener('keydown', manual)
    document.fonts.ready.then(schedule)
    schedule()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      element.removeEventListener('pointerdown', manual)
      element.removeEventListener('wheel', manual)
      element.removeEventListener('keydown', manual)
    }
  }, [pathname])

  useEffect(() => {
    const header = document.querySelector('.site-header')
    if (!header) return
    const update = () => {
      const height = header.getBoundingClientRect().height
      wrapper.current?.style.setProperty('--automation-header-height', `${height}px`)
      if (sentinel.current) setCompact(sentinel.current.getBoundingClientRect().top <= height)
    }
    const observer = new ResizeObserver(update)
    observer.observe(header)
    window.addEventListener('scroll', update, {passive:true})
    update()
    return () => {observer.disconnect(); window.removeEventListener('scroll', update)}
  }, [])

  useEffect(() => {
    const element = row.current
    if (!element) return
    const update = () => setEdges({
      start: element.scrollLeft <= 1,
      end: element.scrollLeft + element.clientWidth >= element.scrollWidth - 1,
    })
    const observer = new ResizeObserver(update)
    observer.observe(element)
    element.addEventListener('scroll', update, {passive: true})
    update()
    return () => { observer.disconnect(); element.removeEventListener('scroll', update) }
  }, [])

  const move = (direction: number) => {
    manuallyMoved.current = true
    const element = row.current
    if (!element) return
    const card = element.querySelector('a')
    const gap = parseFloat(getComputedStyle(element).gap) || 0
    element.scrollBy({left: direction * ((card?.getBoundingClientRect().width ?? 164) + gap), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'})
  }

  return <><div ref={sentinel} className="automation-navigation-sentinel" aria-hidden="true"/><div ref={wrapper} className={`automation-navigation${compact?' is-compact':''}`}>
    <button type="button" className="automation-nav-arrow previous" aria-label="Ver casos anteriores" disabled={edges.start} onClick={() => move(-1)}><span aria-hidden="true" /></button>
    <nav ref={row} className="automation-tabs" aria-label="Casos de automatización">{children}</nav>
    <button type="button" className="automation-nav-arrow next" aria-label="Ver más casos" disabled={edges.end} onClick={() => move(1)}><span aria-hidden="true" /></button>
  </div></>
}
