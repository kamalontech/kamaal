"use client";
import { useEffect, useRef, useState } from "react";
const items = [
  {name:"My Work",url:"/work/"},
  {name:"Skills",url:"/#expertise"},
  {name:"About Me",url:"/about/"},
  {name:"Blog",url:"/blog/"},
  {name:"Contact",url:"/contact/"}
];
export default function Navigation(){
  const [mobileOpen,setMobileOpen]=useState(false);
  
  const headerRef=useRef<HTMLElement>(null);
  const close=()=>{setMobileOpen(false)};
  useEffect(()=>{
    const outside=(e:PointerEvent)=>{if(!headerRef.current?.contains(e.target as Node))close()};
    const escape=(e:KeyboardEvent)=>{if(e.key==="Escape"){close();if(headerRef.current?.contains(document.activeElement)) (document.activeElement as HTMLElement)?.blur()}};
    document.addEventListener("pointerdown",outside);document.addEventListener("keydown",escape);
    return ()=>{document.removeEventListener("pointerdown",outside);document.removeEventListener("keydown",escape)};
  },[]);
  return <><a className="skip-link" href="#main">Skip to content</a><header className="masthead agency-header" ref={headerRef}>
    <div className="shell head-inner">
      <a className="wordmark signature-wordmark" href="/" aria-label="kamaal, home"><img src="/images/kamaal-signature.webp" alt="kamaal" width={960} height={280} fetchPriority="high"/></a>
      <button className="mobile-toggle" type="button" aria-controls="agency-navigation" aria-expanded={mobileOpen} onClick={()=>{setMobileOpen(!mobileOpen)}}>{mobileOpen?"Close":"Menu"} <span aria-hidden="true">{mobileOpen?"×":"☰"}</span></button>
      <nav id="agency-navigation" aria-label="Main navigation" className={"nav-links mega-nav"+(mobileOpen?" mobile-open":"")}>
      {items.map(item=><a key={item.name} href={item.url} onClick={close}>{item.name}</a>)}
      </nav>
      <a className="head-contact" href="/downloads/Kamal_Khanal_Resume.pdf" download onClick={close}>Résumé ↓</a>
    </div>
  </header></>
}

