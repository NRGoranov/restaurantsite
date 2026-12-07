'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'

export function SmoothScroll({children}:{children:ReactNode}){
 const wrapper=useRef<HTMLDivElement>(null)
 const content=useRef<HTMLDivElement>(null)
 const refresh=useRef<(()=>void)|null>(null)
 const path=usePathname()
 useEffect(()=>{
  let disposed=false
  let cleanup:undefined|(()=>void)
  const media=window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
  let generation=0
  async function configure(){
   const current=++generation
   cleanup?.();cleanup=undefined;refresh.current=null
   if(!media.matches)return
   try{
    const [{gsap},{ScrollTrigger},{ScrollSmoother}]=await Promise.all([
      import('gsap'),import('gsap/dist/ScrollTrigger'),import('gsap/dist/ScrollSmoother')
    ])
    if(disposed||generation!==current||!media.matches||!wrapper.current||!content.current)return
    gsap.registerPlugin(ScrollTrigger,ScrollSmoother)
    const smoother=ScrollSmoother.create({wrapper:wrapper.current,content:content.current,smooth:0.65,smoothTouch:0,effects:false,normalizeScroll:false})
    refresh.current=()=>ScrollTrigger.refresh()
    cleanup=()=>{smoother.kill();refresh.current=null}
   }catch{
    // Native scrolling stays available if the optional animation enhancement fails.
   }
  }
  void configure()
  media.addEventListener('change',configure)
  return ()=>{disposed=true;generation++;media.removeEventListener('change',configure);cleanup?.();refresh.current=null}
 },[])
 useEffect(()=>{
   const frame=requestAnimationFrame(()=>refresh.current?.())
   return ()=>cancelAnimationFrame(frame)
 },[path])
 return <div id="juniper-scroll-wrapper" ref={wrapper}><div id="juniper-scroll-content" ref={content}>{children}</div></div>
}
