'use client'
import { useEffect, useRef, useState, type ReactNode, type PointerEvent, type KeyboardEvent } from 'react'
import { usePathname } from 'next/navigation'

export function SmoothScroll({children}:{children:ReactNode}){
 const wrapper=useRef<HTMLDivElement>(null)
 const content=useRef<HTMLDivElement>(null)
 const rail=useRef<HTMLDivElement>(null)
 const thumb=useRef<HTMLDivElement>(null)
 const refresh=useRef<(()=>void)|null>(null)
 const drag=useRef<{offset:number;id:number}|null>(null)
 const [custom,setCustom]=useState(false)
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
   const media=window.matchMedia('(min-width: 761px) and (hover: hover) and (pointer: fine) and (forced-colors: none)')
   const configure=()=>{setCustom(media.matches);document.documentElement.classList.toggle('juniper-overlay-scroll',media.matches)}
   configure();media.addEventListener('change',configure)
   return()=>{media.removeEventListener('change',configure);document.documentElement.classList.remove('juniper-overlay-scroll')}
 },[])
 useEffect(()=>{
   if(!custom)return
   let frame=0
   function update(){
    cancelAnimationFrame(frame)
    frame=requestAnimationFrame(()=>{
     if(!rail.current||!thumb.current)return
     const root=document.scrollingElement||document.documentElement
     const max=Math.max(0,root.scrollHeight-window.innerHeight)
     const height=rail.current.clientHeight
     const size=Math.max(36,Math.min(height,height*window.innerHeight/Math.max(window.innerHeight,root.scrollHeight)))
     const progress=max?Math.min(1,Math.max(0,window.scrollY/max)):0
     rail.current.hidden=max<2
     thumb.current.style.height=size+'px'
     thumb.current.style.transform='translateY('+((height-size)*progress)+'px)'
     rail.current.setAttribute('aria-valuenow',String(Math.round(progress*100)))
    })
   }
   window.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update)
   const observer=new ResizeObserver(update);if(content.current)observer.observe(content.current);observer.observe(document.body)
   update()
   return()=>{cancelAnimationFrame(frame);observer.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[custom,path])
 useEffect(()=>{
   const frame=requestAnimationFrame(()=>refresh.current?.())
   return ()=>cancelAnimationFrame(frame)
 },[path])
 function go(y:number){window.scrollTo({top:y,behavior:'instant'})}
 function seek(clientY:number,offset:number){
   if(!rail.current||!thumb.current)return
   const rect=rail.current.getBoundingClientRect(),travel=rect.height-thumb.current.offsetHeight
   const max=Math.max(0,(document.scrollingElement||document.documentElement).scrollHeight-window.innerHeight)
   if(travel>0)go(Math.min(1,Math.max(0,(clientY-rect.top-offset)/travel))*max)
 }
 function down(e:PointerEvent<HTMLDivElement>){
   if(e.button!==0||!thumb.current)return
   const rect=thumb.current.getBoundingClientRect()
   const offset=e.clientY>=rect.top&&e.clientY<=rect.bottom?e.clientY-rect.top:rect.height/2
   drag.current={offset,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);e.currentTarget.focus({preventScroll:true});seek(e.clientY,offset)
 }
 function move(e:PointerEvent<HTMLDivElement>){if(drag.current?.id===e.pointerId)seek(e.clientY,drag.current.offset)}
 function end(e:PointerEvent<HTMLDivElement>){if(drag.current?.id===e.pointerId){drag.current=null;if(e.currentTarget.hasPointerCapture(e.pointerId))e.currentTarget.releasePointerCapture(e.pointerId)}}
 function key(e:KeyboardEvent<HTMLDivElement>){
   const delta:Record<string,number>={ArrowDown:48,ArrowUp:-48,PageDown:window.innerHeight*.9,PageUp:-window.innerHeight*.9,' ':e.shiftKey?-window.innerHeight*.9:window.innerHeight*.9}
   if(e.key==='Home'||e.key==='End'){e.preventDefault();go(e.key==='Home'?0:document.documentElement.scrollHeight)}
   else if(e.key in delta){e.preventDefault();go(window.scrollY+delta[e.key])}
 }
 return <><div id="juniper-scroll-wrapper" ref={wrapper}><div id="juniper-scroll-content" ref={content}>{children}</div></div>{custom&&<div ref={rail} className="juniper-scroll-rail" role="scrollbar" aria-label="Page scroll / Превъртане на страницата" aria-orientation="vertical" aria-controls="juniper-scroll-content" aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} tabIndex={0} onPointerDown={down} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onLostPointerCapture={()=>{drag.current=null}} onKeyDown={key}><div ref={thumb} className="juniper-scroll-thumb"/></div>}</>
}
