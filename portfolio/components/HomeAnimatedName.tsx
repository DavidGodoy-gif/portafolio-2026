'use client'

import {useEffect, useRef, useSyncExternalStore} from 'react'
import {createPortal} from 'react-dom'

const subscribe = () => () => {}

export default function HomeAnimatedName({name}:{name:string}) {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const title = useRef<HTMLParagraphElement>(null)
  const overlay = useRef<HTMLDivElement>(null)
  const words = name.trim().split(/\s+/)

  useEffect(() => {
    if (!mounted) return
    const source = title.current
    const target = document.querySelector<HTMLElement>('.site-header .brand')
    const floating = overlay.current
    if (!source || !target || !floating) return
    const initials = Array.from(source.querySelectorAll<HTMLElement>('[data-name-initial]'))
    const letters = Array.from(floating.querySelectorAll<HTMLElement>('span'))
    const remainder = source.querySelectorAll<HTMLElement>('[data-name-remainder]')
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let disposed = false
    const update = () => {
      frame = 0
      if (motion.matches) {
        document.body.classList.remove('home-name-animation')
        source.style.removeProperty('--name-remainder-opacity')
        return
      }
      const origin = source.getBoundingClientRect()
      const destination = target.getBoundingClientRect()
      const fontSize = parseFloat(getComputedStyle(source).fontSize)
      const distance = Math.max(140, origin.top + window.scrollY - destination.top)
      const progress = Math.min(1, Math.max(0, window.scrollY / distance))
      const boxes = initials.map(letter => letter.getBoundingClientRect())
      const totalWidth = boxes.reduce((sum, box) => sum + box.width, 0)
      const scale = Math.min(destination.width / totalWidth, destination.height / origin.height)
      const finalWidth = totalWidth * scale
      let offset = (destination.width - finalWidth) / 2
      letters.forEach((letter, i) => {
        const box = boxes[i]
        if (!box) return
        const endX = destination.left + offset
        const endY = destination.top + (destination.height - origin.height * scale) / 2
        letter.style.fontSize = `${fontSize}px`
        letter.style.left = `${box.left + (endX - box.left) * progress}px`
        letter.style.top = `${box.top + (endY - box.top) * progress}px`
        letter.style.transform = `scale(${1 + (scale - 1) * progress})`
        offset += box.width * scale
      })
      source.style.setProperty('--name-remainder-opacity', `${Math.max(0, 1 - progress * 2)}`)
      remainder.forEach(part => { part.style.opacity = `${Math.max(0, 1 - progress * 2)}` })
      floating.style.visibility = progress > 0 ? 'visible' : 'hidden'
      source.dataset.moving = progress > 0 ? 'true' : 'false'
      document.body.classList.add('home-name-animation')
    }
    const schedule = () => { if (!disposed && !frame) frame = requestAnimationFrame(update) }
    const observer = new ResizeObserver(schedule)
    observer.observe(source)
    observer.observe(target)
    window.addEventListener('scroll', schedule, {passive:true})
    window.addEventListener('resize', schedule)
    motion.addEventListener('change', schedule)
    document.fonts.ready.then(schedule)
    update()
    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      motion.removeEventListener('change', schedule)
      document.body.classList.remove('home-name-animation')
    }
  }, [mounted, name])

  return <>
    <p ref={title} className="hero-name animated-home-name" aria-label={name}>
      {words.map((word,index)=><span className="home-name-word" aria-hidden="true" key={`${word}-${index}`}>
        {index > 0 && <span data-name-remainder> </span>}
        <span data-name-initial>{word[0]}</span><span data-name-remainder>{word.slice(1)}</span>
      </span>)}
    </p>
    {mounted && createPortal(<div ref={overlay} className="home-name-flight" aria-hidden="true">{words.map((word,i)=><span key={`${word}-${i}`}>{word[0]}</span>)}</div>,document.body)}
  </>
}
